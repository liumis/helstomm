export type DesignHotspotSeed = {
  title: string;
  description: string;
  techDetail: string;
  xPct: number;
  yPct: number;
  productSlug?: string;
};

export type DesignCategorySeed = {
  slug: string;
  name: string;
  menuTitle: string;
  menuIconName: string;
  badge: string;
  pageTitle: string;
  subtitle: string;
  pageIntro: string;
  diagramTitle: string;
  diagramSubtitle: string;
  diagramImageUrl: string;
  diagramLabeled?: boolean;
  diagramZoom?: boolean;
  assemblyTitle: string;
  assemblyCaption: string;
  assemblyBackgroundUrl: string;
  ctaLabel: string;
  showInMenu: boolean;
  showOnHome?: boolean;
  cardBadge?: string;
  cardTitle?: string;
  cardDescription?: string;
  cardImageUrl?: string;
  cardBadgeIcon?: 'Building' | 'Shield' | 'Leaf';
  cardTheme?: 'standard' | 'eco';
  cardTargetSlug?: string;
  cardCtaLabel?: string;
  cardIconKey?: 'pastatai' | 'inzineriniai' | 'tvarus' | 'moduliniai';
  sortOrder: number;
  hotspots: DesignHotspotSeed[];
};

const BUILDING_HOTSPOTS: DesignHotspotSeed[] = [
  {
    title: 'Filigran dvigubos sienos plokštės',
    description:
      'Gamykloje pagamintos dvi lygiagrečios 50-70 mm sienutės su erdviniu karkasu. Užtikrina idealų paviršių be tinkavimo.',
    techDetail: 'Sienos storis iki 50 cm | Betono klasė C30/37',
    xPct: 22,
    yPct: 35,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Monolitinis šerdis (betonavimas)',
    description:
      'Objekte užpilamas prekinis betonas sujungia elementus į vientisą monolitinę karkaso struktūrą be jokių tradicinių klojinių.',
    techDetail: '100% Monolitinis vientisumas ir akustinė izoliacija',
    xPct: 55,
    yPct: 65,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Filigran perdangų plokštė',
    description: 'Surenkama-monolitinė perdanga su integruota armatūra. Sutrumpina karkaso rengimo laiką iki 50%.',
    techDetail: 'Projektuojamas storis 200-250 mm',
    xPct: 75,
    yPct: 25,
    productSlug: 'perdangos',
  },
  {
    title: 'Termoizoliacinė jungtis (balkonai)',
    description: 'Isokorb tipo nerūdijančio plieno armavimo karkasas, visiškai eliminuojantis šalčio tiltelius.',
    techDetail: 'A++ Energetinė klasė ir Pasyvus standartas',
    xPct: 30,
    yPct: 80,
    productSlug: 'balkonai',
  },
];

