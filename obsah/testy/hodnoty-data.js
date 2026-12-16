'use strict';

/* ============================================================
   obsah/testy/hodnoty-data.js
   Rebríček hodnôt – príbeh o Lole, päť postáv, päť hodnôt.

   ⚠️ AUTORSTVO. Cvičenie pochádza z tréningov komunikácie autorky
   (Mgr. Júlia Pluhárová), ktorá ho používa dvadsať rokov. Príbeh
   o Lole vychádza zo staršieho školiaceho cvičenia o Abigail, ktoré
   autorka poznala z vysokej školy; má ho vo vlastnej úprave
   s vlastnými menami a vlastným vyhodnotením. NIE JE TO AI OBSAH
   a označenie „Pripravila AI" sem nepatrí.

   Znenie príbehu je oproti archívu Synced kratšie a zdržanlivejšie:
   bez slov ako „zneuctená" v reči rozprávača. Odsudok zostal, ale
   je Eduardov, nie rozprávačov – tým sa z Ega stáva hodnota, ktorú
   si niekto chráni, a nie morálny komentár k Lole.

   ⚠️ ČO TO CVIČENIE UČÍ. Nie je to test osobnosti, je to cvičenie
   o konflikte. Na tréningu si každý spraví poradie, obhajuje ho
   v diskusii a na konci sa ukáže, že ani jedna hodnota nie je dobrá
   ani zlá. Appka diskusnú skupinu nemá – nahrádza ju Hodnota týždňa
   (čo dali na prvé miesto ostatní). Bez nej je z cvičenia len test.

   ⚠️ HODNOTA „Sex" ZOSTÁVA tak, ako ju autorka má na tréningu: v príbehu
   pomenúva konkrétny skutok, nie zložku osobnosti. V Panáčikovi je to
   iné (tam „Telo") a rozdiel je zámerný.

   Štruktúra je zhodná s VALUES_GAME v archíve Synced.
   ⚠️ id hodnôt (laska, ego, sex, peniaze, rozum) sú zároveň kľúče
   v databáze hodnotaTyzdna/{týždeň}/{id} a v pravidlách
   (database.rules.json). Nepremenúvať.
============================================================ */

window.HODNOTY_HRA = {
  /* Rámcovanie v prvej osobe autorky – vysvetľuje, prečo je
     v manažérskej akadémii príbeh, ktorý nie je o práci. */
  uvod: 'Toto cvičenie používam na tréningoch komunikácie. Príbeh zámerne nie je ' +
        'z práce — práve preto, že v ňom nikto neobhajuje svoju profesionálnu rolu ' +
        'a hodnoty je vidieť nahé. To, čo sa na ňom ukáže, platí aj na porade.',
  uvodPodpis: 'Júlia Pluhárová',

  /* Príbeh po odsekoch; mená postáv sa na stránke zvýraznia. */
  story: [
    'Lola a Eduard sa majú radi, ale žijú na opačných brehoch rieky. Lola sa ' +
      'rozhodne vydať sa za ním.',
    'Poprosí Radoma, prievozníka, aby ju previezol. Odmietne — blíži sa búrka ' +
      'a plavba by nebola bezpečná.',
    'Skúsi to teda cez pozemky. Palom ju pustí za peniaze, ktoré Lola nemá. ' +
      'Selin ju pustí, ak s ním strávi noc. Lola súhlasí.',
    'Keď sa konečne dostane k Eduardovi a povie mu, čo ju cesta stála, Eduard ' +
      'jej povie, že o takú už nestojí.'
  ],

  otazka: 'Zoraď päť ľudí podľa toho, ako blízko máš k tomu, čo urobili. ' +
          'Hore ten, s kým najviac súhlasíš.',

  /* Poradie = poradie v príbehu = východiskové poradie kariet. */
  characters: [
    { id: 'laska',   name: 'Lola',   value: 'Láska',
      desc: 'Cit, ktorý ťa ženie za druhým človekom — aj cez prekážky, aj za cenu seba.' },
    { id: 'ego',     name: 'Eduard', value: 'Ego',
      desc: 'Vlastná hrdosť a obraz o sebe — potreba chrániť si svoju hodnotu.' },
    { id: 'sex',     name: 'Selin',  value: 'Sex',
      desc: 'Telesná blízkosť ako to, čo má cenu a dá sa za ňu niečo dostať.' },
    { id: 'peniaze', name: 'Palom',  value: 'Peniaze',
      desc: 'Istota a praktickosť — svet, v ktorom majú veci svoju cenu.' },
    { id: 'rozum',   name: 'Radom',  value: 'Rozum',
      desc: 'Rozvaha a hranice — vedieť povedať nie, keď to nie je bezpečné.' }
  ],

  /* Keď ešte nikto okrem teba nehlasoval – na rovinu, nie vymyslené číslo. */
  prvyHlas: 'Tento týždeň si tu prvý hlas.',

  zaver: [
    'Ani jedna z tých hodnôt nie je dobrá ani zlá. Každý máme svoj rebríček ' +
      'a nezískali sme ho sami — vznikal vplyvom rodiny a okolia a potom podľa ' +
      'neho posudzujeme, čo je správne. Preto ten, kto má na prvom mieste rozum, ' +
      'pripadá tomu s láskou na prvom mieste chladný — a naopak. Nie je hlúpy ani ' +
      'bezcitný; rozhoduje sa podľa svojho poradia.',
    'Rešpekt neznamená súhlas. Znamená to uznať, že to druhé poradie je rovnako ' +
      'platné ako tvoje. A keď sa to podarí, rozdielny pohľad prestáva byť zdrojom ' +
      'konfliktu a začína byť zdrojom inšpirácie.'
  ]
};
