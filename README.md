# Manažérska akadémia

Manažérska akadémia je tréningová appka na komunikáciu v práci — asertivitu,
spätnú väzbu, Ja-výroky, komunikačné polohy, poznávanie druhých a aktívne
počúvanie. Obsahuje súboje, kartičky, prípady z praxe, bifľovačku a Tréning
spätnej väzby, v ktorom odpoveď hráča prejdú traja AI mentori.

Appka beží bez build kroku: čisté ES moduly, Firebase RTDB cez gstatic,
serverless funkcie na Verceli (`api/`).

## Počítanie otvorení aplikácie

**Čo sa počíta.** Jediná vec: koľkokrát sa appka za deň otvorila. Počíta sa
každé otvorenie vrátane anonymného — modul prezývku vôbec nevidí.

**Kde to je uložené.** Vo Firebase RTDB, vetva `analyticsDaily/{YYYY-MM-DD}`
s jediným poľom `visits`. Nič iné sa nezapisuje.

**Čo sa neukladá.** V prehliadači nevzniká žiadny kľúč — ani localStorage, ani
sessionStorage, ani cookie. Jednotliví návštevníci sa nerozlišujú, čísla sa
nespájajú s prezývkou ani s IP adresou a nepoužíva sa žiadny externý merací
nástroj.

**Kód.** `scripts/visits.js` (zápis, prehľad, mazanie starých dní); volá sa
z `init.js` pri štarte appky, mimo akejkoľvek vetvy „ak má hráč prezývku“,
bez `await` a celé v `try/catch`.

**Prehľad.** Admin panel → *📊 Otvorenia aplikácie*: dnešok, 7 dní, 30 dní,
graf a tabuľka za posledných 14 dní. Pod prehľadom je tlačidlo, ktoré na
vyžiadanie zmaže dni staršie ako 12 mesiacov (žiadna automatika).

**⚠️ Dni pred 18. 10. 2026 nie sú porovnateľné** s novšími. Dovtedy appka
počítala len otvorenia prihlásených prezývok (`if (!nick) return;`), takže
staršie čísla sú výrazne nižšie, než aká bola skutočná návštevnosť.

**⚠️ `analyticsDaily` NEPATRÍ do zoznamu mazaných vetiev pri resete databázy**
(fáza F, ukážkový režim). Reset vracia hráčske dáta do východiskového stavu;
počet otvorení appky s hráčmi nesúvisí a vymazaním by sa stratila jediná
dlhodobá rada o využívaní. Keď bude reset vznikať, táto veta patrí priamo ku
zoznamu vetiev.

**Zrušená analytika.** Do 18. 10. 2026 existovala vetva `analytics/{prezývka}`
(`firstSeen`, `lastSeen`, `visitCount`, zoznam dní) a rozlišovanie nových od
vracajúcich sa. Bol to verejne čitateľný záznam o prítomnosti konkrétneho
človeka v čase, preto je vetva aj s kódom zmazaná. Rozlišovanie návštevníkov
by vyžadovalo značku v zariadení, a tá nie je nevyhnutná na fungovanie služby —
teda by potrebovala súhlasovú lištu. Miesto, kde by taká funkcia vznikala, je
označené konštantou `REZIM_S_IDENTIFIKATOROM` v `scripts/visits.js`.

## Kompas (typológia)

Samostatná stránka `typologia.html`: 16 tvrdení, dve osi (Blízkosť/Odstup,
Kontinuita/Zmena), štyri kvadranty a archetypy. Obsah je v
`obsah/testy/typologia-data.js` a do `data.js` enginu sa nemieša.

**Model je KÓPIA zo Synced** (repo synced-dating-app, `window.RT_TEST` a
`window.ARCHETYPES`), nie zdieľaný súbor. Rozhodnuté 5. 12. 2026: texty sú
prepísané do pracovného kontextu a obe appky žijú ďalej oddelene — Synced si
necháva vzťahové znenie aj párovanie archetypov, akadémia párovanie
nepotrebuje. Zmena na jednej strane sa na druhej NEDEJE sama.
*(Tú istú poznámku treba doplniť aj do README Synced — do toho repozitára sa
odtiaľto nezasahuje.)*

