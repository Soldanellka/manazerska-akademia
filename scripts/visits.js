'use strict';

/* ============================================================
   scripts/visits.js
   POČÍTANIE OTVORENÍ APLIKÁCIE (B2, 2026-10-18)

   Počíta sa JEDINÁ vec: koľkokrát sa appka za deň otvorila.
     analyticsDaily/{YYYY-MM-DD}/visits  – celé číslo, transakcia

   ⚠️ ŽIADNA ZNAČKA V ZARIADENÍ. Modul nič neukladá do localStorage,
   sessionStorage ani do cookies a prezývku vôbec nevidí – nedostane
   ju ako parameter a nečíta ju. Preto je veta v Zásadách „neukladáme
   vo vašom zariadení žiadny identifikátor“ pravdivá bez výnimiek.

   ⚠️ PREČO JE TO INAK NEŽ PREDTÝM. Predchádzajúca analytika
   (scripts/analytics.js, zmazaná v tomto commite) zapisovala
   analytics/{prezývka} s dátumami návštev a rozlišovala „nových“ od
   „vracajúcich sa“ podľa toho, či taký záznam v databáze už bol. Dve
   chyby naraz: bol to verejne čitateľný záznam o prítomnosti
   konkrétneho človeka v čase a zároveň sa vôbec nepočítali otvorenia
   bez prezývky – teda väčšina návštev. Nové počítanie ráta KAŽDÉ
   otvorenie a o nikom si nepamätá nič.

   ⚠️ NIČ NESMIE ZDRŽAŤ. Volanie je bez await, celé v try/catch; keď
   Firebase nie je, zlyhá ticho do konzoly a appka beží ďalej.
============================================================ */

import { runTransaction, ref, get, update }
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

/* ⚠️ NEZAPÍNAŤ. Keby sme raz chceli rozlišovať jednotlivých
   návštevníkov (nový verzus vracajúci sa), musela by appka uložiť do
   zariadenia značku. Taká značka nie je nevyhnutná na fungovanie
   služby, takže podľa predpisov o ukladaní údajov v zariadení
   vyžaduje SÚHLAS – teda súhlasovú lištu hneď na úvode a úpravu
   Zásad. Prepnutie tejto konštanty samo osebe nič nezapne; je to
   značka miesta, kde by sa taká funkcia pridávala, aby bolo jasné,
   čo k nej patrí. */
export const REZIM_S_IDENTIFIKATOROM = false;

const DEN_MS = 24 * 60 * 60 * 1000;

function getDb() { return window.db || null; }

/* Rovnaký pojem „dňa“ ako v ekonomike (economyConfig.todayKey) – UTC. */
function dnesKluc() { return new Date().toISOString().slice(0, 10); }

function klucPred(dni) {
  return new Date(Date.now() - dni * DEN_MS).toISOString().slice(0, 10);
}

/* ============================================================
   ZÁPIS – volá sa raz pri načítaní appky, MIMO akejkoľvek vetvy
   „ak má hráč prezývku“. Žiadny parameter, žiadna identita.
============================================================ */
export function logOtvorenie() {
  try {
    const db = getDb();
    if (!db) return;
    runTransaction(ref(db, `analyticsDaily/${dnesKluc()}/visits`), (cur) => (cur || 0) + 1)
      .catch(e => console.warn('⚠️ visits: zápis zlyhal', e));
  } catch (e) {
    console.warn('⚠️ visits: zápis zlyhal', e);
  }
}

/* ============================================================
   PREHĽAD PRE ADMIN PANEL
   ⚠️ Číta POSLEDNÝCH 30 DNÍ PO JEDNOM KĽÚČI, nie celú vetvu. Pravidlá
   povoľujú čítanie len na samotnom čísle (analyticsDaily/{deň}/visits),
   lebo transakcia pri zápise ho musí prečítať; vypísať vetvu a dostať
   tak históriu dní nemôže nikto.
============================================================ */
const PREHLAD_DNI = 30;

export async function getVisitsOverview() {
  const db = getDb();
  if (!db) return null;

  const kluce = [];
  for (let i = 0; i < PREHLAD_DNI; i++) kluce.push(klucPred(i));

  const hodnoty = await Promise.all(kluce.map(async (k) => {
    try {
      const snap = await get(ref(db, `analyticsDaily/${k}/visits`));
      return snap.exists() ? Number(snap.val()) || 0 : 0;
    } catch (e) {
      return 0;
    }
  }));
  const podlaDna = Object.fromEntries(kluce.map((k, i) => [k, hodnoty[i]]));
  const sucet = (dni) => kluce.slice(0, dni).reduce((s, k) => s + podlaDna[k], 0);

  const last14 = [];
  for (let i = 13; i >= 0; i--) {
    const day = klucPred(i);
    last14.push({ day, visits: podlaDna[day] || 0 });
  }

  return {
    dnes: podlaDna[dnesKluc()] || 0,
    za7: sucet(7),
    za30: sucet(30),
    last14,
    pocetDni: kluce.filter(k => podlaDna[k] > 0).length
  };
}

/* ============================================================
   POČÍTADLO PREZÝVOK – jedno číslo namiesto zoznamu hráčov.
   Volá sa pri vzniku NOVEJ prezývky; nič o hráčovi neukladá.
============================================================ */
export function pripocitajPrezyvku() {
  try {
    const db = getDb();
    if (!db) return;
    runTransaction(ref(db, 'stats/pocetPrezyvok'), (cur) => (cur || 0) + 1)
      .catch(e => console.warn('⚠️ stats: počítadlo prezývok zlyhalo', e));
  } catch (e) {
    console.warn('⚠️ stats: počítadlo prezývok zlyhalo', e);
  }
}

/* ============================================================
   UPRATANIE STARÝCH DNÍ – len na vyžiadanie z admin panelu,
   žiadna automatika.

   ⚠️ Vetva sa nedá vypísať (pravidlá), takže sa nedá zistiť, ktoré dni
   v nej sú. Namiesto výpisu sa VYPOČÍTAJÚ dátumy okna 12–36 mesiacov
   dozadu a zapíše sa na ne null jedným viaccestným zápisom. Zápis null
   na neexistujúci kľúč nič nespraví, takže je to bezpečné.
============================================================ */
export async function zmazStareDni(mesiace = 12) {
  const db = getDb();
  if (!db) return { zmazane: 0 };

  const odDna = Math.round(mesiace * 30.44);
  const doDna = Math.round(36 * 30.44); // 36 mesiacov dozadu stačí
  const updates = {};
  let pocet = 0;
  for (let i = odDna; i <= doDna; i++) { updates[klucPred(i)] = null; pocet++; }

  await update(ref(db, 'analyticsDaily'), updates);
  return { zmazane: pocet, hranica: klucPred(odDna), poznamka: 'prepísané dátumy okna, nie zistené dni' };
}

/* Skloňovanie: 1 otvorenie, 2–4 otvorenia, 5+ otvorení. */
export function otvoreniaTvar(n) {
  if (n === 1) return `${n} otvorenie`;
  if (n >= 2 && n <= 4) return `${n} otvorenia`;
  return `${n} otvorení`;
}
