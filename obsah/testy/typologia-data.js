'use strict';

/* ============================================================
   obsah/testy/typologia-data.js
   Obsah testu Kompas – 16 tvrdení, osi, kúty, póly a archetypy.

   ⚠️ KÓPIA, NIE ZDIEĽANÝ SÚBOR. Model pochádza zo Synced
   (synced-dating-app, window.RT_TEST + window.ARCHETYPES), ale texty
   sú prepísané do pracovného kontextu a ďalej žijú oddelene –
   rozhodnuté 5. 12. 2026 (možnosť A, kópia bez väzby). Synced si
   necháva vzťahové znenie aj párovanie archetypov; akadémia
   párovanie nepotrebuje vôbec.
   Keď sa niečo zmení tu, v Synced sa to NEDEJE samo, a naopak.

   ⚠️ Do data.js enginu akadémie sa tento obsah nemieša – načítava ho
   výhradne typologia.html.

   ⚠️ OBSAH NA ODBORNÚ KONTROLU. Tvrdenia, kúty, póly a popisy
   archetypov sú z podkladu zadávateľky; príbehy archetypov, rastové
   hrany a poznámky sú prepísané zo vzťahového znenia do pracovného –
   čakajú na jej kontrolu. Model je vlastný (dve osi, štyri kvadranty),
   nie prevzatý z publikovaného testu.

   Štruktúra je zámerne zhodná so Synced, aby logika stránky bola
   prenosná bez úprav.
============================================================ */

window.RT_TEST = {
  intro: '16 krátkych tvrdení, škála 1–5. Nie je to o správne/zle — ukazuje to, ' +
         'kde ti je v práci prirodzene dobre. Máš ich tu všetky naraz, nech vidíš, ' +
         'koľko ešte zostáva.',

  scaleEnds: ['Vôbec mi nesedí', 'Úplne mi sedí'],

  /* Štyri póly, každý so štyrmi tvrdeniami. Poradie je zámerne
     premiešané, nech sa škála nedá „vyplniť po stĺpcoch". */
  items: [
    { id: 'rt1',  pole: 'blizkost',   text: 'Najradšej pracujem s ľuďmi okolo seba — spoločná práca ma napĺňa viac než samota.' },
    { id: 'rt2',  pole: 'kontinuita', text: 'Radšej mám plán a viem, čo bude — improvizácia ma stresuje.' },
    { id: 'rt3',  pole: 'odstup',     text: 'Aj v dobrom tíme potrebujem hodiny, keď ma nikto neruší — inak sa nesústredím.' },
    { id: 'rt4',  pole: 'zmena',      text: 'Keď sa práca priveľa opakuje, dusím sa — potrebujem novosť.' },
    { id: 'rt5',  pole: 'blizkost',   text: 'Keď je v tíme napätie, nedá mi pokoj, kým si to spolu nevyjasníme.' },
    { id: 'rt6',  pole: 'odstup',     text: 'Problémy riešim najradšej sám(a); o pomoc si poviem až na koniec.' },
    { id: 'rt7',  pole: 'kontinuita', text: 'Istota a stálosť mi dávajú väčší pokoj než vzrušenie z neznáma.' },
    { id: 'rt8',  pole: 'zmena',      text: 'Spontánne „poďme do toho hneď" ma nabíja viac než starostlivý plán.' },
    { id: 'rt9',  pole: 'blizkost',   text: 'O to, čo si myslím, sa podelím hneď — nenosím si to v sebe.' },
    { id: 'rt10', pole: 'zmena',      text: 'Rád(a) skočím do nového projektu, aj keď netuším, ako dopadne.' },
    { id: 'rt11', pole: 'odstup',     text: 'Keď je okolo mňa priveľa ľudí a rozhovorov, potrebujem odstúpiť a nadýchnuť sa.' },
    { id: 'rt12', pole: 'kontinuita', text: 'Zabehnuté a overené mi vyhovuje viac než neustále niečo meniť.' },
    { id: 'rt13', pole: 'zmena',      text: 'Pevné pravidlá a stereotyp ma zväzujú — potrebujem voľnosť.' },
    { id: 'rt14', pole: 'blizkost',   text: 'Keď pracujem dlho sám(a), chýba mi kontakt — potrebujem ľudí okolo seba.' },
    { id: 'rt15', pole: 'kontinuita', text: 'Náhle zmeny plánov ma vykoľaja — potrebujem predvídateľnosť.' },
    { id: 'rt16', pole: 'odstup',     text: 'Časť toho, čo si myslím, si nechávam pre seba aj pred blízkymi kolegami.' }
  ],

  axes: {
    os1: { plusLabel: 'Blízkosť',   minusLabel: 'Odstup' },
    os2: { plusLabel: 'Kontinuita', minusLabel: 'Zmena' }
  },

  corners: {
    'Blízkosť+Kontinuita': 'Si zázemie tímu: teplo, istota a človek, na ktorého sa dá spoľahnúť.',
    'Blízkosť+Zmena':      'Si iskra, ktorá spája: blízkosť ťa hreje a novosť drží tím živý.',
    'Odstup+Kontinuita':   'Pokojná stálosť s vlastným priestorom: spoľahlivá kotva, ktorá potrebuje aj ticho.',
    'Odstup+Zmena':        'Voľnosť a objavovanie: najlepšie ti je, keď máš priestor ísť vlastnou cestou.'
  },

  poles: {
    'Blízkosť':   'Ťahá ťa to k ľuďom: spoločná práca a zdieľanie ťa dobíjajú.',
    'Odstup':     'Potrebuješ vlastný priestor: spolupráca áno, ale s miestom na sústredenie.',
    'Kontinuita': 'Istota a stálosť sú tvoja kotva.',
    'Zmena':      'Novosť ťa nabíja: práca má byť v pohybe.'
  },

  poleBalancedNote: 'Na druhej osi si vyvážene v strede.',

  balanced: 'Si blízko stredu oboch osí: vieš dať tímu blízkosť aj priestor, ' +
            'stálosť aj zmenu — podľa toho, čo práca práve potrebuje.',

  note: 'Žiadny kút nie je lepší ani horší — je to mapa toho, kde ti je v práci ' +
        'prirodzene dobre. Nie je to posudok a nehovorí nič o tom, čo zvládneš.'
};