**Výsledok ostáva v prehliadači natrvalo** (`typo_rt`, `typo_meno`), do
databázy nejde nič a stránka vôbec nenačítava Firebase. Pôvodná
30-minútová platnosť je zrušená a nahradená tlačidlom „Zmazať môj výsledok".

**Pohlavie appka nepozná**, preto sa podoba archetypu neurčuje za človeka —
ponúknu sa mu mužská, ženská aj neutrálna a vyberie si sám. Neutrálna podoba
je vlastnosť, nie postava, a zámerne nemá obrázok.

**Obrázky archetypov pripravila AI** (Copilot) a je to pri každom napísané —
rovnaké pravidlo ako pri textoch. Po kontrole garantom sa označenie mení na
pečať 🎓.

Test sa dá otvoriť priamo odkazom `?test=typologia`, ktorý presmeruje na
stránku. To je celá „výzva, sprav si test" — žiadne výsledky sa nevymieňajú.

## Rebríček hodnôt

Samostatná stránka `hodnoty.html`, obsah v `obsah/testy/hodnoty-data.js`.
Cvičenie autorky (Mgr. Júlia Pluhárová) z tréningov komunikácie — **nie je to
AI obsah**. Príbeh o Lole vychádza zo staršieho školiaceho cvičenia o Abigail,
autorka ho dvadsať rokov používa vo vlastnej úprave.

**Nie je to test osobnosti, je to cvičenie o konflikte.** Pointou je zistiť, že
vlastné poradie hodnôt nie je samozrejmé. Na tréningu to prinesie diskusia,
v appke **Hodnota týždňa**: po zoradení človek uvidí, čo dali na prvé miesto
ostatní v tom istom týždni.

**Čo sa ukladá.** V prehliadači poradie (`hodnoty_poradie`) a týždeň, v ktorom
tento prehliadač hlasoval (`hodnoty_hlas`). Na server ide **jedna anonymná
voľba** — ktorá hodnota skončila prvá — ako prírastok počítadla
`hodnotaTyzdna/{RRRR-Www}/{laska|ego|sex|peniaze|rozum}`. Celé poradie ani
prezývka sa neodosielajú.

**Pravidlo v `database.rules.json`** dovolí len prírastok presne o jeden,
len päť id hodnôt a len kľúč týždňa v tvare `RRRR-Www`. Prírastok v slučke
sa bez prihlasovania zastaviť nedá a pri piatich anonymných počítadlách to
vedome neriešime.

Hodnota **Sex** zostáva v príbehu tak, ako ju autorka má na tréningu —
pomenúva skutok. V Panáčikovi je tretia zložka **Telo**; rozdiel je zámerný.

## Panáčik z tvarov

Samostatná stránka `panacik.html`, obsah v `obsah/testy/panacik-data.js`.
Cvičenie autorky z tréningov — **nie je to AI obsah**. Mechanika je z archívu
Synced bez zmeny: 10 miest tela, klikaním sa cyklujú tri tvary, vyhodnotí sa
prevaha a najslabšia zložka.

Tretia zložka sa volá **Telo** (živočíšnosť, inštinkt, energia), nie „Sex"
ako v archíve — trojica hlava, srdce, telo. Významy tvarov sa nemenia.

Výsledok ostáva v prehliadači natrvalo (`panacik_dieliky`), s tlačidlom
„Zmazať môj výsledok". **Na server nejde nič**, stránka nenačítava Firebase.
Otvára sa aj odkazom `?test=panacik`.

## Ako pridať okruh

Počet okruhov v oblasti je na troch miestach a musí sedieť:

1. `data.js` — `loadJsonQuestions("Názov oblasti", "obsah/<slug>/", <počet>)`
2. `memoryDefinitions.js` — `MEMORY_AREAS[].count`
3. `scripts/dashboardStats.js` — `DASHBOARD_AREAS[].subAreas[].maxOkruh`

## Obsah na odbornú kontrolu

Texty okruhov, situácie v Tréningu spätnej väzby aj vzorové odpovede
(`api/_trening-kalibracia.js`) sú podklady na odbornú kontrolu, nie hotové
učebné materiály. Obsah stojí na verejne známych modeloch z oblasti
komunikácie a psychológie (transakčná analýza, Johariho okno, asertívne práva,
Riemann-Thomann, techniky aktívneho počúvania), spracovaných vlastnými slovami.
