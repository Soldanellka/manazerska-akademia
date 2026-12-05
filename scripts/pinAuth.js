'use strict';

/* ============================================================
   scripts/pinAuth.js
   PIN logika pre prenos účtu medzi zariadeniami (Fáza 1, 2026-07-19).
   Appka nemá skutočné prihlasovanie (žiadny Firebase Auth) – identita
   je nick v localStorage. PIN chráni PRIVLASTNENIE nicku pri prenose na
   iné zariadenie, NIE surový prístup k databáze.

   ⚠️ PREPRACOVANÉ 2026-12-04. Odtlačok PIN-u bol v users/{nick}/pin, teda
   vo vetve, ktorú si kedysi mohol prečítať ktokoľvek. Solený SHA-256 zo
   4–6 číslic sa dá zo známeho odtlačku a soli uhádnuť hrubou silou za
   zlomok sekundy – čitateľný odtlačok je prakticky čitateľný PIN.
   Po novom:
     auth/{nick}/pin   – odtlačok, vetva BEZ práva čítania (pravidlá)
     users/{nick}/pinSalt – soľ, naďalej čitateľná (soľ nie je tajomstvo)
     users/{nick}/maPin   – len true/false pre rozhranie
   Zhodu overuje SERVER v pravidlách: klient zapíše svoj pokus do
   pinSkusky/{nick} a pravidlo zápis prepustí len vtedy, keď sa rovná
   uloženému odtlačku (root.child(...)). Odtlačok teda neopustí server
   ani raz a uhádnutie stojí jedno sieťové volanie na pokus.

   ⚠️ Nesolený SHA-256 krátkeho číselného PIN-u (4-6 číslic, max ~1M
   kombinácií) by bol proti niekomu s prístupom k DB triviálne
   prelomiteľný cez JEDNU dúhovú tabuľku platnú naprieč VŠETKÝMI účtami
   naraz (rovnaký PIN = rovnaký hash u každého). Per-účet soľ
   (users/{nick}/pinSalt) toto nerieši dokonale (stále len 4-6 číslic –
   pri znalosti soli je brute-force jedného účtu stále rýchly), ale
   zabraňuje ZDIEĽANEJ dúhovej tabuľke – dvaja hráči s rovnakým PIN-om
   (napr. obaja "1234") dostanú KAŽDÝ inú soľ, teda iný výsledný hash;
   nikto nevidí "aha, tento hash sa opakuje, to je 1234". Primeraná
   úroveň pre appku bez citlivých dát, nie kryptograficky nedobytná.

   ⚠️ PIN sa NEDÁ OBNOVIŤ – appka nemá e-mail ani inú kontaktnú cestu.
   Zmena PIN-u po novom VYŽADUJE starý PIN: pravidlo pre auth/{nick}
   prepustí prepis len so správnym starým odtlačkom v poli `stary`.
   Prvé nastavenie (uzol ešte neexistuje) prejde bez neho.

   ⚠️ ČO TOTO NERIEŠI: zápis do users/{nick} ostáva otvorený, lebo bez
   prihlasovania sa nedá overiť, kto je majiteľ nicku. PIN teda chráni
   privlastnenie nicku v rozhraní appky, nie dáta v databáze. Skutočné
   riešenie je Firebase Anonymous Authentication – samostatná úloha.
============================================================ */

import { ref, get, set, update, remove } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

function getDb() { return window.db || null; }

export function isValidPin(pin) {
  return /^\d{4,6}$/.test(pin || '');
}

/* ============================================================
   VALIDÁCIA TVARU NICKU (A2a, 2026-08)

   ⚠️ PLATÍ LEN PRI VZNIKU NOVÉHO NICKU. Pri načítaní uloženého nicku
   z localStorage sa NESMIE volať – v databáze sú nicky z čias, keď
   validácia neexistovala (dlhé, s bodkou, s lomkou). Prevalidovať ich
   pri štarte by znamenalo vyhodiť existujúcich ľudí z ich vlastných
   účtov. Load cesta (app.js `savedNick`, init.js `initNick`) preto
   ide okolo tejto funkcie a nikdy sa nemení.

   Prečo vôbec: nick ide PRIAMO do Firebase RTDB cesty (users/{nick},
   leaderboard/{nick}, duels/{id}/challengeClaimed/{nick}).
   RTDB kľúč nesmie obsahovať . # $ [ ] / – nick „Ján.Novák" alebo „a/b"
   dnes spôsobí výnimku pri prvom zápise. progressTracking.js si nick
   síce sanitizuje, ale ako jediný, takže by progres skončil pod iným
   kľúčom než zvyšok účtu – nekonzistencia horšia než čistá chyba.

   Prefix „anon_" ostáva zakázaný, hoci anonymné id už neexistuje
   (zmazané 2026-10-18): nick v tvare „anon_…" by vyzeral ako systémový
   záznam a mýlil by každého, kto sa pozrie do databázy.

   Vracia { ok: true } alebo { ok: false, reason: <text pre používateľa> }.
============================================================ */
export const NICK_MIN_LENGTH = 2;
export const NICK_MAX_LENGTH = 20;

