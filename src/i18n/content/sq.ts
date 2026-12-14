import type { SiteContent } from './types'

/**
 * Albanian content. Machine-translated as an initial pass — recommended to have
 * a native speaker proofread before launch. Slugs, hrefs, tech-stack names and
 * capability names are kept identical to English so URLs and generated params
 * match across locales.
 */
const sq: SiteContent = {
  company: {
    tagline: 'Tre Mendje. Mundësi të Pafundme.',
    supportingMessage:
      'Ne dizajnojmë, ndërtojmë dhe automatizojmë produkte dixhitale që i çojnë bizneset përpara.',
    seoDescription:
      'ParallelMinds është një agjenci dixhitale që ndërton faqe interneti të shpejta, aplikacione web dhe mobile, automatizim me AI dhe produkte SaaS, si dhe menaxhon përmbajtje për rrjete sociale dhe prodhim videosh. Strategji, dizajn, inxhinieri dhe përmbajtje në një ekip të vetëm.',
    hours: 'E hënë – E premte · 09:00 – 18:00',
    responseTime: 'Përgjigje brenda 2 ditësh pune',
    location: 'Ferizaj 70000 Kosovë XK',
    serviceAreas: ['Kosovë', 'Bashkimi Evropian', 'Në distancë kudo']
  },
  nav: [
    { label: 'Ballina', href: '/' },
    { label: 'Shërbimet', href: '/services' },
    { label: 'Punët', href: '/work' },
    { label: 'Procesi', href: '/#process' },
    { label: 'Rreth nesh', href: '/about' },
    { label: 'Kontakti', href: '/contact' }
  ],
  services: [
    {
      slug: 'web-design-development',
      title: 'Dizajn & Zhvillim Web',
      description:
        'Faqe interneti të shpejta, moderne dhe të fokusuara te konvertimi, të ndërtuara rreth biznesit tuaj — të dizajnuara për t’u renditur, për t’u ngarkuar shpejt dhe për t’i kthyer vizitorët në kërkesa.',
      bullets: ['Sisteme dizajni', 'Performancë Core Web Vitals', 'Ndërtime të gatshme për SEO']
    },
    {
      slug: 'web-mobile-applications',
      title: 'Aplikacione Web & Mobile',
      description:
        'Aplikacione web dhe mobile të shkallëzueshme, të dizajnuara për përdorues realë dhe rritje afatgjatë — jo vetëm për një demo në ditën e nisjes.',
      bullets: ['UX të fokusuar te përdoruesi', 'Arkitekturë e shkallëzueshme', 'Publikime të besueshme']
    },
    {
      slug: 'ai-automation',
      title: 'AI & Automatizim',
      description:
        'Sisteme inteligjente dhe rrjedha pune me AI që ulin punën e përsëritur, lidhin veglat për të cilat tashmë paguani dhe i kthejnë orë ekipit tuaj.',
      bullets: ['Rrjedha pune me agjentë AI', 'Integrime veglash', 'Raportim operacional']
    },
    {
      slug: 'saas-product-development',
      title: 'Zhvillim Produkti SaaS',
      description:
        'Zhvillim i plotë i produktit SaaS — nga koncepti dhe arkitektura fillestare deri te një sistem në prodhim që mund ta shisni.',
      bullets: ['Nga plani te publikimi', 'Instrumentim produkti', 'Realizim me kujdes për sigurinë']
    },
    {
      slug: 'ui-ux-product-design',
      title: 'Dizajn UI/UX & Produkti',
      description:
        'Ndërfaqe të qarta dhe intuitive që i bëjnë produktet komplekse të lehta për t’u përdorur — dhe të lehta për ekipin tuaj për t’i zhvilluar më tej.',
      bullets: ['Strategji UX', 'Prototipa interaktivë', 'Përputhje nga dizajni te ndërtimi']
    },
    {
      slug: 'integrations-infrastructure',
      title: 'Integrime & Infrastrukturë',
      description:
        'API të besueshme, pagesa, shërbime cloud, analitikë dhe integrime me sisteme biznesi që përballojnë trafik real.',
      bullets: ['Integrime API', 'Infrastrukturë cloud', 'Observability dhe monitorim']
    },
    {
      slug: 'social-media-management',
      title: 'Menaxhim i Rrjeteve Sociale',
      description:
        'Përmbajtje që e mban markën tuaj të dukshme — postime, reels dhe montime videosh të planifikuara, të prodhuara dhe të publikuara sipas një kalendari te i cili mund të mbështeteni vërtet.',
      bullets: ['Kalendarë përmbajtjeje', 'Dizajn postimesh & reels', 'Montim videosh', 'Planifikim dhe publikim']
    }
  ],
  commitments: [
    {
      title: 'Një përgjigje brenda dy ditësh pune',
      description:
        'Çdo kërkesë lexohet nga një prej partnerëve, jo nga një radhë shitjesh. Do të merrni përgjigje sido që të jetë.'
    },
    {
      title: 'Një plan me shkrim para çdo fature',
      description:
        'Fushëveprimi, qasja, afati dhe kostoja së pari me shkrim. Ju vendosni me shifrat para syve.'
    },
    {
      title: 'Gjithçka që prodhojmë është e juaja',
      description:
        'Kodi, dizajnet dhe llogaritë janë tuajat. Pa varësi, pa licencë që duhet të vazhdoni të na paguani.'
    },
    {
      title: 'Një pikë kontakti gjatë gjithë kohës',
      description:
        'Flisni drejtpërdrejt me njerëzit që e bëjnë punën — pa menaxher llogarie që përcjell mesazhe.'
    }
  ],
  faqs: [
    {
      question: 'Çfarë bën vërtet ParallelMinds?',
      answer:
        'Ne jemi një agjenci produktesh dixhitale. Dizajnojmë dhe ndërtojmë faqe interneti, aplikacione web dhe mobile dhe produkte SaaS, dhe automatizojmë punën manuale rreth tyre duke përdorur AI dhe integrime sistemesh. Strategjia, dizajni dhe inxhinieria ndodhen në një ekip të vetëm, kështu që asgjë nuk humbet gjatë dorëzimit.'
    },
    {
      question: 'Jeni një agjenci e re — pse duhet t’ju besojmë këtë?',
      answer:
        'Sepse ju themi të vërtetën që në fillim. Nuk shpikim logo apo rezultate klientësh — çdo element në seksionin tonë Punët është i etiketuar për atë që është, ose punë e dorëzuar për klientë ose një projekt konceptual i brendshëm. Përveç kësaj, merrni një plan me shkrim para se të angazhoheni, pronësi të plotë mbi gjithçka që prodhojmë dhe qasje të drejtpërdrejtë te partnerët që bëjnë punën. Na gjykoni sipas planit që ju dërgojmë.'
    },
    {
      question: 'Sa kushton një projekt?',
      answer:
        'Varet nga fushëveprimi, dhe nuk pretendojmë ndryshe. Pas një bisede të shkurtër, ju dërgojmë një propozim me shkrim me fushëveprim të fiksuar dhe një çmim të qartë, që të mos hamendësoni kurrë. Faqet më të vogla marketingu dhe platformat më të mëdha me porosi qëndrojnë në pika shumë të ndryshme, prandaj kalkulojmë për çdo angazhim në vend që të publikojmë një listë fikse çmimesh.'
    },
    {
      question: 'Sa zgjat një projekt?',
      answer:
        'Një faqe marketingu e fokusuar zakonisht matet në javë; një aplikacion me porosi ose platformë SaaS në muaj. Ju japim një afat fazë pas faze në propozim, dhe shihni progres funksional gjatë gjithë kohës, në vend që të prisni një zbulim të madh në fund.'
    },
    {
      question: 'Kush e zotëron kodin dhe dizajnet?',
      answer:
        'Ju. Depot, skedarët e dizajnit, domenet dhe llogaritë cloud dorëzohen në emrin tuaj, me dokumentim. Nëse ndonjëherë doni të kaloni te një ekip tjetër, asgjë në konfigurimin tonë nuk ju ndalon.'
    },
    {
      question: 'Çfarë ndodh pas nisjes?',
      answer:
        'Ne mbetemi në dispozicion. Çdo projekt përfundon me një periudhë mbështetjeje, dhe shumica e klientëve vazhdojnë me një marrëveshje mujore për mirëmbajtje, monitorim dhe përmirësime të vazhdueshme. Nisja është pika ku fillojnë të vijnë të dhënat e dobishme, ndaj është momenti më i keq për t’u zhdukur.'
    },
    {
      question: 'A mund t’i menaxhoni rrjetet tona sociale përveç ndërtimit të faqes?',
      answer:
        'Po, dhe të dyja funksionojnë më mirë së bashku. Planifikojmë kalendarë përmbajtjeje, dizajnojmë postime dhe reels, montojmë video dhe publikojmë sipas një kalendari që kanalet tuaja të mbeten aktive pa qenë nevoja që dikush në ekipin tuaj të mendojë për to çdo mëngjes. Meqë e ndërtojmë edhe faqen, mesazhi, pamja vizuale dhe faqet e uljes mbeten të njëtrajtshme në vend që të tërhiqen në drejtime të ndryshme.'
    },
    {
      question: 'A punoni me klientë jashtë Kosovës?',
      answer:
        'Po. Jemi të vendosur në Ferizaj, Kosovë, dhe punojmë në distancë me klientë në të gjithë Bashkimin Evropian dhe më gjerë. Gjithçka kalon përmes dokumenteve të përbashkëta, thirrjeve të planifikuara dhe progresit të dukshëm, kështu që distanca nuk është faktor në mënyrën si bëhet puna.'
    },
    {
      question: 'Si fillojmë?',
      answer:
        'Na dërgoni formularin e kërkesës për projekt ose një email ku përshkruani çfarë doni të ndërtoni, përmirësoni ose automatizoni. Përgjigjemi brenda dy ditësh pune me leximin tonë të problemit, rrugën që do të ndiqnim dhe çfarë do të përfshinte. Kjo bisedë nuk ka asnjë kosto.'
    }
  ],
  workProjects: [
    {
      slug: 'ludent-clinic',
      title: 'LUDent Clinic',
      industry: 'Shëndetësi · Stomatologji',
      description:
        'Një faqe për një klinikë dentare dhe estetike ku çdo trajtim ka faqen e vet, galeria e rezultateve ngarkohet shpejt edhe në telefon, dhe klinika i redakton të gjitha vetë.',
      services: ['Dizajn web', 'Zhvillim web', 'Konfigurim CMS', 'Baza SEO'],
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Sanity CMS', 'Vercel'],
      label: 'Projekt Klienti',
      concept: false,
      year: '2026',
      url: 'https://ludentclinic.com',
      overview: [
        'LUDent është një klinikë dentare dhe estetike në Kosovë. Implante, ortodonci, veneers, zbardhim, plus ana e estetikës së fytyrës. Hyn brenda dhe të duket më afër një spa-je se sa një ordinance dentare. Kjo ishte pikërisht ajo që faqja e tyre e vjetër nuk arriti kurrë ta tregonte.',
        'Ndaj e rindërtuam. Çdo trajtim mori faqen e vet në vend të një liste të gjatë. Mjekët morën profile të vërteta. Rastet para-dhe-pas shkuan në një galeri që ngarkohet mirë edhe në telefon, gjë që këtu ka më shumë rëndësi seç duket, sepse thuajse të gjithë e gjejnë një klinikë në telefon. Kërkesat për termin shkojnë drejt te klinika.',
        'Çdo gjë që ekipi e ndryshon shpesh qëndron në Sanity. Trajtimet, mjekët, rastet e reja të galerisë: i redaktojnë vetë, pa zhvillues në mes. Faqja funksionon në Next.js dhe Vercel, dhe ka hapësirë për të shtuar një gjuhë të dytë sa herë ta duan.'
      ]
    },
    {
      slug: 'lirimi-maintenance-dashboard',
      title: 'Lirimi Maintenance Dashboard',
      industry: 'Menaxhim Pronash',
      description:
        'Një panel i vetëm për një kompani mirëmbajtjeje pronash: klientët, banesat, kontratat dhe kush ka të drejtë të ndryshojë çfarë. Zëvendësoi një grumbull tabelash.',
      services: ['Dizajn produkti', 'Aplikacion web', 'Zhvillim API', 'Qasje sipas roleve'],
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL'],
      label: 'Projekt Klienti',
      concept: false,
      year: '2026',
      overview: [
        'Lirimi kujdeset për banesat dhe hapësirat e përbashkëta që vijnë me to. Më parë, e gjitha qëndronte në tabela dhe mesazhe chati. Klientët në një skedar, njësitë në një tjetër, dhe një pjesë e mirë e datave të kontratave në kokën e dikujt.',
        'Ajo që donin ishte një vend i vetëm nga i cili zyra të mund të punonte vërtet. Ndërtuam anën administruese të tij: klientët, banesat, kontratat dhe llogaritë e përdoruesve mbi to. Rolet vendosin kush sheh çfarë, kështu që një administrator dhe një punonjës nuk marrin të njëjtin ekran. E gjithë ndërfaqja është në shqip, sepse këtë flasin gjithë ditën njerëzit që e përdorin.',
        'Prapa tij është një backend FastAPI mbi Postgres, me autentikim JWT dhe një shtresë të tipizuar mes të dyjave që frontend-i të mos dalë jashtë sinkronizimit. Asgjë ekzotike. U ndërtua për t’u zgjeruar, sepse do të zgjerohet.'
      ]
    },
    {
      slug: 'klinika-ime',
      title: 'Klinika IME',
      industry: 'Shëndetësi · Kirurgji Vaskulare & Pediatri',
      description:
        'Një faqe për një klinikë në Prishtinë me dy specialitete, kirurgji vaskulare dhe pediatri. Çdo trajtim ka faqen e vet, dhe klinika është vetëm një prekje larg në telefon.',
      services: ['Dizajn web', 'Zhvillim web', 'Arkitekturë informacioni', 'Strukturë përmbajtjeje'],
      stack: ['Next.js', 'React', 'TypeScript', 'Vercel'],
      label: 'Projekt Klienti',
      concept: false,
      year: '2026',
      url: 'https://www.klinikaime-ks.com',
      overview: [
        'Klinika IME është një klinikë private në Prishtinë që merret me dy gjëra shumë të ndryshme: kirurgji vaskulare, për venat dhe arteriet, dhe pediatri. E njëjta faqe duhet të funksionojë si për dikë që shqetësohet për venat e këmbëve, ashtu edhe për një prind me fëmijë të sëmurë, dhe asnjëri prej tyre nuk duhet të gërmojë nëpër faqet e tjetrit.',
        'Ndaj struktura e ndjek këtë ndarje. Kirurgjia vaskulare ndahet në vena dhe arterie, dhe secili nga pesëmbëdhjetë trajtimet, nga ablacioni me laser dhe me radiofrekuencë te stentimi i arteries karotide dhe vaksinimet e fëmijëve, ka faqen e vet që shpjegon çfarë është dhe kur rekomandohet. Faqet e specialiteteve u përgjigjen pyetjeve që njerëzit kanë para vizitës së parë: kur duhet parë një specialist, si zhvillohet ekzaminimi dhe çfarë ndodh gjatë konsultës.',
        'E gjithë faqja është në shqip, gjuha në të cilën kërkojnë pacientët e saj. Në telefon, thirrja e klinikës, dërgimi i një emaili ose udhëzimet për të arritur atje janë vetëm një prekje larg. Është një ndërtim i thjeshtë me Next.js në Vercel, pa CMS që duhet mirëmbajtur: trajtimet, ekipi dhe orari ruhen në skedarë të dhënash të tipizuar, kështu që shtimi i një procedure është një ndryshim i vogël dhe i lehtë për t’u kontrolluar.'
      ]
    },
    {
      slug: 'krt-gutachten',
      title: 'KRT Gutachten',
      industry: 'Automjete · Ekspertizë Dëmesh',
      description:
        'Një rindërtim për një ekspert të pavarur të dëmeve të automjeteve në Ulm dhe Hamm. Shoferët rezervojnë me pak hapa një kontroll në vend, dhe KRT i telefonon për ta konfirmuar.',
      services: ['Dizajn web', 'Zhvillim web', 'Rrjedhë rezervimi', 'SEO lokale'],
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WhatsApp Cloud API', 'Google Places API', 'Vercel'],
      label: 'Projekt Klienti',
      concept: false,
      year: '2026',
      url: 'https://www.krt-gutachten.de',
      overview: [
        'KRT është një ekspert i pavarur për dëmet e automjeteve, një Kfz-Gutachter, që punon nga Ulm dhe Hamm në Gjermani. Pas një aksidenti ata vijnë te makina, qoftë në shtëpi, në punë apo tashmë në servis, dhe përpilojnë raportin që i duhet kërkesës për dëmshpërblim. Faqen e tyre të vjetër në WordPress e zëvendësuam me një faqe të ndërtuar rreth një detyre të vetme: ta çojë shoferin që sapo ka pasur aksident deri te një kontroll i rezervuar.',
        'Rezervimi fillon me një pyetje: a e shkaktuat ju aksidentin? Nëse po, për vlerësimin vendos sigurimi juaj, ndaj faqja e shpjegon këtë dhe ndalet aty, në vend që të mbledhë një kërkesë që KRT nuk mund ta pranojë. Të gjithë të tjerët zgjedhin një ditë dhe një interval kohor dhe tregojnë ku ndodhet automjeti. Kërkesa shkon drejt te KRT, me një njoftim përmes WhatsApp në telefonin e pronarit, dhe ata telefonojnë për ta konfirmuar.',
        'Shumica e njerëzve kërkojnë një ekspert në qytetin e tyre, ndaj ka një faqe për secilin nga shtatë shërbimet, nga një faqe për Ulm dhe për Hamm, dhe faqe për qytetet përreth, secila me tekstin e vet e jo një kopje me emrin e ndërruar. Vlerësimet në Google vijnë nga profili i tyre, një banner pëlqimi i mban analitikën dhe hartat të fikura derisa vizitori të pajtohet, dhe të dhënat e strukturuara u japin motorëve të kërkimit, përfshirë kërkimin me AI, faktet për t’i cituar.'
      ]
    },
    {
      slug: 'concept-project-aurora',
      title: 'Aurora Platform',
      industry: 'SaaS Biznesi',
      description:
        'Një panel operacionesh i ndërtuar për t’iu përgjigjur shpejt një pyetjeje: çfarë kërkon vëmendje sot. Gjithçka tjetër është një klik larg në vend që të jetë në ekranin e parë.',
      services: ['Dizajn UI/UX', 'Aplikacion web', 'Rrjedha pune automatizimi'],
      stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis'],
      label: 'Projekt Konceptual',
      concept: true,
      overview: [
        'Shumica e paneleve të operacioneve kanë të njëjtën të metë. Tregojnë gjithçka, njësoj, gjatë gjithë kohës. Kështu që personi që e hap në orën 9 kalon me sy njëzet pllaka duke kërkuar dy që vërtet ndryshuan gjatë natës.',
        'Aurora është përpjekja jonë për të kundërtën. Ekrani i parë mban atë që kërkon një vendim sot dhe asgjë tjetër. Pjesa tjetër ekziston ende, një nivel më poshtë, ku nuk konkurron për vëmendje. Të kuptosh çfarë zbret poshtë është pjesa më e madhe e punës së dizajnit këtu, dhe zakonisht pjesa që anashkalohet.',
        'Next.js dhe TypeScript përpara, FastAPI prapa, Postgres për të dhënat, Redis për numërimet që përndryshe do të rillogariteshin në çdo ngarkim faqeje. E ndërtuam brenda ekipit për të testuar idenë, ndaj nuk ka klient dhe as të dhëna reale në të.'
      ]
    },
    {
      slug: 'concept-project-violet-ops',
      title: 'VioletOps',
      industry: 'Automatizim me AI',
      description:
        'Një radhë e brendshme ku AI-ja rendit punën hyrëse dhe harton një përgjigje, pastaj pret që një person ta miratojë. Ekipi kontrollon në vend që të triazhojë.',
      services: ['Integrim AI', 'Automatizim', 'Dizajn sistemesh'],
      stack: ['React', 'Node.js', 'Python', 'FastAPI', 'OpenAI'],
      label: 'Projekt Konceptual',
      concept: true,
      overview: [
        'Ekipet e mbështetjes dhe operacioneve humbin një pjesë habitshëm të madhe të ditës me renditjen. Lexo kërkesën, vendos e kujt është problemi, shkruaj pak a shumë të njëjtën përgjigje që e shkrove tri herë javën e kaluar.',
        'VioletOps e merr këtë kalim të parë. Lexon çfarë erdhi, e drejton, harton një përgjigje dhe pastaj ndalon. Një person miraton, redakton ose e hedh tutje, dhe asgjë nuk arrin te një klient pa këtë hap. Ky ndalim është i qëllimshëm. Një radhë AI që dërgon vetë dështon shumë më shtrenjtë seç kursen, dhe një përgjigje e keqe automatike kushton më shumë besim se sa vlen një javë kohë e kursyer.',
        'React dhe Node përpara, Python dhe FastAPI prapa, me thirrjet e modelit të mbajtura pas kufirit të vet, që një ofrues të mund të ndërrohet pa e shprishur rrjedhën e punës. Ky është një ndërtim i brendshëm, jo një sistem klienti.'
      ]
    },
    {
      slug: 'concept-project-nova-commerce',
      title: 'Nova Commerce',
      industry: 'Tregti Elektronike',
      description:
        'Një dyqan online ku faqja e produktit ngarkohet para se vizitori të dorëzohet, dhe ekipi i marketingut mund të ndryshojë një fushatë pa rezervuar kohë zhvilluesi.',
      services: ['Dizajn web', 'Optimizim performance', 'Strategji CMS'],
      stack: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe', 'Vercel'],
      label: 'Projekt Konceptual',
      concept: true,
      overview: [
        'Shumë dyqane online e humbin vizitorin para se faqja e produktit të mbarojë së vizatuari. Imazhe të rënda, një grumbull skriptesh të palëve të treta që ngarkohen para përmbajtjes, dhe personi tashmë është larguar.',
        'Nova e trajton shpejtësinë si kufizim dizajni në vend të diçkaje që matet në fund dhe pastaj kërkohet ndjesë për të. Faqet e produkteve renderohen në mënyrë statike, imazhet përmasohen për pajisjen që i kërkoi, dhe analitika ngarkohet vetëm pasi faqja të jetë e përdorshme. Gjysma tjetër është ana e përmbajtjes. Fushatat, tekstet dhe faqet e uljes i përkasin ekipit të marketingut, sepse një dyqan që kërkon një zhvillues për të ndryshuar një çmim është një dyqan që në heshtje pushon së përditësuari.',
        'Next.js në Vercel, Stripe për arkëtimin, dhe një shtresë CMS mbi gjithçka që ndryshon më shumë se një herë në tremujor. E ndërtuar brenda ekipit si koncept, ndaj nuk kaloi kurrë asnjë porosi reale përmes tij.'
      ]
    },
    {
      slug: 'concept-project-kinetica',
      title: 'Kinetica Systems',
      industry: 'Logjistikë',
      description:
        'Gjashtë veglat që një ekip dispeçerimi hap çdo mëngjes, të sjella në një ekran të vetëm. Të njëjtat të dhëna, një vend për të parë, dhe askush nuk e rindërton pamjen me dorë.',
      services: ['Dizajn produkti', 'Integrime', 'Raportim'],
      stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Docker', 'Azure'],
      label: 'Projekt Konceptual',
      concept: true,
      overview: [
        'Një ekip dispeçerimi e nis mëngjesin në gjysmë duzine skeda. Vegla e gjurmimit, sistemi i porosive, një tabelë e përbashkët që dikush e mban me dorë, email-i dhe një ose dy të tjera në varësi të klientit.',
        'Kinetica i sjell në një ekran të vetëm. Jo duke zëvendësuar ndonjë prej tyre, gjë që nuk funksionon kurrë dhe propozohet gjithnjë, por duke lexuar nga secili dhe duke montuar pamjen e kombinuar. Integrimet nuk janë pjesa e vështirë. Pjesa e vështirë është çfarë të tregosh kur dy sisteme nuk pajtohen për të njëjtën dërgesë, dhe zgjodhëm ta nxjerrim konfliktin në pah në vend që të zgjidhnim në heshtje një fitues. Një operator që e di se të dhënat po e kundërshtojnë vetveten mund të veprojë. Ai që i tregohet një numër i gabuar me siguri, jo.',
        'NestJS menaxhon lidhësit, Postgres mban pamjen e pajtuar, dhe funksionon në Docker mbi Azure. Punë konceptuale, ndaj lidhësit lexojnë të dhëna shembull në vend të një flote reale.'
      ]
    }
  ],
  processStages: [
    { title: 'Zbulo', description: 'Kupto biznesin, audiencën, sfidat dhe qëllimet.' },
    { title: 'Përcakto', description: 'Vendos kërkesat, prioritetet, arkitekturën dhe fushëveprimin e projektit.' },
    { title: 'Dizajno', description: 'Krijo sistemin vizual, përvojën e përdoruesit dhe prototipin interaktiv.' },
    { title: 'Ndërto', description: 'Zhvillo, integro, testo dhe optimizo produktin e plotë.' },
    { title: 'Nisje & Rritje', description: 'Publikimi, monitorimi, përmirësimi dhe mbështetja e vazhdueshme.' }
  ],
  advantages: [
    {
      title: 'Mendim i fokusuar te produkti',
      description: 'Nisemi nga rezultati që i duhet biznesit, jo nga një listë ekranesh për të prodhuar.'
    },
    {
      title: 'Dizajn dhe inxhinieri së bashku',
      description: 'Njerëzit që e dizajnojnë dhe ata që e ndërtojnë janë në të njëjtën bisedë.'
    },
    {
      title: 'Komunikim i qartë',
      description: 'Përditësime të thjeshta, progres i dukshëm dhe vendime që mund t’i ndiqni vërtet.'
    },
    {
      title: 'Partneritet teknik afatgjatë',
      description: 'Mbetemi pas nisjes — duke mirëmbajtur, matur dhe përmirësuar atë që dorëzuam.'
    }
  ],
  automationAreas: [
    { title: 'Mbështetje klientësh', description: 'Triazh, drejtim dhe përgjigje të hartuara që i mbajnë njerëzit në kontroll.' },
    { title: 'Menaxhim lidesh', description: 'Kap, pasuro dhe drejto interesin hyrës pa rifutje manuale.' },
    { title: 'Rrjedha të brendshme pune', description: 'Miratime, dorëzime dhe përditësime statusi që ecin vetë.' },
    { title: 'Raportim', description: 'Raportim i planifikuar dhe i besueshëm i nxjerrë nga sistemet që tashmë përdorni.' },
    { title: 'Operacione përmbajtjeje', description: 'Rrjedha të strukturuara për prodhimin, shqyrtimin dhe publikimin e përmbajtjes.' },
    { title: 'Përpunim të dhënash', description: 'Pastrim, transformim dhe lëvizje të dhënash mes veglave sipas një kalendari.' },
    { title: 'Integrime të palëve të treta', description: 'Lidhja e platformave në të cilat ekipi juaj punon çdo ditë.' }
  ],
  engagementModels: [
    {
      slug: 'project',
      name: 'Sipas Projektit',
      summary: 'Një fushëveprim i përcaktuar me afat të fiksuar, i rënë dakord para se të fillojë puna.',
      bestFor: 'Më e mira për një nisje me kufij të qartë.',
      includes: [
        'Zbulim dhe përcaktim i fushëveprimit',
        'Dizajn dhe ndërtim deri te një publikim i rënë dakord',
        'Dokumentim dorëzimi',
        'Periudhë mbështetjeje pas nisjes'
      ],
      cta: { label: 'Kërko një fushëveprim', href: '/contact' }
    },
    {
      slug: 'retainer',
      name: 'Marrëveshje Mujore',
      summary: 'Një bllok i përsëritur kapaciteti për ekipe që publikojnë vazhdimisht.',
      bestFor: 'Më e mira për produkte që vazhdojnë të evoluojnë.',
      includes: [
        'Kapacitet mujor i rezervuar',
        'Plan dhe prioritizim i vazhdueshëm',
        'Dizajn dhe inxhinieri në një ekip',
        'Mirëmbajtje dhe monitorim i vazhdueshëm'
      ],
      cta: { label: 'Diskuto një marrëveshje', href: '/contact' },
      featured: true
    },
    {
      slug: 'embedded',
      name: 'Ekip i Integruar',
      summary: 'Punojmë brenda proceseve, veglave dhe ritmeve tuaja si zgjatim i ekipit tuaj.',
      bestFor: 'Më e mira për të shkallëzuar një ekip ekzistues produkti.',
      includes: [
        'Njerëz të dedikuar, rrjedha juaj e punës',
        'Veglat dhe standardet tuaja të kodit',
        'Shqyrtim arkitekture dhe teknik',
        'Transferim njohurish gjatë gjithë kohës'
      ],
      cta: { label: 'Fol për kapacitetin', href: '/contact' }
    }
  ],
  partners: [
    {
      discipline: 'Strategji & Produkt',
      focus: 'Çfarë ndërtohet dhe pse',
      description:
        'E kthen një qëllim biznesi në një fushëveprim që një ekip mund ta dorëzojë vërtet. Mban prioritetet, kërkesat dhe kompromiset që vendosin nëse një projekt publikohet në kohë apo shmanget.'
    },
    {
      discipline: 'Dizajn & Përvojë',
      focus: 'Si ndihet përdorimi',
      description:
        'Mban ndërfaqen, udhëtimin e përdoruesit dhe sistemin e dizajnit prapa tyre. I bën produktet komplekse të lexueshme, që njerëzit t’i përdorin pa u trajnuar më parë.'
    },
    {
      discipline: 'Inxhinieri & Infrastrukturë',
      focus: 'Si përballon',
      description:
        'Mban arkitekturën, cilësinë e kodit, integrimet dhe gjithçka që duhet të vazhdojë të punojë pas nisjes. Ndërton për vitin e dytë, jo vetëm për publikimin e parë.'
    }
  ],
  technologyGroups: [
    { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    { name: 'Backend', items: ['Laravel', 'Node.js', 'NestJS', 'Python', 'FastAPI'] },
    { name: 'Të Dhëna & Infrastrukturë', items: ['PostgreSQL', 'Redis', 'Docker', 'Railway', 'Vercel', 'Azure'] },
    { name: 'Biznes & AI', items: ['Stripe', 'Supabase', 'OpenAI', 'Platforma automatizimi', 'Analitikë'] },
    {
      name: 'Përmbajtje & Social',
      items: ['Figma', 'Adobe Premiere Pro', 'After Effects', 'Meta Business Suite', 'Vegla planifikimi']
    }
  ],
  capabilities: [
    'React',
    'Next.js',
    'Laravel',
    'Python',
    'FastAPI',
    'Node.js',
    'Integrime AI',
    'Infrastrukturë Cloud',
    'Automatizim',
    'Rrjete Sociale',
    'Montim Videosh'
  ],
  ui: {
    skipToContent: 'Kalo te përmbajtja',
    nav: { cta: 'Fillo një Projekt' },
    languageSwitcher: { label: 'Gjuha' },
    hero: {
      agencyLabel: 'Agjenci Produktesh Dixhitale',
      threeMinds: 'Tre Mendje',
      title: 'Ndërtojmë produkte dixhitale që i çojnë bizneset përpara.',
      paragraph:
        'ParallelMinds është një agjenci produktesh dixhitale. Bashkojmë strategjinë, dizajnin, inxhinierinë dhe automatizimin me AI për t’i kthyer idetë ambicioze në faqe interneti, aplikacione dhe produkte SaaS që e fitojnë vendin e tyre në biznes.',
      servicesLine: 'Faqe · Aplikacione · AI · Automatizim · Social',
      collaborate: 'Le të Bashkëpunojmë'
    },
    capabilityStrip: { title: 'Teknologjitë me të cilat ndërtojmë — jo partneritete' },
    homeAbout: {
      label: 'Një Lloj Tjetër Agjencie',
      who: 'Kush Jemi',
      title: 'Ndërtuar nga tre mendje që besojnë se produkte më të mira lindin nga bashkëpunim më i mirë.',
      figCaption: 'Strategji · Dizajn · Inxhinieri',
      fig: 'Fig. 01',
      paragraph:
        'ParallelMinds ndërthur përvojën teknike, mendimin krijues dhe kuptimin e biznesit për të ndërtuar produkte dixhitale me qëllim. Tre partnerë, tre mënyra për ta parë të njëjtin problem, një rezultat që biznesi mund ta përdorë vërtet.',
      seeMore: 'Shiko më shumë'
    },
    services: {
      label: 'Shërbimet Tona',
      intro: 'Krijojmë identitete marke dhe përvoja dixhitale me saktësi, qartësi dhe përmbajtje.',
      srHeading: 'Shërbimet tona'
    },
    work: {
      label: 'Punë të Zgjedhura',
      clientConcepts: 'Projekte Klientësh & Koncepte',
      title: 'Puna jonë nuk zbehet. Mbetet me ju.',
      paragraph:
        'Projekte klientësh që kemi dorëzuar, krahas punës konceptuale të ndërtuar brenda ekipit — secili i etiketuar për atë që është, që të dini gjithmonë çfarë po shihni.',
      seeMore: 'Shiko më shumë'
    },
    why: {
      label: 'Për Çfarë Qëndrojmë',
      positioning: 'Pozicionim',
      positioningTag: 'Pozicionim',
      title: 'Këndvështrime të Ndryshme. Një Rezultat i Fokusuar.',
      paragraph:
        'ParallelMinds u krijua nga tre partnerë që mendojnë ndryshe për të njëjtin problem — përgjatë strategjisë, dizajnit, teknologjisë dhe zbatimit. Pikërisht ky fërkim është thelbi: ai e mban punën të ndershme dhe rezultatin të fokusuar.'
    },
    process: {
      label: 'Si Punojmë',
      fiveStages: 'Pesë Faza',
      title: 'Pesë Faza, pa Surpriza.',
      description:
        'Çdo angazhim kalon nëpër të njëjtën radhë, kështu që gjithmonë e dini çfarë po ndodh tani dhe çfarë vjen më pas.'
    },
    automation: {
      label: 'AI & Automatizim',
      automation: 'Automatizim',
      titleLead: 'Më pak Përsëritje.',
      titleTrail: 'Më shumë Vrull.',
      description:
        'Ndërtojmë rrjedha inteligjente pune që lidhin veglat tuaja, ulin punën manuale dhe ndihmojnë ekipin tuaj të punojë më me efikasitet.',
      exploreBtn: 'Eksploro AI & Automatizim',
      startBtn: 'Fillo një Projekt'
    },
    technology: {
      label: 'Teknologji',
      stack: 'Stack',
      title: 'Veglat te të Cilat Kthehemi.',
      description:
        'Të zgjedhura për jetëgjatësi dhe mirëmbajtje, jo për risi. Gjithçka këtu përcaktohet në një skedar të vetëm konfigurimi që të mbetet e përditësuar.'
    },
    engagement: {
      label: 'Të Punojmë Bashkë',
      models: 'Modele Bashkëpunimi',
      title: 'Bashkëpunim i Përshtatur me Nevojat Tuaja, Gati kur Jeni Ju.',
      description:
        'Tri mënyra për të punuar me ne. Çmimi kalkulohet për çdo angazhim sapo fushëveprimi të jetë i qartë — preferojmë t’ju japim një shifër reale se sa një të përafërt.',
      mostCommon: 'Më e Zakonshme',
      model: 'Model'
    },
    faq: {
      label: 'Pyetje',
      answers: 'Përgjigje',
      title: 'Gjërat që Klientët Pyesin para se të Angazhohen.',
      description:
        'Përgjigje të drejtpërdrejta, përfshirë ato të pakëndshmet. Nëse këtu mungon diçka, na pyesni drejtpërdrejt dhe do t’ju përgjigjemi po njësoj.'
    },
    contact: {
      contact: 'Kontakt',
      projectInquiry: 'Kërkesë për Projekt',
      title: 'Keni një Ide? Le ta Ndërtojmë Bashkë.',
      description:
        'Na tregoni çfarë doni të krijoni, përmirësoni ose automatizoni. Do t’ju ndihmojmë të gjeni rrugën e duhur përpara.',
      descriptionShort: 'Na tregoni çfarë doni të krijoni, përmirësoni ose automatizoni.',
      emailLabel: 'Email',
      locationLabel: 'Vendndodhja',
      responseLabel: 'Koha e përgjigjes',
      whatYouGet: 'Çfarë merrni kur e dërgoni këtë'
    },
    contactForm: {
      name: 'Emri',
      namePlaceholder: 'Emri juaj',
      email: 'Email',
      emailPlaceholder: 'emri@kompania.com',
      company: 'Kompania',
      companyPlaceholder: 'Emri i kompanisë',
      projectType: 'Lloji i projektit',
      projectTypeSelect: 'Zgjidhni një lloj',
      projectTypeOptions: [
        { value: 'Website', label: 'Faqe interneti' },
        { value: 'Application', label: 'Aplikacion' },
        { value: 'AI & Automation', label: 'AI & Automatizim' },
        { value: 'SaaS', label: 'SaaS' },
        { value: 'Design', label: 'Dizajn' },
        { value: 'Social Media Management', label: 'Menaxhim Rrjetesh Sociale' },
        { value: 'Integrations', label: 'Integrime' }
      ],
      estimatedBudget: 'Buxheti i vlerësuar',
      estimatedBudgetPlaceholder: 'p.sh. 5.000 € – 20.000 €',
      timeline: 'Afati (opsionale)',
      timelinePlaceholder: 'p.sh. 6–8 javë',
      description: 'Përshkrimi i projektit',
      descriptionPlaceholder: 'Na tregoni çfarë doni të krijoni, përmirësoni ose automatizoni.',
      consent: 'Jap pëlqimin të kontaktohem lidhur me këtë kërkesë projekti.',
      submit: 'Dërgo Kërkesën për Projekt',
      submitting: 'Duke dërguar…',
      submitAria: 'Dërgo kërkesën për projekt',
      success:
        'Faleminderit — kërkesa juaj u dërgua. Një prej partnerëve do të përgjigjet brenda dy ditësh pune. Nëse është urgjente, na shkruani drejtpërdrejt te {email}.',
      genericError: 'Ju lutemi kontrolloni fushat e theksuara dhe provoni sërish.',
      networkError: 'Nuk arritëm dot te serveri. Ju lutemi na shkruani drejtpërdrejt te {email}.',
      errors: {
        name: 'Ju lutemi shkruani emrin tuaj.',
        email: 'Ju lutemi shkruani një email të vlefshëm.',
        company: 'Ju lutemi shkruani kompaninë tuaj.',
        projectType: 'Ju lutemi zgjidhni një lloj projekti.',
        estimatedBudget: 'Ju lutemi shtoni një buxhet të vlerësuar.',
        description: 'Ju lutemi përshkruani projektin tuaj.',
        consent: 'Pëlqimi është i domosdoshëm për të dërguar.'
      }
    },
    footer: {
      general: 'Të Përgjithshme',
      services: 'Shërbimet',
      socialMedia: 'Rrjete Sociale',
      getInTouch: 'Lidhuni me ne',
      allRights: 'Të gjitha të drejtat e rezervuara.',
      terms: 'Kushtet & Rregullat',
      privacy: 'Politika e Privatësisë'
    },
    pages: {
      about: {
        eyebrow: 'Rreth nesh',
        meta: 'Tre Mendje. Mundësi të Pafundme.',
        title: 'Ndërtuar nga tre mendje që besojnë se produkte më të mira lindin nga bashkëpunim më i mirë.',
        description:
          'ParallelMinds ndërthur përvojën teknike, mendimin krijues dhe kuptimin e biznesit për të ndërtuar produkte dixhitale me qëllim.',
        metaTitle: 'Rreth Agjencisë Sonë Dixhitale',
        metaDescription:
          'ParallelMinds është një agjenci produktesh dixhitale e themeluar nga tre partnerë që mbulojnë strategjinë, dizajnin dhe inxhinierinë. Me bazë në Ferizaj, Kosovë, duke punuar në distancë në të gjithë Evropën.',
        partnersLabel: 'Partnerët',
        foundersCount: '03 Themelues',
        foundersTitle: 'Tre Partnerë, Tre Mënyra për të Parë të Njëjtin Problem.',
        foundersParagraph:
          'ParallelMinds u themelua nga tre partnerë, secili prej të cilëve zotëron një disiplinë nga fillimi në fund. Asgjë nuk i kalohet një të riu pas prezantimit, dhe asnjë vendim nuk merret pa dikë në dhomë që duhet të jetojë me pasojat e tij.'
      },
      services: {
        eyebrow: 'Shërbimet',
        title: 'Gjithçka që Duhet për të Çuar një Produkt nga Idea deri Live.',
        description:
          'Disiplina që punojnë si një ekip i vetëm — nga dizajni dhe inxhinieria deri te përmbajtja që ju mban të dukshëm pas nisjes. Shumica e angazhimeve kombinojnë disa prej tyre, dhe nuk ju duhet të dini cilat para se të flasim.',
        metaTitle: 'Shërbime Zhvillimi Web, App, AI & SaaS',
        metaDescription:
          'Shërbimet e agjencisë sonë dixhitale: dizajn dhe zhvillim web, aplikacione web dhe mobile, AI dhe automatizim, zhvillim produkti SaaS, dizajn UI/UX dhe integrime sistemesh.',
        disciplines: 'Disiplina'
      },
      work: {
        eyebrow: 'Punët',
        meta: 'Projekte Klientësh & Koncepte',
        title: 'Punë, e Etiketuar me Ndershmëri.',
        description:
          'Projekte klientësh që kemi dizajnuar, ndërtuar dhe dorëzuar, të shfaqura pranë projekteve konceptuale të ndërtuara brenda ekipit. Secili është i etiketuar për atë që është — nuk do të fryjmë një listë klientësh.',
        metaTitle: 'Punët Tona — Projekte Klientësh & Koncepte',
        metaDescription:
          'Faqe klientësh dhe platforma të brendshme që kemi dorëzuar, krahas projekteve konceptuale të ndërtuara brenda ekipit — secili i etiketuar saktësisht për atë që është.'
      },
      contact: {
        eyebrow: 'Kontakti',
        meta: 'E hënë – E premte · 09:00 – 18:00',
        title: 'Keni një Ide? Le ta Ndërtojmë Bashkë.',
        description:
          'Na tregoni çfarë doni të krijoni, përmirësoni ose automatizoni. Do të kthehemi me rrugën që do të ndiqnim, çfarë përfshin dhe sa do të kushtonte.',
        metaTitle: 'Kontaktoni Agjencinë Tonë Dixhitale',
        metaDescription:
          'Na tregoni çfarë doni të ndërtoni, përmirësoni ose automatizoni. Merrni një përgjigje brenda dy ditësh pune dhe një plan me shkrim me fushëveprim dhe kosto para se të faturohet ndonjë gjë.'
      },
      privacy: {
        eyebrow: 'Ligjore',
        meta: 'Privatësi',
        legal: 'Privatësi',
        title: 'Politika e Privatësisë',
        description:
          'Çfarë mbledhim kur na kontaktoni, pse e ruajmë dhe si ta hiqni. Gjuhë e thjeshtë, pa dredhi.',
        metaTitle: 'Politika e Privatësisë',
        metaDescription:
          'Si i mbledh, i përdor dhe i mbron ParallelMinds informacionet e dërguara përmes kësaj faqeje.',
        sections: [
          {
            heading: 'Informacionet që mbledhim',
            body: 'Mbledhim vetëm atë që zgjidhni të na dërgoni. Kur dërgoni formularin e kërkesës për projekt, kjo është emri juaj, adresa e email-it, emri i kompanisë, lloji i projektit, buxheti i vlerësuar, përshkrimi i projektit dhe çdo afat që jepni. Nëse na shkruani drejtpërdrejt, ruajmë përmbajtjen e atij mesazhi. Nuk blejmë të dhëna kontakti dhe nuk mbledhim kategori të veçanta të dhënash personale.'
          },
          {
            heading: 'Si i përdorim',
            body: 'Informacionet tuaja përdoren për një qëllim: t’i përgjigjemi kërkesës suaj, të përcaktojmë fushëveprimin dhe të komunikojmë me ju për një angazhim të mundshëm ose në vazhdim. Baza ligjore është pëlqimi juaj kur dërgoni formularin dhe interesi ynë legjitim për t’iu përgjigjur kërkesave të biznesit. Nuk i shesim të dhënat tuaja dhe nuk i ndajmë me reklamues.'
          },
          {
            heading: 'Ruajtja dhe ndarja',
            body: 'Të dhënat e kërkesës ruhen vetëm aq kohë sa janë të dobishme për bisedën që nisën, dhe për regjistrat tanë të punës së ofruar. Aty ku përdorim ofrues të palëve të treta për hosting dhe dërgim email-i, ata i përpunojnë të dhënat në emrin tonë sipas marrëveshjeve të tyre. Nuk ua transferojmë të dhënat tuaja askujt tjetër pa ju njoftuar më parë.'
          },
          {
            heading: 'Cookies dhe analitika',
            body: 'Kjo faqe nuk përdor cookies reklamimi ose gjurmim ndër-faqesh. Për të kuptuar cilat faqe janë të dobishme, numërojmë vizitat me Vercel Web Analytics, një shërbim i ofruesit tonë të hostingut Vercel. Nuk ruhet asgjë në pajisjen tuaj dhe nuk identifikoheni; regjistrohen vetëm të dhëna të agreguara si faqja e vizituar, faqja nga e cila erdhët, shteti, shfletuesi, sistemi operativ dhe lloji i pajisjes.'
          },
          {
            heading: 'Të drejtat tuaja',
            body: 'Mund të na pyesni në çdo kohë çfarë informacioni mbajmë për ju, të kërkoni një korrigjim ose të kërkoni ta fshijmë. Dërgojeni kërkesën te adresa e email-it më poshtë dhe ne do ta kryejmë dhe do ta konfirmojmë me shkrim. Nëse besoni se i kemi trajtuar të dhënat tuaja në mënyrë të papërshtatshme, keni të drejtë ta ngrini te autoriteti juaj lokal për mbrojtjen e të dhënave.'
          },
          {
            heading: 'Kontakti',
            body: 'Pyetjet për këtë politikë, ose çdo kërkesë lidhur me të dhënat tuaja, mund të dërgohen te {email}. Përgjigjemi brenda dy ditësh pune.'
          }
        ]
      },
      terms: {
        eyebrow: 'Ligjore',
        meta: 'Kushtet',
        legal: 'Kushtet',
        title: 'Kushtet e Shërbimit',
        description:
          'Kushtet që zbatohen për përdorimin e kësaj faqeje dhe parimet që zbatohen sapo të punojmë bashkë.',
        metaTitle: 'Kushtet e Shërbimit',
        metaDescription:
          'Kushtet që zbatohen për përdorimin e faqes ParallelMinds dhe për angazhimet me ne.',
        sections: [
          {
            heading: 'Përdorimi i kësaj faqeje',
            body: 'Jeni të mirëpritur ta lexoni, ndani dhe referoni këtë faqe. Nuk mund të kopjoni dizajnin ose përmbajtjen e saj për t’i paraqitur si tuajat, të përpiqeni të prishni shërbimin ose ta përdorni për të dërguar mesazhe komerciale të pakërkuara përmes formularit tonë të kontaktit.'
          },
          {
            heading: 'Prona intelektuale',
            body: 'Marka, tekstet dhe sistemi vizual i kësaj faqeje i përkasin {companyName}. Puna e prodhuar në kuadër të një angazhimi klienti është ndryshe: me pagesë të plotë, pronësia mbi kodin, dizajnet dhe asetet që prodhojmë për ju kalon te ju, së bashku me llogaritë dhe depot ku ato ndodhen.'
          },
          {
            heading: 'Angazhimet dhe ofertat',
            body: 'Asgjë në këtë faqe nuk është një ofertë detyruese. Përshkrimet e shërbimeve, modeleve të bashkëpunimit dhe afateve janë treguese. Fushëveprimi, produktet e dorëzueshme, çmimi dhe kalendari bien dakord në një propozim dhe kontratë me shkrim për çdo angazhim, dhe vetëm ai dokument i nënshkruar e rregullon punën.'
          },
          {
            heading: 'Konfidencialiteti',
            body: 'Gjithçka që ndani me ne gjatë diskutimit të një projekti trajtohet si konfidenciale, pavarësisht nëse nënshkruhet një marrëveshje apo jo. Nuk do të publikojmë emrin tuaj, detajet e biznesit tuaj ose ndonjë rezultat nga puna jonë e përbashkët pa lejen tuaj të qartë me shkrim.'
          },
          {
            heading: 'Përgjegjësia',
            body: 'E kryejmë punën me aftësi dhe kujdes të arsyeshëm dhe qëndrojmë prapa asaj që ndërtojmë. Në masën e lejuar nga ligji, përgjegjësia jonë që rrjedh nga një angazhim kufizohet te tarifat e paguara për atë angazhim. Nuk jemi përgjegjës për humbje të tërthorta ose pasuese. Asgjë këtu nuk kufizon përgjegjësi që nuk mund të kufizohet ligjërisht.'
          },
          {
            heading: 'Ligji i zbatueshëm dhe kontakti',
            body: 'Këto kushte rregullohen nga ligjet e Kosovës, dhe mosmarrëveshjet i takojnë gjykatave të asaj juridiksioni, përveç nëse një kontratë e nënshkruar angazhimi thotë ndryshe. Pyetjet për këto kushte mund të dërgohen te {email}.'
          }
        ]
      }
    },
    workDetail: {
      overview: 'Përmbledhje',
      conceptNoteLabel: 'Pse nuk ka metrika këtu',
      conceptNote:
        'Ky është një projekt konceptual i ndërtuar brenda ekipit, ndaj nuk ka rezultate klienti për të raportuar — dhe nuk do të shpikim asnjë. Është këtu për të treguar si i qasemi mendimit të produktit, strukturës dhe mjeshtërisë. Rezultatet reale të angazhimeve do të publikohen vetëm pasi një klient të pranojë t’i ndajë.',
      deliveredNoteLabel: 'Rreth shifrave',
      deliveredNote:
        'Kjo është punë klienti e dorëzuar. Publikojmë rezultate performance dhe biznesi vetëm kur klienti pranon t’i ndajë, ndaj ajo që shihni këtu është fushëveprimi dhe ndërtimi — jo statistika të shpikura.',
      industry: 'Industria',
      year: 'Viti',
      services: 'Shërbimet',
      technology: 'Teknologjia',
      visitSite: 'Vizito faqen live',
      screenshots: {
        home: 'Faqja kryesore e {title} në desktop',
        mobile: 'Faqja kryesore e {title} në telefon',
        inner: 'Një faqe e brendshme e {title}'
      },
      startSimilar: 'Fillo një projekt të ngjashëm',
      nextProject: 'Projekti tjetër',
      serviceEyebrow: 'Shërbim'
    },
    serviceDetail: {
      eyebrow: 'Shërbim',
      whatWeDeliver: 'Çfarë ofrojmë',
      howItRuns: 'Si zhvillohet angazhimi',
      scopeNote: 'Shënim mbi fushëveprimin',
      scopeNoteBody:
        'Produktet e dorëzueshme këtu përshkruajnë si punojmë zakonisht. Fushëveprimi i saktë, afati dhe çmimi bien dakord për çdo angazhim.',
      startProject: 'Fillo një projekt',
      otherServices: 'Shërbime të tjera'
    },
    notFound: {
      error: 'Gabim 404',
      title: 'Kjo Faqe Nuk Ekziston.',
      paragraph:
        'Lidhja mund të jetë e vjetruar, ose faqja mund të jetë zhvendosur. Gjithçka tjetër është ende aty ku e latë.',
      backHome: 'Kthehu në ballinë',
      getInTouch: 'Lidhu me ne'
    },
    metadata: {
      homeTitle: 'Agjenci Produktesh Dixhitale për Web, Apps & Automatizim me AI',
      homeDescription:
        'ParallelMinds është një agjenci dixhitale që ndërton faqe interneti, aplikacione web dhe mobile, produkte SaaS dhe automatizim me AI. Strategji, dizajn dhe inxhinieri në një ekip — me një plan me shkrim dhe fushëveprim të fiksuar para se të angazhoheni.'
    }
  }
}

export default sq
