'use strict';

/* ============================================================
   obsah/testy/panacik-data.js
   Panáčik z tvarov – 10 miest tela, tri tvary, prevaha a najslabšia
   zložka.

   ⚠️ AUTORSTVO. Cvičenie pochádza z tréningov komunikácie autorky
   (Mgr. Júlia Pluhárová), prepísané a vyhodnotené po svojom. NIE JE
   TO AI OBSAH a označenie „Pripravila AI" sem nepatrí.

   Mechanika (10 miest, klikaním sa cyklujú tri tvary, vyhodnotí sa
   prevaha a najslabšia zložka) je prevzatá z archívu Synced
   (SHAPE_GAME) bez zmeny.

   ⚠️ TRETIA ZLOŽKA SA VOLÁ „Telo", nie „Sex" ako v archíve. Trojica je
   klasická – hlava, srdce, telo – a „Sex" ju pomenúval príliš úzko.
   Dlhý popis nesie to, čo autorka myslí pod živočíšnosťou. V Lolinom
   príbehu (hodnoty-data.js) zostáva „Sex", lebo tam pomenúva skutok,
   nie zložku osobnosti – rozdiel je zámerný.
   Významy tvarov sa nemenia: △ pudová energia, ○ cit, □ poriadok.
============================================================ */

window.PANACIK_HRA = {
  intro: 'Nie je to lepšie ani horšie — ukazuje to len, z čoho práve teraz skladáš seba.',

  howto: 'Poskladaj panáčika z 10 dielikov. Klikaním na dielik prepínaš tvar: ' +
         '△ telo, ○ cit, □ rozum. Nerozmýšľaj dlho, prvé pocity bývajú najúprimnejšie.',

  /* Poradie = poradie cyklu pri klikaní. */
  shapes: [
    { id: 'telo',  glyph: '△', label: 'Telo',  long: 'Telo (živočíšnosť, inštinkt, energia)' },
    { id: 'cit',   glyph: '○', label: 'Cit',   long: 'Cit (emócie, blízkosť, srdce)' },
    { id: 'rozum', glyph: '□', label: 'Rozum', long: 'Rozum (logika, poriadok, hlava)' }
  ],

  slots: [
    { id: 'hlava',     label: 'Hlava' },
    { id: 'trup',      label: 'Trup' },
    { id: 'lruka',     label: 'Ľavá ruka' },
    { id: 'pruka',     label: 'Pravá ruka' },
    { id: 'ldlan',     label: 'Ľavá dlaň' },
    { id: 'pdlan',     label: 'Pravá dlaň' },
    { id: 'lstehno',   label: 'Ľavá noha' },
    { id: 'pstehno',   label: 'Pravá noha' },
    { id: 'lchodidlo', label: 'Ľavé chodidlo' },
    { id: 'pchodidlo', label: 'Pravé chodidlo' }
  ],

  results: {
    dominant: {
      rozum: 'Ideš hlavou — poriadok a jasná myšlienka ti dávajú istotu.',
      cit:   'Ideš srdcom — blízkosť a emócie sú pre teba kompas.',
      telo:  'Ideš telom — energia a inštinkt ťa poháňajú.'
    },
    /* Remíza na vrchu dvoch zložiek: jedna veta o rovnováhe, nie dve
       samostatné „Ideš…", ktoré by zneli ako dve tvrdenia. Kľúč je v poradí
       zložiek zo shapes (telo, cit, rozum). Trojitá remíza pri 10 dielikoch
       nastať nemôže. */
    dominantTie: {
      'telo+cit':   'Telo a srdce ti vedú dnes spoločne — ideš podľa toho, čo cítiš a čo ťa ťahá.',
      'telo+rozum': 'Telo a hlava ti idú dnes spolu — čo premyslíš, to aj hneď rozbehneš.',
      'cit+rozum':  'Srdce a hlava ti idú dnes rovnako nahlas — rozmýšľaš aj cítiš a ani jedno nepreváži.'
    },
    lowest: {
      rozum: 'Rozum je dnes v úzadí — rozhoduješ viac citom a telom, a aj to je cesta.',
      cit:   'Emócie sú dnes tichšie — čo neznamená, že tam nie sú.',
      telo:  'Telo je dnes v úzadí — energia sa práve sústreďuje inde.'
    },
    /* Remíza na spodku – najslabšia zložka sa nemenuje, tak aspoň povie prečo. */
    lowestTie: 'Zvyšné dve zložky máš dnes blízko seba — ani jedna nie je výrazne v úzadí.',
    note: 'Nie je to lepšie ani horšie. Ideálna nie je prevaha jednej zložky, ale pomer, ' +
          'ktorý sedí práve tebe — a ten sa v rôznych obdobiach mení. 💛'
  }
};