/** Hotspots for the zoomed unlabeled building cutaway on /pastatai */
const PASTATAI_HOTSPOTS: DesignHotspotSeed[] = [
  {
    title: 'Klinkerio plytelės',
    description:
      'Gamyklinis Filigran sienų apdailos variantas su klinkerio plytelėmis – gatavas fasadas be papildomo tinkavimo.',
    techDetail: 'Klinkerio apdaila ant Filigran dvigubos sienos',
    xPct: 18,
    yPct: 22,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Grafinis betonas',
    description:
      'Filigran sienos su grafiniu betono paviršiumi – architektūrinė tekstūra jau gamykloje.',
    techDetail: 'Grafinis betonas | Filigran fasado plokštė',
    xPct: 16,
    yPct: 38,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Gelžbetoniniai balkonai',
    description:
      'Surenkami gelžbetoniniai balkonai su termoizoliacine jungtimi – be šalčio tiltelių.',
    techDetail: 'Balkonai su Isokorb tipo jungtimi',
    xPct: 14,
    yPct: 48,
    productSlug: 'balkonai',
  },
  {
    title: 'Filigran dviguba siena: šerdis ir girderiai',
    description:
      'Dviguba siena iki monolitinio užpildo: matosi sienutės, šerdis ir erdviniai girderiai.',
    techDetail: 'Sienutės 50–70 mm | Betono klasė C30/37',
    xPct: 22,
    yPct: 78,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Sienos pjūvis: apvalkalas · šerdis · šiltinimas',
    description:
      'Šiluminė Filigran siena su apvalkalu, monolitinė šerdimi ir integruotu šiltinimu.',
    techDetail: 'THERMAL siena | A++ energetinė klasė',
    xPct: 42,
    yPct: 18,
    productSlug: 'thermal-siena',
  },
  {
    title: 'HalfSlab™ perdanga su girderiais',
    description:
      'Surenkama-monolitinė HalfSlab™ perdanga su gamykliniais girderiais ir jungiamąja armatūra.',
    techDetail: 'HalfSlab™ | Storis pagal apkrovą',
    xPct: 48,
    yPct: 36,
    productSlug: 'perdangos',
  },
  {
    title: 'Jungiamoji armatūra kitam aukštui',
    description:
      'Iš sienų išleistos jungiamojo armatūros strypai sekančio aukšto sienoms ir perdangai.',
    techDetail: 'Jungiamoji armatūra pagal projekto mazgą',
    xPct: 52,
    yPct: 28,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Su matrica (tekstūra)',
    description:
      'Filigran sienų paviršius su matrica – architektūrinė tekstūra be papildomo apdailos sluoksnio.',
    techDetail: 'Matricinė tekstūra ant Filigran sienos',
    xPct: 38,
    yPct: 42,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Akmens plokštė',
    description:
      'Filigran siena su akmens plokščių apdaila – gamyklinis fasado sprendimas.',
    techDetail: 'Akmens apdaila ant Filigran sienos',
    xPct: 40,
    yPct: 55,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Betoninis paviršius',
    description:
      'Lygus gamyklinis betono paviršius – paruoštas dažymui ar paliekamas kaip architektūrinis betonas.',
    techDetail: 'Gamyklinis betono paviršius be tinkavimo',
    xPct: 36,
    yPct: 68,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Stilobato perdanga: girderiai ir armatūra',
    description:
      'Stilobato / podiumo perdanga su HalfSlab™ girderiais ir armatūra prieš monolitinį užpildą.',
    techDetail: 'HalfSlab™ stilobato perdanga',
    xPct: 72,
    yPct: 58,
    productSlug: 'perdangos',
  },
];

const ENGINEERING_HOTSPOTS: DesignHotspotSeed[] = [
  {
    title: 'Monolitinis betonas ant HalfSlab™',
    description:
      'Objekte užpilamas betonas sujungia HalfSlab™ plokštę su tunelio sienomis į vientisą monolitinę perdangą be atskirų klojinių.',
    techDetail: 'Monolitinis užpildas ant gamyklinės HalfSlab™ plokštės',
    xPct: 30,
    yPct: 21,
    productSlug: 'perdangos',
  },
  {
    title: 'Pamatų plokštė su jungiamąja armatūra',
    description:
      'Pamatų plokštė su išleistomis jungiamojo armatūros strypais, prie kurių jungiamos Filigran dvigubos sienos ir perdanga.',
    techDetail: 'Jungiamoji armatūra pagal projekto mazgą',
    xPct: 16,
    yPct: 42,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Tunelio sienos – Filigran dviguba siena',
    description:
      'Gamykloje pagamintos dvigubos sienos tunelio vamzdžiui. Montuojamos kaip klojinys ir po betonavimo tampa monolitinės konstrukcijos dalimi.',
    techDetail: 'Sienutės 50–70 mm | Betono klasė C30/37–C35/45',
    xPct: 29,
    yPct: 50,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'HalfSlab™ perdanga su girderiais',
    description:
      'Surenkama-monolitinė perdanga su gamykliniais girderiais. Sutrumpina tunelio perdangos įrengimą ir sumažina klojinių kiekį.',
    techDetail: 'HalfSlab™ su girderiais | Storis pagal apkrovą',
    xPct: 44,
    yPct: 29,
    productSlug: 'perdangos',
  },
  {
    title: 'Sparninė siena',
    description:
      'Sparninė siena formuoja tunelio įvažiavimą, sulaiko gruntą šonuose ir sujungia pravažiavimą su atraminių sienų sistema.',
    techDetail: 'Gelžbetoninė sparninė siena pagal tunelio geometriją',
    xPct: 20,
    yPct: 76,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Tunelis / pravažiavimas',
    description:
      'Požeminis pravažiavimas iš Filigran sienų ir HalfSlab™ perdangos – greitai montuojamas karkasas be tradicinių klojinių.',
    techDetail: 'Surenkama-monolitinė tunelio dėžė',
    xPct: 36,
    yPct: 70,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Dviguba siena prieš betonavimą: girderiai',
    description:
      'Filigran dviguba siena iki monolitinio užpildo: matosi erdvinis karkasas ir girderiai, kurie laiko sienutes montavimo metu.',
    techDetail: 'Erdvinis karkasas ir girderiai prieš betonavimą',
    xPct: 73,
    yPct: 15,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Pralaida iš gelžbetoninių elementų',
    description:
      'Mažo skerspjūvio pralaida iš Filigran dvigubų sienų – greitai montuojama, po betonavimo tampa monolitinė.',
    techDetail: 'Filigran sienos pralaidos vamzdžiui',
    xPct: 62,
    yPct: 56,
    productSlug: 'dviguba-siena',
  },
  {
    title: 'Atraminė siena su kontraforsais',
    description:
      'Gruntą sulaikanti atraminė siena su kontraforsais. Tinka iškasoms, rampos šlaitams ir tunelio prieigoms.',
    techDetail: 'Kontraforsai padidina atsparumą grunto slėgiui',
    xPct: 79,
    yPct: 38,
    productSlug: 'dviguba-siena',
  },
];

