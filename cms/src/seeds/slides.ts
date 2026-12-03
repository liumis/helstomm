export type SlideDownloadSeed = {
  label: string;
  url: string;
  icon: 'download' | 'code' | 'check';
};

export type SlideParameterSeed = {
  label: string;
  value: string;
  confirmed?: boolean;
};

export type SlideSeed = {
  slug: string;
  name: string;
  tabSubtitle: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imagePngUrl?: string;
  alt?: string;
  isNew?: boolean;
  parameters?: SlideParameterSeed[];
  targetSlug: string;
  ctaLabel: string;
  ctaAction: 'view' | 'analysis';
  analysisCtaLabel: string;
  calculatorLabel: string;
  highlights: string;
  downloadsTitle: string;
  publishedInCarousel: boolean;
  sortOrder: number;
  downloads: SlideDownloadSeed[];
};

function sharedDownloads(): SlideDownloadSeed[] {
  return [
    {
      label: 'Projektavimo vadovas',
      url: '/downloads/HELSTOMM_Projektavimo_vadovas_v1.1.pdf',
      icon: 'download',
    },
    {
      label: 'Mazgai ir detalės',
      url: '/downloads/HELSTOMM_Mazgai_ir_detales_v1.0.pdf',
      icon: 'code',
    },
    {
      label: 'BIM / CAD objektai',
      url: '/dokumentai',
      icon: 'check',
    },
  ];
}