/* ============================================================
   ARCHETYPY – štyri kvadranty, v každom dve pomenované podoby
   a jedna neutrálna.

   ⚠️ POHLAVIE APPKA NEPOZNÁ a nepýta sa naň. Preto sa po teste
   NEURČUJE podoba za človeka – ponúknu sa mu všetky tri a vyberie si
   sám. Neutrálna podoba je úmyselne vlastnosť, nie postava, aby bola
   plnohodnotnou voľbou, nie náhradnou.

   ⚠️ OBRÁZKY PRIPRAVILA AI (Copilot) – rovnaké pravidlo ako pri
   textoch. Označenie je vidieť pri každom portréte; po kontrole
   garantom sa mení na pečať 🎓. Neutrálna podoba obrázok nemá,
   zámerne: vymyslená postava by z vlastnosti spravila ďalšiu nálepku.
============================================================ */
window.ARCHETYPES = {
  corners: {
    /* Blízkosť + Stálosť */
    BS: {
      icon: 'mec',
      desc: 'Verné srdce tímu. Držíš slovo aj svojich ľudí — pri tebe má človek pocit istoty a zázemia.',
      growthEdge: 'Harmónia je tvoj dar — no niekedy pre pokoj prehltneš, čo ťa trápi, ' +
                  'a nazbiera sa to. Keď sa naučíš povedať svoje láskavo a včas, skôr než ' +
                  'pretečie, tvoje pracovné vzťahy budú ešte pevnejšie. Presne na to je ' +
                  'oblasť Asertivita a Tréning spätnej väzby. 🌱',
      m: {
        name: 'Rytier',
        img: 'assets/archetypes/rytier.png',
        story: 'Keď dáš slovo, platí. Pri zmenách zvažuješ dôsledky a nevrháš sa do nich ' +
               'bezhlavo. Kolegovia vedia, že sa o teba môžu oprieť, aj keď termín horí. ' +
               'Tvoja stálosť nie je pomalosť; je to pevný bod, ku ktorému sa tím vracia.'
      },
      z: {
        name: 'Kráľovná',
        img: 'assets/archetypes/kralovna.png',
        story: 'Nosíš v sebe teplo, ktoré drží tím pokope. Možno si povieš, že dávaš ' +
               'priveľa alebo že sa ťažko lúčiš so zabehnutým — ale práve na tvojej ' +
               'spoľahlivosti stojí to, čomu sa hovorí dobré pracovisko.'
      },
      neutral: {
        name: 'Opora',
        img: null,
        story: 'Si ten, na koho sa dá spoľahnúť. Nehrnieš sa dopredu, ale keď treba ' +
               'pevný bod, nájdu ho pri tebe. Dohody s tebou platia a to tím upokojuje ' +
               'viac, než si možno myslíš.'
      }
    },

    /* Blízkosť + Zmena */
    BZ: {
      icon: 'lutna',
      desc: 'Duša, čo spája a zapaľuje. Prinášaš nové obzory a robíš všedné dni ľahšími.',
      growthEdge: 'Cítiš veci naplno — a preto ťa kritika vie zasiahnuť viac, než dáš ' +
                  'najavo. Keď si spomenieš, že tvoja hodnota nestojí na cudzom hodnotení, ' +
                  'tvoja iskra bude slobodnejšia. A z mnohých nápadov si vyber ten jeden ' +
                  'a dotiahni ho — tímu chýba práve dokončený. 🌱',
      m: {
        name: 'Trubadúr',
        img: 'assets/archetypes/trubadur.png',
        story: 'Vieš rozhýbať aj unavenú poradu a spojiť ľudí, ktorí by sa inak minuli. ' +
               'Nápadov máš toľko, že ich nie je ľahké všetky stihnúť — a predsa práve ' +
               'ty rozbehneš to, čo zamrzlo.'
      },
      z: {
        name: 'Múza',
        img: 'assets/archetypes/muza.png',
        story: 'Vidíš možnosti tam, kde ich iní prehliadnu, a vieš nimi nakaziť. ' +
               'Premenlivosť nie je tvoja slabina — je to prameň, z ktorého v tíme ' +
               'vzniká nové.'
      },
      neutral: {
        name: 'Iskra',
        img: null,
        story: 'Prinášaš pohyb. Kde si ty, tam sa rozhovor pohne a nápad dostane ' +
               'šancu. Tím pri tebe menej zamŕza a viac skúša.'
      }
    },

    /* Odstup + Stálosť */
    OS: {
      icon: 'hviezda',
      desc: 'Majster(ka) tichého umenia. Ideš vlastnou hĺbkou, poctivo a sústredene — a to, čo vytvoríš, má váhu.',
      growthEdge: 'Tvoja rozvaha je poklad — a niekedy druhí nevidia, čo sa v tichu deje, ' +
                  'a zdáš sa im vzdialený(á). Keď z času na čas nahlas povieš, čo si ' +
                  'všímaš, dáš tímu kus toho, čo v sebe nosíš. 🌱',
      m: {
        name: 'Alchymista',
        img: 'assets/archetypes/alchymista.png',
        story: 'Vieš, že na dobrý výsledok treba správny čas. Nenecháš sa strhnúť ' +
               'náladou porady a počkáš si na podstatné. Tvoja presnosť vytvára hodnotu, ' +
               'ktorá vydrží aj druhé čítanie.'
      },
      z: {
        name: 'Hvezdárka',
        img: 'assets/archetypes/hvezdarka.png',
        story: 'V tichu čítaš to, čo iní v zhone prehliadnu, a vidíš súvislosti, ktoré ' +
               'rýchlym očiam unikajú. Nepotrebuješ byť stredom pozornosti; tvoja ' +
               'dôkladnosť je vidieť na výsledku.'
      },
      neutral: {
        name: 'Hĺbka',
        img: null,
        story: 'Pracuješ potichu a dôkladne. Nehovoríš veľa, ale keď niečo povieš, ' +
               'má to váhu — a čo odovzdáš, býva domyslené do konca.'
      }
    },

    /* Odstup + Zmena */
    OZ: {
      icon: 'luk',
      desc: 'Nebojácny(á) hľadač(ka) vlastnej cesty. Sloboda a odvaha sú tvoj kompas.',
      growthEdge: 'Tvoja istota ťa ženie dopredu — a niekedy tak rýchlo, že tichší ľudia ' +
                  'nestihnú povedať svoje. Keď občas pribrzdíš a vypočuješ aj toho, kto ' +
                  'nekričí, tvoje vedenie získa väčšiu silu — pôjdu za tebou radi. 🌱',
      m: {
        name: 'Templár',
        img: 'assets/archetypes/templar.png',
        story: 'Nezastavíš sa pri hranici zadania — tam, kde iní cúvnu, ty hľadáš cestu. ' +
               'Vieš uniesť riziko a vďaka tomu objavíš riešenia, na ktoré by sa iní ' +
               'neodvážili.'
      },
      z: {
        name: 'Amazonka',
        img: 'assets/archetypes/amazonka.png',
        story: 'Slobodu nosíš v sebe a nedáš si ju vziať. Nezdržiavaš sa tam, kde sa ' +
               'veci netýkajú podstaty, a práve preto sa nedáš zlomiť. Tvoja nezávislosť ' +
               'dodá odvahu aj tým, čo sa báli pohnúť.'
      },
      neutral: {
        name: 'Sloboda',
        img: null,
        story: 'Potrebuješ priestor ísť vlastnou cestou — a keď ho máš, prinesieš ' +
               'riešenie, ktoré by v zabehnutom postupe nevzniklo.'
      }
    }
  },

  complementNote: 'Žiadny typ nie je lepší ani horší — každý je kúsok celku. ' +
                  'Preto sa oplatí rozumieť aj opačnej strane: kto ťahá dopredu, ' +
                  'potrebuje toho, kto drží kurz, a naopak.'
};