/* Presne tie znaky, ktoré Firebase RTDB v kľúči nepovoľuje. Medzery,
   diakritika ani pomlčky sem ZÁMERNE nepatria – „Jana Nováková" je
   legitímny nick a zakazovať ho by bolo trenie bez dôvodu. */
const NICK_FORBIDDEN = /[.#$/[\]]/;
/* RTDB nepovoľuje ani riadiace znaky (0–31, 127). */
const NICK_CONTROL = /[\u0000-\u001F\u007F]/;

export function isValidNick(nick) {
  const value = String(nick ?? '').trim();

  if (value.length < NICK_MIN_LENGTH) {
    return { ok: false, reason: `Nick musí mať aspoň ${NICK_MIN_LENGTH} znaky.` };
  }
  if (value.length > NICK_MAX_LENGTH) {
    return { ok: false, reason: `Nick môže mať najviac ${NICK_MAX_LENGTH} znakov.` };
  }
  if (NICK_FORBIDDEN.test(value) || NICK_CONTROL.test(value)) {
    return { ok: false, reason: 'Nick nesmie obsahovať znaky . # $ / [ ]' };
  }
  if (/^anon_/i.test(value)) {
    return { ok: false, reason: 'Nick nesmie začínať na „anon_" – tento tvar je vyhradený.' };
  }
  return { ok: true };
}

/* crypto.subtle vyžaduje secure context (HTTPS alebo localhost) – chýba
   napr. na file:// alebo vo veľmi starom prehliadači. Zámerne ŽIADNY
   fallback na slabší/nesolený hash – radšej jasná chyba volajúcemu,
   než ticho uložiť PIN nebezpečným spôsobom. */
export function isPinHashingAvailable() {
  return !!(window.crypto && window.crypto.subtle);
}

async function sha256Hex(text) {
  const enc = new TextEncoder().encode(text);
  const digest = await window.crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

/* 16 bajtov náhodnosti (32 hex znakov) – viac než dosť na to, aby
   nemalo zmysel budovať zdieľanú dúhovú tabuľku; samotný PIN priestor
   (4-6 číslic) ostáva úzke hrdlo, soľ rieši len "zdieľané" lámanie. */
function generateSalt() {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function hashPin(pin, salt) {
  return sha256Hex(`${salt}:${pin}`);
}

/* Nastaví/zmení PIN pre daný nick. Vygeneruje NOVÚ soľ pri každom
   volaní (aj pri zmene existujúceho PIN-u) – jednoduchšie než
   znovupoužívať starú soľ, a nemá to žiadnu nevýhodu. */
export async function setPin(nick, pin, staryPin) {
  if (!isValidPin(pin)) throw new Error('PIN musí mať 4 až 6 číslic.');
  if (!isPinHashingAvailable()) throw new Error('Tento prehliadač nepodporuje bezpečné hashovanie PIN-u (crypto.subtle nie je dostupné – over, že appka beží cez HTTPS alebo localhost).');
  const db = getDb();
  if (!db || !nick) throw new Error('Chýba pripojenie k databáze alebo nick.');

  /* Dôkaz starého PIN-u. Keď účet PIN ešte nemá, pravidlo ho nepýta;
     keď má, bez správneho starého odtlačku zápis NEPREJDE – a práve to
     je tá kontrola, ktorú predtým robil prehliadač sám so sebou. */
  const { hasPin } = await getPinStatus(nick);
  let staryHash = null;
  if (hasPin) {
    if (!isValidPin(staryPin)) throw new Error('Na zmenu PIN-u treba zadať starý PIN.');
    const staraSol = await getSalt(nick);
    staryHash = await hashPin(staryPin, staraSol || '');
  }

  const salt = generateSalt();
  const hash = await hashPin(pin, salt);

  /* Poradie je dôležité: najprv odtlačok (ten pravidlo overí), až potom
     soľ. Keby sa soľ zapísala prvá a odtlačok neprešiel, starý PIN by
     prestal sedieť a účet by sa zamkol. */
  try {
    await update(ref(db, `auth/${nick}`), { pin: hash, stary: staryHash });
  } catch (e) {
    if (isPermissionDenied(e)) throw new Error('Starý PIN nesedí.');
    throw e;
  }
  await set(ref(db, `users/${nick}/pinSalt`), salt);
  await set(ref(db, `users/${nick}/maPin`), true);
  /* Pozostatok po starom umiestnení – odtlačok v čitateľnej vetve. */
  await set(ref(db, `users/${nick}/pin`), null).catch(() => {});
}

/* Soľ je verejná a klient ju potrebuje na výpočet odtlačku. */
async function getSalt(nick) {
  const db = getDb();
  if (!db || !nick) return null;
  const snap = await get(ref(db, `users/${nick}/pinSalt`));
  return snap.exists() ? snap.val() : null;
}

function isPermissionDenied(e) {
  const code = (e && (e.code || e.message) || '').toString().toUpperCase();
  return code.includes('PERMISSION_DENIED') || code.includes('PERMISSION-DENIED');
}

/* Overenie PIN-u BEZ čítania odtlačku: pokus sa zapíše do pinSkusky/{nick}
   a pravidlo ho prepustí len pri zhode s auth/{nick}/pin. Úspešný zápis =
   správny PIN, zamietnutie = nesprávny. Zápis sa hneď maže (pravidlo
   mazanie povoľuje), nech vetva nerastie. */
async function overPinZapisom(nick, hash) {
  const db = getDb();
  const skusenost = ref(db, `pinSkusky/${nick}`);
  try {
    await set(skusenost, hash);
  } catch (e) {
    if (isPermissionDenied(e)) return { sedi: false };
    throw e; // sieť a iné poruchy rieši volajúci (degradovaný režim)
  }
  remove(skusenost).catch(() => {});
  return { sedi: true };
}

/* Pre UI (modal "Môj účet") aj pre claimNick() vo Fáze 2 – zisti, či
   daný nick už má nastavený PIN, bez toho, aby sa čokoľvek menilo. */
export async function getPinStatus(nick) {
  const db = getDb();
  if (!db || !nick) return { hasPin: false };
  try {
    /* users/{nick}/maPin je obyčajné true/false – odtlačok sa už
       z klienta prečítať nedá (auth/{nick} nemá právo čítania). */
    const snap = await get(ref(db, `users/${nick}/maPin`));
    return { hasPin: snap.exists() && !!snap.val() };
  } catch (e) {
    console.warn('⚠️ pinAuth: getPinStatus zlyhalo', e);
    return { hasPin: false };
  }
}

/* ============================================================
   claimNick() – Fáza 2 (2026-07-20). Vyhodnotí pokus o "prihlásenie sa"
   daným nickom (+ voliteľný PIN pokus). Použité v saveNick (app.js,
   hlavné pole nicku) AJ v cross-device prihlásení (modal "Môj účet",
   Fáza 3) – JEDNA spoločná logika, nie dve kópie.

   ⚠️ NEROBÍ žiadne localStorage zápisy ani reload – to je vždy na
   volajúcom (UI). Táto funkcia len ROZHODNE a vráti výsledok.

   Návratový tvar:
   { ok: true,  isNew: boolean, hadPin: boolean, degraded?: true }
   { ok: false, reason: 'pin-required' | 'pin-mismatch' }

   Vetvy (presne podľa zadania):
   A) users/{nick} neexistuje → nový účet, PIN sa TU nevynucuje (voliteľný,
      ponúkne sa neskôr cez modal "Môj účet").
   B) existuje, ale NEMÁ pin pole → legacy účet (všetci dnešní hráči pred
      Fázou 1) → VŽDY prepustí, nikdy nezablokuje.
   C) existuje A MÁ pin pole → vyžaduje zhodu hashu. Nesedí/chýba pokus →
      odmietne (ok:false), NIKDY nezaloží nový prázdny účet namiesto toho.

   ⚠️ Ak Firebase get() zlyhá (výpadok siete a pod.) – NIKDY nezablokuj
   hráča kvôli tomu. Degraduj na "prepusti ho" (presne dnešné správanie
   spred PIN systému) – radšej občas vynechať kontrolu pri výpadku, než
   appku niekomu uzamknúť kvôli sieti, ktorá s jeho PIN-om nemá nič spoločné. */
export async function claimNick(nick, pinAttempt) {
  const db = getDb();
  if (!db || !nick) return { ok: true, isNew: false, hadPin: false, degraded: true };

  let snap;
  try {
    snap = await get(ref(db, `users/${nick}`));
  } catch (e) {
    console.warn('⚠️ pinAuth: claimNick – Firebase get() zlyhalo (výpadok?), prepúšťam bez kontroly PIN-u (degradované správanie)', e);
    return { ok: true, isNew: false, hadPin: false, degraded: true };
  }

  if (!snap.exists()) {
    return { ok: true, isNew: true, hadPin: false };
  }

  const data = snap.val() || {};
  if (!data.maPin) {
    return { ok: true, isNew: false, hadPin: false };
  }

  if (!pinAttempt) {
    return { ok: false, reason: 'pin-required' };
  }

  const attemptHash = await hashPin(pinAttempt, data.pinSalt || '');
  try {
    const { sedi } = await overPinZapisom(nick, attemptHash);
    return sedi
      ? { ok: true, isNew: false, hadPin: true }
      : { ok: false, reason: 'pin-mismatch' };
  } catch (e) {
    /* Nie zamietnutie, ale porucha (sieť) – rovnaké degradované
       správanie ako pri zlyhanom get() vyššie: radšej prepustiť, než
       niekoho uzamknúť kvôli sieti. */
    console.warn('⚠️ pinAuth: overenie PIN-u zlyhalo technicky, prepúšťam (degradované)', e);
    return { ok: true, isNew: false, hadPin: true, degraded: true };
  }
}