export const SLIDE_SEEDS: SlideSeed[] = [
  {
    slug: 'dviguba-siena',
    name: 'Dvigubos sienos',
    tabSubtitle: 'Laikančios sienos',
    badge: 'Dviguba siena',
    title: 'Dvigubos sienos',
    subtitle: 'Filigran surenkamos-monolitinės gelžbetoninės sienos',
    description:
      'Dviguba siena (2 sluoksniai) gaminama gamykloje kaip vienas elementas: du gelžbetonio sluoksniai, sujungti armatūros girderiais. Aikštelėje tarpas tarp sluoksnių užpildomas betonu – gaunama vientisa monolitinė siena. Tinka rūsiams, laiptinėms, liftų šachtoms ir daugiaaukščiams pastatams.',
    imageUrl: '/dviguba_siena.png',
    targetSlug: 'dviguba-siena',
    ctaLabel: 'Produkto specifikacija',
    ctaAction: 'view',
    analysisCtaLabel: 'Gauti projekto analizę',
    calculatorLabel: 'Skaičiuoklės: sienos storis, apsauginis sluoksnis',
    highlights: 'Nereikia klojinių\nLygūs paviršiai iš abiejų pusių\nTinka rūsiams ir šachtoms',
    downloadsTitle: 'Techninė medžiaga:',
    publishedInCarousel: true,
    sortOrder: 1,
    downloads: sharedDownloads(),
  },
  {
    slug: 'thermal-siena',
    name: 'Termo sienos',
    tabSubtitle: 'Su PIR izoliacija',
    badge: 'Termo siena (THERMAL)',
    title: 'Termo sienos (THERMAL)',
    subtitle: 'Trisluoksnės sienos su gamykloje įrengta PIR izoliacija',
    description:
      'Dviguba siena, PIR šilumos izoliacija ir išorinis gelžbetonio sluoksnis gaminami gamykloje kaip vienas elementas. Po betonavimo gaunama laikanti ir apšiltinta išorinė siena, kuriai nereikia atskiro fasado apšiltinimo. Skirta A++ energinės klasės pastatams.',
    imageUrl: '/thermal_trisluoksnes_sienos.png',
    targetSlug: 'thermal-siena',
    ctaLabel: 'Produkto specifikacija',
    ctaAction: 'view',
    analysisCtaLabel: 'Gauti projekto analizę',
    calculatorLabel: 'Skaičiuoklė: termo sienos U vertė',
    highlights: 'Izoliacija įrengta gamykloje\nBe atskiro fasado apšiltinimo\nA++ pastatams',
    downloadsTitle: 'Techninė medžiaga:',
    publishedInCarousel: true,
    sortOrder: 2,
    downloads: sharedDownloads(),
  },
  {
    slug: 'perdangos',
    name: 'Perdangos',
    tabSubtitle: 'HalfSlab plokštės',
    badge: 'Perdanga (HalfSlab)',
    title: 'Perdangos (HalfSlab)',
    subtitle: 'Filigran surenkamos-monolitinės perdangų plokštės',
    description:
      'Gamyklinė gelžbetonio plokštė su apatine armatūra ir girderiais veikia kaip nuolatinis klojinys. Ant jos klojama viršutinė armatūra ir betonuojamas monolitinis sluoksnis. Gaunama vientisa dviatramė arba daugiatramė perdanga su lygiu gamykliniu lubų paviršiumi.',
    imageUrl: '/perdanga.png',
    targetSlug: 'perdangos',
    ctaLabel: 'Produkto specifikacija',
    ctaAction: 'view',
    analysisCtaLabel: 'Gauti projekto analizę',
    calculatorLabel: 'Skaičiuoklė: perdangos storis, įrąžymas',
    highlights: 'Nuolatinis klojinys\nLygus lubų paviršius\nMontuojant reikia tik ramščių',
    downloadsTitle: 'Techninė medžiaga:',
    publishedInCarousel: true,
    sortOrder: 3,
    downloads: sharedDownloads(),
  },
  {
    slug: 'kolonos',
    name: 'Kolonos',
    tabSubtitle: 'Su gembėmis ir batais',
    badge: 'Kolona',
    title: 'Kolonos',
    subtitle: 'Surenkamos gelžbetoninės kolonos su gembėmis',
    description:
      'Kolona gaminama gamykloje visu aukščiu – su gembėmis rygeliams ir sijoms atremti, įdėtinėmis detalėmis ir išleista jungiamąja armatūra. Prie pamato tvirtinama inkariniais varžtais per kolonų batus, todėl montuojama be ramsčių ir suvirinimo. Tinka sandėliams, gamybiniams ir komerciniams pastatams bei stoginėms.',
    imageUrl: '/kolonos.webp',
    imagePngUrl: '/kolonos.png',
    alt: 'Surenkama gelžbetoninė kolona su gembe, armatūra ir kolonų batais ant pamato',
    isNew: true,
    parameters: [
      { label: 'Skerspjūvis', value: 'pagal projektą (stačiakampis)', confirmed: true },
      { label: 'Ilgis', value: 'iki 14 m', confirmed: true },
      { label: 'Betonas', value: '≥ C30/37', confirmed: false },
      { label: 'Jungtis su pamatu', value: 'inkariniai varžtai ir kolonų batai', confirmed: true },
    ],
    targetSlug: 'dokumentai',
    ctaLabel: 'Produkto specifikacija',
    ctaAction: 'view',
    analysisCtaLabel: 'Gauti projekto analizę',
    calculatorLabel: '',
    highlights:
      'Gembės ir įdėtinės detalės gamykloje\nTvirtinama varžtais per kolonų batus\nViena sistema su sienomis ir perdangomis',
    downloadsTitle: 'Techninė medžiaga:',
    publishedInCarousel: true,
    sortOrder: 4,
    downloads: sharedDownloads(),
  },
  {
    slug: 'rygeliai',
    name: 'Rygeliai',
    tabSubtitle: 'Perdangų atramoms',
    badge: 'Rygelis',
    title: 'Rygeliai',
    subtitle: 'Rygeliai su lentynomis perdangoms atremti',
    description:
      'Atvirkštinio T arba L skerspjūvio rygelis remiamas ant kolonų gembių, o ant jo lentynų atremiamos Filigran (HalfSlab) perdangos plokštės. Viršutinė dalis su išleistomis apkabomis užbetonuojama kartu su perdangos monolitu – gaunama vientisa rėminė konstrukcija be papildomų sijų.',
    imageUrl: '/rygeliai.webp',
    imagePngUrl: '/rygeliai.png',
    alt: 'Atvirkštinio T skerspjūvio rygelis su armatūra ir ant lentynų atremtomis perdangos plokštėmis',
    isNew: true,
    parameters: [
      { label: 'Skerspjūvis', value: 'atvirkštinis T arba L, pagal projektą', confirmed: true },
      { label: 'Ilgis', value: 'iki 14 m', confirmed: true },
      { label: 'Betonas', value: '≥ C30/37', confirmed: false },
    ],
    targetSlug: 'dokumentai',
    ctaLabel: 'Produkto specifikacija',
    ctaAction: 'view',
    analysisCtaLabel: 'Gauti projekto analizę',
    calculatorLabel: '',
    highlights: 'T ir L skerspjūviai\nRemiami ant kolonų gembių\nBetonuojami kartu su perdanga',
    downloadsTitle: 'Techninė medžiaga:',
    publishedInCarousel: true,
    sortOrder: 5,
    downloads: sharedDownloads(),
  },
  {
    slug: 'sijos',
    name: 'Sijos',
    tabSubtitle: 'Surenkamos ir kompozitinės',
    badge: 'Sija',
    title: 'Sijos',
    subtitle: 'Surenkamos gelžbetoninės sijos',
    description:
      'Stačiakampio skerspjūvio sija gaminama gamykloje su apatine armatūra ir išleistomis apkabomis. Sumontavus ji užbetonuojama kartu su perdangos monolitu ir veikia kaip viena kompozitinė konstrukcija. Tinka didelėms angoms, perdangų atramoms ir sąramoms.',
    imageUrl: '/sijos.webp',
    imagePngUrl: '/sijos.png',
    alt: 'Surenkama gelžbetoninė sija su išleistomis apkabomis ant dviejų atramų',
    isNew: true,
    parameters: [
      { label: 'Skerspjūvis', value: 'pagal projektą', confirmed: true },
      { label: 'Ilgis', value: 'iki 14 m', confirmed: true },
      { label: 'Betonas', value: '≥ C30/37', confirmed: false },
    ],
    targetSlug: 'dokumentai',
    ctaLabel: 'Produkto specifikacija',
    ctaAction: 'view',
    analysisCtaLabel: 'Gauti projekto analizę',
    calculatorLabel: '',
    highlights:
      'Veikia kartu su perdangos monolitu\nLygus gamyklinis apačios paviršius\nIlgis iki 14 m',
    downloadsTitle: 'Techninė medžiaga:',
    publishedInCarousel: true,
    sortOrder: 6,
    downloads: sharedDownloads(),
  },
  {
    slug: 'cokolio',
    name: 'Cokolio plokštės',
    tabSubtitle: 'Su PIR arba be',
    badge: 'Cokolio plokštė',
    title: 'Cokolio plokštės',
    subtitle: 'Vienasluoksnės ir apšiltintos cokolio plokštės',
    description:
      'Cokolio plokštė uždaro pastato apačią tarp kolonų ir yra pagrindas sandwich ar kitam fasadui. Gaminama vienasluoksnė (200 mm) arba apšiltinta – su gamykloje įrengta PIR izoliacija ir išoriniu gelžbetonio sluoksniu. Betonas parenkamas aplinkai, kurią veikia šaltis, drėgmė ir kelių druskos.',
    imageUrl: '/cokolio_plokstes.webp',
    imagePngUrl: '/cokolio_plokstes.png',
    alt: 'Apšiltinta cokolio plokštė: vidinis gelžbetonio sluoksnis, PIR izoliacija ir išorinis sluoksnis',
    isNew: true,
    parameters: [
      {
        label: 'Storis',
        value: '200 mm (vienasluoksnė); apšiltinta – pagal projektą',
        confirmed: true,
      },
      { label: 'Aukštis / ilgis', value: 'pagal projektą; ilgis iki 14 m', confirmed: true },
      { label: 'Betonas', value: '≥ C30/37; XF4 aplinkai – pagal projektą', confirmed: true },
    ],
    targetSlug: 'dokumentai',
    ctaLabel: 'Produkto specifikacija',
    ctaAction: 'view',
    analysisCtaLabel: 'Gauti projekto analizę',
    calculatorLabel: '',
    highlights: 'Su PIR izoliacija arba be jos\nAtsparios šalčiui ir druskoms\nJungiamos su kolonomis',
    downloadsTitle: 'Techninė medžiaga:',
    publishedInCarousel: true,
    sortOrder: 7,
    downloads: sharedDownloads(),
  },
  {
    slug: 'balkonai',
    name: 'Balkonai',
    tabSubtitle: 'Su terminėmis jungtimis',
    badge: 'Balkonas',
    title: 'Balkonai',
    subtitle: 'Balkonų plokštės su šiluminio atskyrimo elementais',
    description:
      'Gaminame dviem būdais: Filigran balkoną, kuris užbetonuojamas kartu su perdangos monolitu, ir visiškai surenkamą masyvų balkoną. Šiluminio atskyrimo elementas (Peikko arba Schöck) įrengiamas gamykloje – jis sumažina šalčio tiltelį tarp balkono ir pastato. Balkono plokštė – iki 3,0 m pločio.',
    imageUrl: '/balkonai_v2.webp',
    imagePngUrl: '/balkonai_v2.png',
    alt: 'Balkono plokštė su armatūra ir šiluminio atskyrimo elementu prie perdangos',
    parameters: [
      { label: 'Plotis', value: 'iki 3,0 m', confirmed: false },
      { label: 'Šiluminė jungtis', value: 'Peikko arba Schöck', confirmed: false },
      {
        label: 'Skaičiavimas',
        value: 'projektuotojas, pagal jungties gamintojo reikalavimus',
        confirmed: false,
      },
    ],
    targetSlug: 'balkonai',
    ctaLabel: 'Produkto specifikacija',
    ctaAction: 'view',
    analysisCtaLabel: 'Gauti projekto analizę',
    calculatorLabel: '',
    highlights:
      'Filigran arba visiškai surenkamas\nŠiluminio atskyrimo elementas gamykloje\nPlotis iki 3,0 m',
    downloadsTitle: 'Techninė medžiaga:',
    publishedInCarousel: true,
    sortOrder: 8,
    downloads: sharedDownloads(),
  },
  {
    slug: 'kitos-konstrukcijos',
    name: 'Kitos konstrukcijos',
    tabSubtitle: 'Pagal individualų projektą',
    badge: 'Kitos konstrukcijos',
    title: 'Kitos konstrukcijos',
    subtitle: 'Laiptinių ir šachtų sienos, Berlyno sienelės, inžineriniai statiniai',
    description:
      'Pagal individualų projektą gaminame ir kitus surenkamus-monolitinius elementus: laiptinių ir šachtų sienas, Berlyno sieneles, pamatų ir didelių apkrovų sienų konstrukcijas. Sprendimą parengia mūsų projektavimo skyrius.',
    imageUrl: '/kitos_konstrukcijos.png',
    targetSlug: 'inzineriniai',
    ctaLabel: 'Aptarti savo konstrukciją',
    ctaAction: 'analysis',
    analysisCtaLabel: '',
    calculatorLabel: '',
    highlights: 'Pagal individualų projektą\nProjektuojame patys\nInžineriniams statiniams',
    downloadsTitle: 'Techninė medžiaga:',
    publishedInCarousel: true,
    sortOrder: 9,
    downloads: sharedDownloads(),
  },
];