export const DESIGN_CATEGORY_SEEDS: DesignCategorySeed[] = [
  {
    slug: 'pastatai',
    name: 'Pastatai',
    menuTitle: 'Pastatai',
    menuIconName: 'Building2',
    badge: 'Surenkama-monolitinė Karkaso Sistema',
    pageTitle: 'PASTATAI',
    subtitle: 'Monolito tvirtumas. Gamyklos greitis.',
    pageIntro:
      'Viena sistema. Pilnai suderinti „Filigran“ sienų ir perdangų sprendimai visam pastato karkasui nuo pamatų iki stogo, garantuojantys greitą montavimą bei neribotą pritaikymo laisvę.',
    diagramTitle: 'PASTATO KONSTRUKCINIS MODELIS',
    diagramSubtitle:
      'Spustelėkite aktyvias nuorodas – jos atidaro Filigran sienų, perdangų ir balkonų gaminius',
    diagramImageUrl: '/pastatai-konstrukcinis-modelis.jpg',
    diagramLabeled: false,
    diagramZoom: true,
    assemblyTitle: 'GREITAS KONSTRUKCIJŲ SURINKIMAS',
    assemblyCaption:
      'Animacinis 3D karkaso montavimo gidas: nuo pirmojo aukšto dvigubų sienų iki stogo Filigran perdangų užpylimo.',
    assemblyBackgroundUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
    ctaLabel: 'Užsakyti pastato karkaso analizę',
    showInMenu: true,
    showOnHome: true,
    cardBadge: 'Surenkamas gelžbetonis',
    cardTitle: 'Pastatai',
    cardDescription:
      'Filigran surenkama-monolitinė gelžbetonio sistema gyvenamiesiems ir komerciniams pastatams: nuo rūsio iki stogo.',
    cardImageUrl: '/Concrete_Vision_2018_pastatai.jpeg',
    cardBadgeIcon: 'Building',
    cardTheme: 'standard',
    cardTargetSlug: 'pastatai',
    cardCtaLabel: 'Sužinoti daugiau',
    cardIconKey: 'pastatai',
    sortOrder: 1,
    hotspots: PASTATAI_HOTSPOTS,
  },
  {
    slug: 'inzineriniai',
    name: 'Inžineriniai statiniai',
    menuTitle: 'Inžineriniai statiniai',
    menuIconName: 'Compass',
    badge: 'Specialioji Inžinerija',
    pageTitle: 'INŽINERINIAI STATINIAI',
    subtitle: '',
    pageIntro:
      '„Filigran“ kompozitinės konstrukcijos – pažangus sprendimas inžineriniams statiniams, sujungiantis monolito vientisumą ir gamyklinį tikslumą, garantuojantys ypatingą tvirtumą ir trumpiausią montavimo laiką.',
    diagramTitle: 'INŽINERINIŲ STATINIŲ KONSTRUKCINIS MODELIS',
    diagramSubtitle:
      'Spustelėkite aktyvias nuorodas – jos atidaro Filigran sienų ir HalfSlab™ gaminius',
    diagramImageUrl: '/inzineriniai-tunelis.jpg',
    diagramLabeled: false,
    diagramZoom: true,
    assemblyTitle: 'LENGVAS SURINKIMAS KIEKVIENAM MONTUOTOJUI',
    assemblyCaption: 'Inžinerinių atraminių sienelių ir požeminių statinių Filigran karkaso montavimo instrukcija.',
    assemblyBackgroundUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=1200',
    ctaLabel: 'Gauti inžinerinio statinio analizę',
    showInMenu: true,
    showOnHome: true,
    cardBadge: 'Specialioji inžinerija',
    cardTitle: 'Inžineriniai statiniai',
    cardDescription:
      'Atraminės sienos, kameros, rezervuarai ir kiti statiniai. Tinka vandeniui nepralaidžioms konstrukcijoms ir didelėms apkrovoms.',
    cardImageUrl: '/PROGRESS_Tiefbaukatalog_DE_2024_v12_SCREEN_Inzineriniai.jpeg',
    cardBadgeIcon: 'Shield',
    cardTheme: 'standard',
    cardTargetSlug: 'inzineriniai',
    cardCtaLabel: 'Sužinoti daugiau',
    cardIconKey: 'inzineriniai',
    sortOrder: 2,
    hotspots: ENGINEERING_HOTSPOTS,
  },
  {
    slug: 'tvarus-pastatas',
    name: 'Tvarus Pastatas (CO₂ betonas)',
    menuTitle: 'Tvarus Pastatas (CO₂ betonas)',
    menuIconName: 'Leaf',
    badge: 'Tvarumo ir CO₂ Mažinimo Sprendimai',
    pageTitle: 'TVARUS PASTATAS (CO₂ BETONAS)',
    subtitle: 'Žaliojo betono ir optimizuoto svertinio karkaso statybos technologija',
    pageIntro:
      'Inovatyvūs mažaangliai gelžbetonio sprendimai, sumažinantys konstrukcijų CO₂ pėdsaką iki 40%. Filigran elementai leidžia tiksliai dozuoti medžiagas ir užtikrinti žiedinės ekonomikos principus.',
    diagramTitle: 'TVARAUS PASTATO KONSTRUKCINIS MODELIS',
    diagramSubtitle: 'Spustelėkite aktyvias nuorodas, kad pamatytumėte mažaanglio gelžbetonio karkaso mazgus',
    diagramImageUrl: '/80456-16320159.webp',
    assemblyTitle: 'GREITAS KONSTRUKCIJŲ SURINKIMAS',
    assemblyCaption:
      'Animacinis 3D karkaso montavimo gidas: nuo pirmojo aukšto dvigubų sienų iki stogo Filigran perdangų užpylimo.',
    assemblyBackgroundUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
    ctaLabel: 'Užsakyti projekto analizę',
    showInMenu: true,
    showOnHome: true,
    cardBadge: 'Žalioji linija',
    cardTitle: 'Tvari statyba (eco betonas)',
    cardDescription:
      'Betonas su mažesniu CO₂ pėdsaku. Padeda pasiekti A++ energinę klasę ir rinkti LEED / BREEAM taškų.',
    cardImageUrl: '/ECO betonas3.png',
    cardBadgeIcon: 'Leaf',
    cardTheme: 'eco',
    cardTargetSlug: 'tvarus-pastatas',
    cardCtaLabel: 'Sužinoti daugiau',
    cardIconKey: 'tvarus',
    sortOrder: 3,
    hotspots: BUILDING_HOTSPOTS,
  },
  {
    slug: 'moduliniai-statiniai',
    name: 'Moduliniai statiniai ir slėptuvės',
    menuTitle: 'Moduliniai statiniai ir slėptuvės',
    menuIconName: 'Container',
    badge: 'MS ir slėptuvės',
    pageTitle: 'MODULINIAI STATINIAI IR SLĖPTUVĖS',
    subtitle: 'Transportuojami betoniniai moduliai ir apsauginiai civiliniai statiniai',
    pageIntro:
      'Betoniniai moduliniai statiniai (MS) ir slėptuvės – atskira Helstomm sritis šalia Filigran pastatų karkaso. Gaminame transportuojamus betoninius namus ir pilnai autonomines požemines ar antžemines slėptuves.',
    diagramTitle: '',
    diagramSubtitle: '',
    diagramImageUrl: '/modulinis-statinys.jpg',
    assemblyTitle: '',
    assemblyCaption: '',
    assemblyBackgroundUrl: '',
    ctaLabel: 'Susisiekti',
    showInMenu: true,
    showOnHome: true,
    cardBadge: 'MS ir slėptuvės',
    cardTitle: 'Moduliniai statiniai ir slėptuvės',
    cardDescription:
      'Transportuojami betoniniai moduliniai statiniai ir apsauginiai civiliniai statiniai – požeminės ir antžeminės slėptuvės.',
    cardImageUrl: '/modulinis-statinys.jpg',
    cardBadgeIcon: 'Shield',
    cardTheme: 'standard',
    cardTargetSlug: 'moduliniai-statiniai',
    cardCtaLabel: 'Sužinoti daugiau',
    cardIconKey: 'moduliniai',
    sortOrder: 4,
    hotspots: [],
  },
  {
    slug: 'gyvenamieji-namai',
    name: 'Gyvenamieji namai',
    menuTitle: 'Gyvenamieji namai',
    menuIconName: 'Home',
    badge: 'Gyvenamosios Statybos Sprendimai',
    pageTitle: 'GYVENAMIEJI NAMAI',
    subtitle: 'Maksimali garso izoliacija ir greitas karkaso montavimas',
    pageIntro:
      'Optimalūs Filigran dvigubų sienų bei perdangų sprendimai daugiabučiams, kotedžams ir gyvenamųjų namų kvartalams. Užtikrinamas aukščiausias komfortas bei A++ energetinio naudingumo klasė.',
    diagramTitle: 'GYVENAMOJO NAMO KONSTRUKCINIS MODELIS',
    diagramSubtitle: 'Spustelėkite aktyvias nuorodas, kad pamatytumėte Filigran sienų ir perdangų sprendimus daugiabučiams',
    diagramImageUrl: '/80456-16320159.webp',
    assemblyTitle: 'GREITAS KONSTRUKCIJŲ SURINKIMAS',
    assemblyCaption:
      'Animacinis 3D karkaso montavimo gidas: nuo pirmojo aukšto dvigubų sienų iki stogo Filigran perdangų užpylimo.',
    assemblyBackgroundUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
    ctaLabel: 'Užsakyti projekto analizę',
    showInMenu: false,
    sortOrder: 10,
    hotspots: BUILDING_HOTSPOTS,
  },
  {
    slug: 'industriniai-pastatai',
    name: 'Industriniai pastatai',
    menuTitle: 'Industriniai pastatai',
    menuIconName: 'Factory',
    badge: 'Pramoninės Statybos Sprendimai',
    pageTitle: 'INDUSTRINIAI PASTATAI',
    subtitle: 'Išskirtinis tvirtumas, ilgaamžiškumas ir gamybinis efektyvumas',
    pageIntro:
      'Filigran gelžbetonio konstrukcijos gamykloms, sandėliams ir logistikos centrams. Užtikrinamos didelės apkrovos, atsparumas ugniai ir greita statybų eiga.',
    diagramTitle: 'INDUSTRINIO PASTATO KONSTRUKCINIS MODELIS',
    diagramSubtitle: 'Spustelėkite aktyvias nuorodas, kad pamatytumėte pramoninius sienų ir perdangų mazgus',
    diagramImageUrl: '/80456-16320159.webp',
    assemblyTitle: 'GREITAS KONSTRUKCIJŲ SURINKIMAS',
    assemblyCaption:
      'Animacinis 3D karkaso montavimo gidas: nuo pirmojo aukšto dvigubų sienų iki stogo Filigran perdangų užpylimo.',
    assemblyBackgroundUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
    ctaLabel: 'Užsakyti projekto analizę',
    showInMenu: false,
    sortOrder: 11,
    hotspots: BUILDING_HOTSPOTS,
  },
  {
    slug: 'komerciniai-pastatai',
    name: 'Komerciniai pastatai',
    menuTitle: 'Komerciniai pastatai',
    menuIconName: 'Landmark',
    badge: 'Verslo ir Prekybos Sprendimai',
    pageTitle: 'KOMERCINIAI PASTATAI',
    subtitle: 'Lanksčios erdvės, estetiški gamykliniai paviršiai ir maži eksploatacijos kaštai',
    pageIntro:
      'Aukštos kokybės Filigran konstrukcijos biurams, prekybos centrams bei daugiafunkciniams verslo kompleksams. Švarūs paviršiai sumažina apdailos darbus.',
    diagramTitle: 'KOMERCINIO PASTATO KONSTRUKCINIS MODELIS',
    diagramSubtitle: 'Spustelėkite aktyvias nuorodas, kad pamatytumėte komercinių pastatų gelžbetonio sprendimus',
    diagramImageUrl: '/80456-16320159.webp',
    assemblyTitle: 'GREITAS KONSTRUKCIJŲ SURINKIMAS',
    assemblyCaption:
      'Animacinis 3D karkaso montavimo gidas: nuo pirmojo aukšto dvigubų sienų iki stogo Filigran perdangų užpylimo.',
    assemblyBackgroundUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
    ctaLabel: 'Užsakyti projekto analizę',
    showInMenu: false,
    sortOrder: 12,
    hotspots: BUILDING_HOTSPOTS,
  },
  {
    slug: 'viesieji-pastatai',
    name: 'Viešieji pastatai',
    menuTitle: 'Viešieji pastatai',
    menuIconName: 'Landmark',
    badge: 'Visuomeninės Paskirties Statyba',
    pageTitle: 'VIEŠIEJI PASTATAI',
    subtitle: 'Padidintas saugumas, priešgaisrinė apsauga ir ilgalaikis patikimumas',
    pageIntro:
      'Sprendimai mokykloms, darželiams, ligoninėms ir administraciniams pastatams. Monolitinis vientisumas užtikrina ypatingą seisminį bei gaisrinį saugumą.',
    diagramTitle: 'VIEŠOJO PASTATO KONSTRUKCINIS MODELIS',
    diagramSubtitle: 'Spustelėkite aktyvias nuorodas, kad pamatytumėte visuomeninių pastatų karkaso elementus',
    diagramImageUrl: '/80456-16320159.webp',
    assemblyTitle: 'GREITAS KONSTRUKCIJŲ SURINKIMAS',
    assemblyCaption:
      'Animacinis 3D karkaso montavimo gidas: nuo pirmojo aukšto dvigubų sienų iki stogo Filigran perdangų užpylimo.',
    assemblyBackgroundUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
    ctaLabel: 'Užsakyti projekto analizę',
    showInMenu: false,
    sortOrder: 13,
    hotspots: BUILDING_HOTSPOTS,
  },
  {
    slug: 'individuali-statyba',
    name: 'Individuali statyba',
    menuTitle: 'Individuali statyba',
    menuIconName: 'Hammer',
    badge: 'Privačių Namų Statybos Sprendimai',
    pageTitle: 'INDIVIDUALI STATYBA',
    subtitle: 'Moderni, greita ir itin tiksli vienbučių namų statyba',
    pageIntro:
      'Filigran technologija individualiems gyvenamiesiems namams ir viloms. Gamykloje pagaminti elementai garantuoja idealiai lygias sienas ir lubas.',
    diagramTitle: 'INDIVIDUALAUS NAMO KONSTRUKCINIS MODELIS',
    diagramSubtitle: 'Spustelėkite aktyvias nuorodas, kad pamatytumėte individualių namų Filigran karkasą',
    diagramImageUrl: '/80456-16320159.webp',
    assemblyTitle: 'GREITAS KONSTRUKCIJŲ SURINKIMAS',
    assemblyCaption:
      'Animacinis 3D karkaso montavimo gidas: nuo pirmojo aukšto dvigubų sienų iki stogo Filigran perdangų užpylimo.',
    assemblyBackgroundUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
    ctaLabel: 'Užsakyti projekto analizę',
    showInMenu: false,
    sortOrder: 14,
    hotspots: BUILDING_HOTSPOTS,
  },
];
