import type { SiteContent } from './types'

/**
 * German content. Machine-translated as an initial pass — recommended to have a
 * native speaker proofread before launch. Slugs, hrefs, tech-stack names and
 * capability names are kept identical to English so URLs and generated params
 * match across locales.
 */
const de: SiteContent = {
  company: {
    tagline: 'Drei Köpfe. Unendliche Möglichkeiten.',
    supportingMessage:
      'Wir gestalten, entwickeln und automatisieren digitale Produkte, die Unternehmen voranbringen.',
    seoDescription:
      'ParallelMinds ist eine Digitalagentur, die schnelle Websites, Web- und Mobil-Anwendungen, KI-Automatisierung und SaaS-Produkte entwickelt sowie Social-Media-Inhalte und Videoproduktion betreut. Strategie, Design, Entwicklung und Content in einem Team.',
    hours: 'Montag – Freitag · 09:00 – 18:00',
    responseTime: 'Antwort innerhalb von 2 Werktagen',
    location: 'Ferizaj 70000 Kosovo XK',
    serviceAreas: ['Kosovo', 'Europäische Union', 'Weltweit remote']
  },
  nav: [
    { label: 'Start', href: '/' },
    { label: 'Leistungen', href: '/services' },
    { label: 'Arbeiten', href: '/work' },
    { label: 'Prozess', href: '/#process' },
    { label: 'Über uns', href: '/about' },
    { label: 'Kontakt', href: '/contact' }
  ],
  services: [
    {
      slug: 'web-design-development',
      title: 'Webdesign & Entwicklung',
      description:
        'Schnelle, moderne und conversion-starke Websites rund um Ihr Unternehmen — gebaut, um zu ranken, schnell zu laden und Besucher in Anfragen zu verwandeln.',
      bullets: ['Designsysteme', 'Core-Web-Vitals-Performance', 'SEO-fertige Builds']
    },
    {
      slug: 'web-mobile-applications',
      title: 'Web- & Mobil-Anwendungen',
      description:
        'Skalierbare Web- und Mobil-Anwendungen, entwickelt für echte Nutzer und langfristiges Wachstum — nicht nur für eine Launch-Demo.',
      bullets: ['Nutzerzentrierte UX', 'Skalierbare Architektur', 'Zuverlässige Releases']
    },
    {
      slug: 'ai-automation',
      title: 'KI & Automatisierung',
      description:
        'Intelligente Systeme und KI-Workflows, die wiederkehrende Arbeit reduzieren, Ihre vorhandenen Tools verbinden und Ihrem Team Stunden zurückgeben.',
      bullets: ['KI-Agenten-Workflows', 'Tool-Integrationen', 'Operatives Reporting']
    },
    {
      slug: 'saas-product-development',
      title: 'SaaS-Produktentwicklung',
      description:
        'Komplette SaaS-Produktentwicklung — vom ersten Konzept und der Architektur bis zu einem produktiven System, das Sie verkaufen können.',
      bullets: ['Von der Roadmap zum Release', 'Produkt-Instrumentierung', 'Sicherheitsbewusste Umsetzung']
    },
    {
      slug: 'ui-ux-product-design',
      title: 'UI/UX & Produktdesign',
      description:
        'Klare, intuitive Interfaces, die komplexe Produkte einfach bedienbar machen — und die Ihr Team leicht weiterentwickeln kann.',
      bullets: ['UX-Strategie', 'Interaktive Prototypen', 'Konsistenz von Design bis Umsetzung']
    },
    {
      slug: 'integrations-infrastructure',
      title: 'Integrationen & Infrastruktur',
      description:
        'Zuverlässige APIs, Zahlungen, Cloud-Dienste, Analytics und Integrationen in Geschäftssysteme, die echtem Traffic standhalten.',
      bullets: ['API-Integrationen', 'Cloud-Infrastruktur', 'Observability und Monitoring']
    },
    {
      slug: 'social-media-management',
      title: 'Social-Media-Management',
      description:
        'Content, der Ihre Marke sichtbar hält — Beiträge, Reels und Videoschnitte, geplant, produziert und veröffentlicht nach einem Zeitplan, auf den Sie sich verlassen können.',
      bullets: ['Content-Kalender', 'Post- & Reel-Design', 'Videoschnitt', 'Planung und Veröffentlichung']
    }
  ],
  commitments: [
    {
      title: 'Eine Antwort innerhalb von zwei Werktagen',
      description:
        'Jede Anfrage wird von einem der Partner gelesen, nicht von einer Vertriebs-Warteschlange. Sie hören so oder so von uns.'
    },
    {
      title: 'Ein schriftlicher Plan vor jeder Rechnung',
      description:
        'Umfang, Vorgehen, Zeitplan und Kosten zuerst schriftlich. Sie entscheiden mit den Zahlen vor Augen.'
    },
    {
      title: 'Ihnen gehört alles, was wir erstellen',
      description:
        'Code, Designs und Konten gehören Ihnen. Kein Lock-in, keine Lizenz, für die Sie uns dauerhaft bezahlen müssen.'
    },
    {
      title: 'Durchgehend eine Ansprechperson',
      description:
        'Sie sprechen direkt mit den Menschen, die die Arbeit machen — kein Account-Manager, der Nachrichten weiterreicht.'
    }
  ],
  faqs: [
    {
      question: 'Was macht ParallelMinds eigentlich?',
      answer:
        'Wir sind eine Agentur für digitale Produkte. Wir gestalten und entwickeln Websites, Web- und Mobil-Anwendungen sowie SaaS-Produkte und automatisieren die manuelle Arbeit darum herum mit KI und Systemintegrationen. Strategie, Design und Entwicklung sitzen in einem Team, sodass bei der Übergabe nichts verloren geht.'
    },
    {
      question: 'Sie sind eine neue Agentur — warum sollten wir Ihnen das anvertrauen?',
      answer:
        'Weil wir von Anfang an ehrlich sind. Wir erfinden keine Kundenlogos oder Ergebnisse — jeder Eintrag in unserem Arbeiten-Bereich ist als das gekennzeichnet, was er ist: entweder umgesetzte Kundenarbeit oder ein internes Konzeptprojekt. Dazu erhalten Sie einen schriftlichen Plan, bevor Sie sich festlegen, volles Eigentum an allem, was wir erstellen, und direkten Zugang zu den Partnern, die die Arbeit machen. Beurteilen Sie uns anhand des Plans, den wir Ihnen schicken.'
    },
    {
      question: 'Was kostet ein Projekt?',
      answer:
        'Das hängt vom Umfang ab, und wir tun nicht so, als wäre es anders. Nach einem kurzen Gespräch senden wir Ihnen einen schriftlichen Vorschlag mit festem Umfang und klarem Preis, damit Sie nie raten müssen. Kleinere Marketing-Websites und größere Individualplattformen liegen sehr weit auseinander — deshalb kalkulieren wir pro Projekt statt eine feste Preisliste zu veröffentlichen.'
    },
    {
      question: 'Wie lange dauert ein Projekt?',
      answer:
        'Eine fokussierte Marketing-Website misst sich meist in Wochen, eine individuelle Anwendung oder SaaS-Plattform in Monaten. Wir geben Ihnen im Angebot einen Zeitplan Phase für Phase, und Sie sehen durchgehend Fortschritt, statt am Ende auf eine große Enthüllung zu warten.'
    },
    {
      question: 'Wem gehören der Code und die Designs?',
      answer:
        'Ihnen. Repositories, Design-Dateien, Domains und Cloud-Konten werden in Ihrem Namen und mit Dokumentation übergeben. Sollten Sie je zu einem anderen Team wechseln wollen, hält Sie an unserem Setup nichts auf.'
    },
    {
      question: 'Was passiert nach dem Launch?',
      answer:
        'Wir bleiben erreichbar. Jedes Projekt endet mit einem Support-Zeitraum, und die meisten Kunden setzen mit einem monatlichen Retainer für Wartung, Monitoring und laufende Verbesserungen fort. Der Launch ist der Punkt, an dem die nützlichen Daten eintreffen — also der denkbar schlechteste Moment, um zu verschwinden.'
    },
    {
      question: 'Können Sie auch unsere Social Media betreuen und die Website bauen?',
      answer:
        'Ja, und beides funktioniert zusammen besser. Wir planen Content-Kalender, gestalten Beiträge und Reels, schneiden Videos und veröffentlichen nach Zeitplan, damit Ihre Kanäle aktiv bleiben, ohne dass jemand in Ihrem Team jeden Morgen daran denken muss. Da wir auch die Website bauen, bleiben Botschaft, Bildsprache und Landingpages konsistent, statt in verschiedene Richtungen zu ziehen.'
    },
    {
      question: 'Arbeiten Sie mit Kunden außerhalb des Kosovo?',
      answer:
        'Ja. Wir sitzen in Ferizaj im Kosovo und arbeiten remote mit Kunden in der gesamten Europäischen Union und darüber hinaus. Alles läuft über geteilte Dokumente, geplante Calls und sichtbaren Fortschritt, sodass Distanz keine Rolle dabei spielt, wie die Arbeit entsteht.'
    },
    {
      question: 'Wie fangen wir an?',
      answer:
        'Senden Sie uns das Projektanfrage-Formular oder eine E-Mail mit dem, was Sie bauen, verbessern oder automatisieren möchten. Wir antworten innerhalb von zwei Werktagen mit unserer Sicht auf das Problem, dem Weg, den wir gehen würden, und dem, was dazugehört. Dieses Gespräch ist kostenlos.'
    }
  ],
  workProjects: [
    {
      slug: 'ludent-clinic',
      title: 'LUDent Clinic',
      industry: 'Gesundheit · Zahnmedizin',
      description:
        'Eine Website für eine Zahn- und Ästhetikklinik, bei der jede Behandlung ihre eigene Seite hat, die Ergebnis-Galerie auch auf dem Handy schnell lädt und die Klinik alles selbst bearbeitet.',
      services: ['Webdesign', 'Webentwicklung', 'CMS-Einrichtung', 'SEO-Grundlagen'],
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Sanity CMS', 'Vercel'],
      label: 'Kundenprojekt',
      concept: false,
      year: '2026',
      url: 'https://ludentclinic.com',
      overview: [
        'LUDent ist eine Zahn- und Ästhetikklinik im Kosovo. Implantate, Kieferorthopädie, Veneers, Bleaching, dazu der Bereich Gesichtsästhetik. Man betritt sie und es fühlt sich eher nach Spa als nach Zahnarztpraxis an. Genau das hat ihre alte Website nie zeigen können.',
        'Also haben wir sie neu gebaut. Jede Behandlung bekam eine eigene Seite statt einer langen Liste. Die Ärztinnen und Ärzte bekamen echte Profile. Vorher-Nachher-Fälle wanderten in eine Galerie, die auch auf dem Handy sauber lädt — was hier mehr zählt, als es klingt, denn fast alle finden eine Klinik auf dem Handy. Terminanfragen landen direkt bei der Klinik.',
        'Alles, was das Team häufig ändert, liegt in Sanity. Behandlungen, Ärzte, neue Galerie-Fälle: das pflegen sie selbst, ohne Entwickler dazwischen. Die Website läuft auf Next.js und Vercel, und es ist Platz, jederzeit eine zweite Sprache hinzuzufügen.'
      ]
    },
    {
      slug: 'lirimi-maintenance-dashboard',
      title: 'Lirimi Maintenance Dashboard',
      industry: 'Immobilienverwaltung',
      description:
        'Ein Dashboard für ein Hausverwaltungsunternehmen: Kunden, Wohnungen, Verträge und wer was ändern darf. Es hat einen Stapel Tabellen ersetzt.',
      services: ['Produktdesign', 'Webanwendung', 'API-Entwicklung', 'Rollenbasierter Zugriff'],
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL'],
      label: 'Kundenprojekt',
      concept: false,
      year: '2026',
      overview: [
        'Lirimi kümmert sich um Wohnungen und die dazugehörigen Gemeinschaftsflächen. Vorher lag all das in Tabellen und Chat-Nachrichten. Kunden in einer Datei, Einheiten in einer anderen und etliche Vertragstermine in irgendjemandes Kopf.',
        'Was sie wollten, war ein Ort, von dem aus das Büro tatsächlich arbeiten kann. Wir haben die Verwaltungsseite gebaut: Kunden, Wohnungen, Verträge und die Benutzerkonten darüber. Rollen bestimmen, wer was sieht, sodass eine Administratorin und ein Mitarbeiter nicht denselben Bildschirm bekommen. Die gesamte Oberfläche ist auf Albanisch, denn das sprechen die Menschen, die sie nutzen, den ganzen Tag.',
        'Dahinter steckt ein FastAPI-Backend auf Postgres, mit JWT-Authentifizierung und einer typisierten Schicht dazwischen, damit das Frontend nicht auseinanderdriften kann. Nichts Exotisches. Es wurde gebaut, um erweitert zu werden — denn das wird es.'
      ]
    },
    {
      slug: 'klinika-ime',
      title: 'Klinika IME',
      industry: 'Gesundheit · Gefäßchirurgie & Pädiatrie',
      description:
        'Eine Website für eine Klinik in Prishtina mit zwei Fachbereichen, Gefäßchirurgie und Kinderheilkunde. Jede Behandlung hat ihre eigene Seite, und die Klinik ist auf dem Handy nur einen Fingertipp entfernt.',
      services: ['Webdesign', 'Webentwicklung', 'Informationsarchitektur', 'Inhaltsstruktur'],
      stack: ['Next.js', 'React', 'TypeScript', 'Vercel'],
      label: 'Kundenprojekt',
      concept: false,
      year: '2026',
      url: 'https://www.klinikaime-ks.com',
      overview: [
        'Klinika IME ist eine Privatklinik in Prishtina, die zwei sehr unterschiedliche Dinge macht: Gefäßchirurgie für Venen und Arterien und Kinderheilkunde. Dieselbe Website muss also für jemanden funktionieren, der sich Sorgen um die Venen in seinen Beinen macht, und für Eltern mit einem kranken Kind — und keiner von beiden soll sich durch die Seiten des anderen wühlen müssen.',
        'Deshalb folgt die Struktur dieser Trennung. Die Gefäßchirurgie teilt sich in Venen und Arterien, und jede der fünfzehn Behandlungen, von der Laser- und Radiofrequenzablation über das Stenting der Halsschlagader bis zu den Impfungen für Kinder, hat eine eigene Seite, die erklärt, worum es geht und wann sie empfohlen wird. Die Seiten der Fachbereiche beantworten, was Menschen vor dem ersten Besuch wissen wollen: wann man zum Facharzt sollte, wie die Untersuchung abläuft und was beim Beratungsgespräch passiert.',
        'Die gesamte Website ist auf Albanisch, der Sprache, in der ihre Patientinnen und Patienten suchen. Auf dem Handy sind ein Anruf, eine E-Mail oder die Wegbeschreibung jeweils nur einen Fingertipp entfernt. Technisch ist es ein schlanker Next.js-Build auf Vercel ohne CMS, das gepflegt werden müsste: Behandlungen, Team und Öffnungszeiten liegen in typisierten Datendateien, sodass eine neue Behandlung eine kleine, leicht prüfbare Änderung ist.'
      ]
    },
    {
      slug: 'krt-gutachten',
      title: 'KRT Gutachten',
      industry: 'Automobil · Kfz-Gutachten',
      description:
        'Ein Neubau für einen unabhängigen Kfz-Gutachter in Ulm und Hamm. Autofahrer buchen in wenigen Schritten eine Besichtigung vor Ort, und KRT ruft zur Bestätigung zurück.',
      services: ['Webdesign', 'Webentwicklung', 'Buchungsstrecke', 'Lokales SEO'],
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WhatsApp Cloud API', 'Google Places API', 'Vercel'],
      label: 'Kundenprojekt',
      concept: false,
      year: '2026',
      url: 'https://www.krt-gutachten.de',
      overview: [
        'KRT ist ein unabhängiger Kfz-Gutachter mit Standorten in Ulm und Hamm. Nach einem Unfall kommt KRT zum Fahrzeug, ob es zu Hause steht, am Arbeitsplatz oder schon in der Werkstatt, und erstellt das Gutachten, das für die Schadensregulierung gebraucht wird. Wir haben die alte WordPress-Seite durch eine ersetzt, die für eine einzige Aufgabe gebaut ist: Wer gerade einen Unfall hatte, soll ohne Umwege zu einem gebuchten Besichtigungstermin kommen.',
        'Die Buchung beginnt mit einer Frage: Haben Sie den Unfall verursacht? Wenn ja, entscheidet die eigene Versicherung über die Begutachtung — die Website erklärt das und hört dort auf, statt eine Anfrage aufzunehmen, die KRT nicht annehmen kann. Alle anderen wählen einen Tag und ein Zeitfenster und geben an, wo das Fahrzeug steht. Die Anfrage geht direkt an KRT, mit einer Benachrichtigung per WhatsApp auf das Handy des Inhabers, und KRT ruft zur Bestätigung zurück.',
        'Die meisten suchen einen Gutachter in ihrem eigenen Ort. Deshalb gibt es eine Seite für jede der sieben Leistungen, je eine Landingpage für Ulm und Hamm und Seiten für die Orte in der Umgebung, jede mit eigenem Text statt einer Kopie mit ausgetauschtem Ortsnamen. Google-Bewertungen kommen aus dem eigenen Profil, ein Consent-Banner lässt Analytics und Karten ausgeschaltet, bis Besucher zustimmen, und strukturierte Daten geben Suchmaschinen, auch der KI-Suche, die Fakten zum Zitieren.'
      ]
    },
    {
      slug: 'concept-project-aurora',
      title: 'Aurora Platform',
      industry: 'Business-SaaS',
      description:
        'Ein Operations-Dashboard, gebaut, um eine Frage schnell zu beantworten: Was braucht heute Aufmerksamkeit. Alles andere ist einen Klick entfernt statt auf dem ersten Bildschirm.',
      services: ['UI/UX-Design', 'Webanwendung', 'Automatisierungs-Workflows'],
      stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis'],
      label: 'Konzeptprojekt',
      concept: true,
      overview: [
        'Die meisten Operations-Dashboards haben denselben Fehler. Sie zeigen alles, gleich gewichtet, ständig. Also überfliegt die Person, die es um 9 Uhr öffnet, zwanzig Kacheln auf der Suche nach den zwei, die sich über Nacht tatsächlich geändert haben.',
        'Aurora ist unser Versuch des Gegenteils. Der erste Bildschirm trägt, was heute eine Entscheidung braucht, und nichts sonst. Der Rest existiert weiterhin, eine Ebene tiefer, wo er nicht um Aufmerksamkeit kämpft. Herauszufinden, was heruntergestuft wird, ist der Großteil der Designarbeit hier — und meist der Teil, der übersprungen wird.',
        'Next.js und TypeScript vorn, FastAPI dahinter, Postgres für den Datenbestand, Redis für die Zählungen, die sonst bei jedem Seitenaufruf neu berechnet würden. Wir haben es intern gebaut, um die Idee zu testen — es gibt also keinen Kunden und keine echten Daten darin.'
      ]
    },
    {
      slug: 'concept-project-violet-ops',
      title: 'VioletOps',
      industry: 'KI-Automatisierung',
      description:
        'Eine interne Queue, in der die KI die eingehende Arbeit sortiert und eine Antwort entwirft und dann wartet, bis ein Mensch sie freigibt. Das Team prüft, statt zu triagieren.',
      services: ['KI-Integration', 'Automatisierung', 'Systemdesign'],
      stack: ['React', 'Node.js', 'Python', 'FastAPI', 'OpenAI'],
      label: 'Konzeptprojekt',
      concept: true,
      overview: [
        'Support- und Operations-Teams verlieren einen überraschend großen Teil des Tages ans Sortieren. Anfrage lesen, entscheiden, wessen Problem es ist, mehr oder weniger dieselbe Antwort schreiben, die man letzte Woche schon dreimal geschrieben hat.',
        'VioletOps übernimmt diesen ersten Durchgang. Es liest, was hereinkommt, leitet es weiter, entwirft eine Antwort — und hält dann an. Ein Mensch gibt frei, bearbeitet oder verwirft, und nichts erreicht einen Kunden ohne diesen Schritt. Diese Pause ist Absicht. Eine KI-Queue, die von selbst versendet, scheitert weit teurer, als sie spart, und eine schlechte automatische Antwort kostet mehr Vertrauen, als eine Woche gesparte Zeit wert ist.',
        'React und Node vorn, Python und FastAPI dahinter, die Modellaufrufe hinter ihrer eigenen Grenze, sodass sich ein Anbieter austauschen lässt, ohne den Workflow aufzutrennen. Das ist ein interner Build, kein Kundensystem.'
      ]
    },
    {
      slug: 'concept-project-nova-commerce',
      title: 'Nova Commerce',
      industry: 'E-Commerce',
      description:
        'Ein Storefront, bei dem die Produktseite lädt, bevor der Besucher aufgibt, und das Marketing-Team eine Kampagne ändern kann, ohne Entwicklerzeit zu buchen.',
      services: ['Webdesign', 'Performance-Optimierung', 'CMS-Strategie'],
      stack: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe', 'Vercel'],
      label: 'Konzeptprojekt',
      concept: true,
      overview: [
        'Viele Storefronts verlieren den Besucher, bevor die Produktseite fertig gezeichnet ist. Schwere Bilder, ein Stapel Drittanbieter-Skripte, die vor dem Inhalt laden — und die Person ist schon weg.',
        'Nova behandelt Geschwindigkeit als Design-Vorgabe statt als etwas, das am Ende gemessen und dann entschuldigt wird. Produktseiten werden statisch gerendert, Bilder für das anfragende Gerät dimensioniert, und Analytics lädt erst, wenn die Seite nutzbar ist. Die andere Hälfte ist die Content-Seite. Kampagnen, Texte und Landingpages gehören dem Marketing-Team — denn ein Storefront, der für eine Preisänderung einen Entwickler braucht, ist ein Storefront, der still aufhört, aktualisiert zu werden.',
        'Next.js auf Vercel, Stripe für den Checkout und eine CMS-Schicht über allem, das sich öfter als einmal im Quartal ändert. Intern als Konzept gebaut — es liefen also nie echte Bestellungen darüber.'
      ]
    },
    {
      slug: 'concept-project-kinetica',
      title: 'Kinetica Systems',
      industry: 'Logistik',
      description:
        'Die sechs Tools, die ein Dispositions-Team jeden Morgen öffnet, auf einen Bildschirm gebracht. Dieselben Daten, ein Ort zum Hinschauen, und niemand baut das Bild von Hand neu.',
      services: ['Produktdesign', 'Integrationen', 'Reporting'],
      stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Docker', 'Azure'],
      label: 'Konzeptprojekt',
      concept: true,
      overview: [
        'Ein Dispositions-Team beginnt den Morgen in einem halben Dutzend Tabs. Das Tracking-Tool, das Auftragssystem, eine geteilte Tabelle, die jemand von Hand pflegt, E-Mail und je nach Kunde noch ein, zwei mehr.',
        'Kinetica zieht sie auf einen Bildschirm. Nicht, indem es eines davon ersetzt — was nie funktioniert und immer vorgeschlagen wird —, sondern indem es aus jedem liest und die kombinierte Ansicht zusammensetzt. Die Integrationen sind nicht der schwierige Teil. Der schwierige Teil ist, was zu zeigen ist, wenn zwei Systeme sich über dieselbe Sendung uneinig sind, und wir haben uns entschieden, den Konflikt sichtbar zu machen, statt still einen Gewinner zu wählen. Ein Disponent, der weiß, dass die Daten sich widersprechen, kann handeln. Wer eine selbstbewusst falsche Zahl gezeigt bekommt, nicht.',
        'NestJS betreibt die Konnektoren, Postgres hält die abgeglichene Ansicht, und es läuft in Docker auf Azure. Konzeptarbeit — die Konnektoren lesen Beispieldaten statt einer echten Flotte.'
      ]
    }
  ],
  processStages: [
    { title: 'Entdecken', description: 'Das Unternehmen, die Zielgruppe, die Herausforderungen und Ziele verstehen.' },
    { title: 'Definieren', description: 'Anforderungen, Prioritäten, Architektur und Projektumfang festlegen.' },
    { title: 'Gestalten', description: 'Das visuelle System, die User Experience und den interaktiven Prototyp erstellen.' },
    { title: 'Entwickeln', description: 'Das komplette Produkt entwickeln, integrieren, testen und optimieren.' },
    { title: 'Launch & Wachstum', description: 'Ausrollen, überwachen, verbessern und laufend unterstützen.' }
  ],
  advantages: [
    {
      title: 'Produktorientiertes Denken',
      description:
        'Wir gehen vom Ergebnis aus, das das Unternehmen braucht, nicht von einer Liste zu erstellender Screens.'
    },
    {
      title: 'Design und Entwicklung gemeinsam',
      description: 'Die Menschen, die es gestalten, und die, die es bauen, sitzen im selben Gespräch.'
    },
    {
      title: 'Klare Kommunikation',
      description: 'Verständliche Updates, sichtbarer Fortschritt und Entscheidungen, die Sie nachvollziehen können.'
    },
    {
      title: 'Langfristige technische Partnerschaft',
      description: 'Wir bleiben nach dem Launch — pflegen, messen und verbessern, was wir ausgeliefert haben.'
    }
  ],
  automationAreas: [
    { title: 'Kundensupport', description: 'Triage, Weiterleitung und vorbereitete Antworten, bei denen Menschen die Kontrolle behalten.' },
    { title: 'Lead-Management', description: 'Interessenten erfassen, anreichern und weiterleiten — ohne manuelles Neu-Erfassen.' },
    { title: 'Interne Workflows', description: 'Freigaben, Übergaben und Status-Updates, die von selbst laufen.' },
    { title: 'Reporting', description: 'Geplantes, verlässliches Reporting aus den Systemen, die Sie bereits nutzen.' },
    { title: 'Content-Operations', description: 'Strukturierte Pipelines zum Produzieren, Prüfen und Veröffentlichen von Content.' },
    { title: 'Datenverarbeitung', description: 'Daten nach Zeitplan bereinigen, transformieren und zwischen Tools bewegen.' },
    { title: 'Drittanbieter-Integrationen', description: 'Die Plattformen verbinden, in denen Ihr Team täglich arbeitet.' }
  ],
  engagementModels: [
    {
      slug: 'project',
      name: 'Projektbasiert',
      summary: 'Ein definierter Umfang mit festem Zeitplan, vereinbart bevor die Arbeit beginnt.',
      bestFor: 'Am besten für einen Launch mit klaren Grenzen.',
      includes: [
        'Discovery und Umfangsdefinition',
        'Design und Umsetzung bis zu einem vereinbarten Release',
        'Übergabe-Dokumentation',
        'Support-Zeitraum nach dem Launch'
      ],
      cta: { label: 'Umfang anfragen', href: '/contact' }
    },
    {
      slug: 'retainer',
      name: 'Monatlicher Retainer',
      summary: 'Ein wiederkehrender Kapazitätsblock für Teams, die kontinuierlich ausliefern.',
      bestFor: 'Am besten für Produkte, die sich ständig weiterentwickeln.',
      includes: [
        'Reservierte monatliche Kapazität',
        'Fortlaufende Roadmap und Priorisierung',
        'Design und Entwicklung in einem Team',
        'Laufende Wartung und Monitoring'
      ],
      cta: { label: 'Retainer besprechen', href: '/contact' },
      featured: true
    },
    {
      slug: 'embedded',
      name: 'Eingebettetes Team',
      summary: 'Wir arbeiten in Ihren Prozessen, Tools und Ritualen als Erweiterung Ihres Teams.',
      bestFor: 'Am besten, um ein bestehendes Produktteam zu skalieren.',
      includes: [
        'Dedizierte Menschen, Ihr Workflow',
        'Ihre Tools und Code-Standards',
        'Architektur- und Technik-Review',
        'Durchgehender Wissenstransfer'
      ],
      cta: { label: 'Über Kapazität sprechen', href: '/contact' }
    }
  ],
  partners: [
    {
      discipline: 'Strategie & Produkt',
      focus: 'Was gebaut wird und warum',
      description:
        'Verwandelt ein Geschäftsziel in einen Umfang, den ein Team tatsächlich liefern kann. Verantwortet Prioritäten, Anforderungen und die Abwägungen, die entscheiden, ob ein Projekt pünktlich ausgeliefert wird oder abdriftet.'
    },
    {
      discipline: 'Design & Experience',
      focus: 'Wie sich die Nutzung anfühlt',
      description:
        'Verantwortet das Interface, die User Journey und das Designsystem dahinter. Macht komplexe Produkte lesbar, sodass Menschen sie ohne vorherige Schulung nutzen können.'
    },
    {
      discipline: 'Engineering & Infrastruktur',
      focus: 'Wie es standhält',
      description:
        'Verantwortet Architektur, Codequalität, Integrationen und alles, das nach dem Launch weiterlaufen muss. Baut für das zweite Jahr, nicht nur für das erste Release.'
    }
  ],
  technologyGroups: [
    { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    { name: 'Backend', items: ['Laravel', 'Node.js', 'NestJS', 'Python', 'FastAPI'] },
    { name: 'Daten & Infrastruktur', items: ['PostgreSQL', 'Redis', 'Docker', 'Railway', 'Vercel', 'Azure'] },
    { name: 'Business & KI', items: ['Stripe', 'Supabase', 'OpenAI', 'Automatisierungsplattformen', 'Analytics'] },
    {
      name: 'Content & Social',
      items: ['Figma', 'Adobe Premiere Pro', 'After Effects', 'Meta Business Suite', 'Planungstools']
    }
  ],
  capabilities: [
    'React',
    'Next.js',
    'Laravel',
    'Python',
    'FastAPI',
    'Node.js',
    'KI-Integrationen',
    'Cloud-Infrastruktur',
    'Automatisierung',
    'Social Media',
    'Videoschnitt'
  ],
  ui: {
    skipToContent: 'Zum Inhalt springen',
    nav: { cta: 'Projekt starten' },
    languageSwitcher: { label: 'Sprache' },
    hero: {
      agencyLabel: 'Agentur für digitale Produkte',
      threeMinds: 'Drei Köpfe',
      title: 'Wir bauen digitale Produkte, die Unternehmen voranbringen.',
      paragraph:
        'ParallelMinds ist eine Agentur für digitale Produkte. Wir bringen Strategie, Design, Entwicklung und KI-Automatisierung zusammen, um ambitionierte Ideen in Websites, Anwendungen und SaaS-Produkte zu verwandeln, die sich ihren Platz im Unternehmen verdienen.',
      servicesLine: 'Websites · Anwendungen · KI · Automatisierung · Social',
      collaborate: 'Lassen Sie uns zusammenarbeiten'
    },
    capabilityStrip: { title: 'Technologien, mit denen wir bauen — keine Partnerschaften' },
    homeAbout: {
      label: 'Eine andere Art von Agentur',
      who: 'Wer wir sind',
      title: 'Gebaut von drei Köpfen, die glauben: bessere Produkte entstehen aus besserer Zusammenarbeit.',
      figCaption: 'Strategie · Design · Entwicklung',
      fig: 'Abb. 01',
      paragraph:
        'ParallelMinds verbindet technische Erfahrung, kreatives Denken und Geschäftsverständnis, um digitale Produkte mit Sinn zu bauen. Drei Partner, drei Sichtweisen auf dasselbe Problem, ein Ergebnis, das das Unternehmen wirklich nutzen kann.',
      seeMore: 'Mehr ansehen'
    },
    services: {
      label: 'Unsere Leistungen',
      intro: 'Wir gestalten Markenidentitäten und digitale Erlebnisse mit Präzision, Klarheit und Zurückhaltung.',
      srHeading: 'Unsere Leistungen'
    },
    work: {
      label: 'Ausgewählte Arbeiten',
      clientConcepts: 'Kundenprojekte & Konzepte',
      title: 'Unsere Arbeit verblasst nicht. Sie bleibt bei Ihnen.',
      paragraph:
        'Kundenprojekte, die wir ausgeliefert haben, neben intern gebauter Konzeptarbeit — jedes gekennzeichnet für das, was es ist, damit Sie immer wissen, was Sie sehen.',
      seeMore: 'Mehr ansehen'
    },
    why: {
      label: 'Wofür wir stehen',
      positioning: 'Positionierung',
      positioningTag: 'Positionierung',
      title: 'Unterschiedliche Perspektiven. Ein fokussiertes Ergebnis.',
      paragraph:
        'ParallelMinds wurde von drei Partnern gegründet, die über dasselbe Problem unterschiedlich denken — über Strategie, Design, Technologie und Umsetzung hinweg. Genau diese Reibung ist der Punkt: Sie hält die Arbeit ehrlich und das Ergebnis fokussiert.'
    },
    process: {
      label: 'Wie wir arbeiten',
      fiveStages: 'Fünf Phasen',
      title: 'Fünf Phasen, keine Überraschungen.',
      description:
        'Jedes Projekt durchläuft dieselbe Abfolge, sodass Sie immer wissen, was gerade geschieht und was als Nächstes kommt.'
    },
    automation: {
      label: 'KI & Automatisierung',
      automation: 'Automatisierung',
      titleLead: 'Weniger Wiederholung.',
      titleTrail: 'Mehr Dynamik.',
      description:
        'Wir bauen intelligente Workflows, die Ihre Tools verbinden, manuelle Arbeit reduzieren und Ihrem Team helfen, effizienter zu arbeiten.',
      exploreBtn: 'KI & Automatisierung entdecken',
      startBtn: 'Projekt starten'
    },
    technology: {
      label: 'Technologie',
      stack: 'Stack',
      title: 'Die Werkzeuge, zu denen wir greifen.',
      description:
        'Gewählt für Langlebigkeit und Wartbarkeit, nicht für Neuheit. Alles hier ist in einer einzigen Konfigurationsdatei definiert, damit es aktuell bleibt.'
    },
    engagement: {
      label: 'Zusammenarbeit',
      models: 'Zusammenarbeitsmodelle',
      title: 'Zusammenarbeit nach Ihrem Bedarf, bereit wenn Sie es sind.',
      description:
        'Drei Wege, mit uns zu arbeiten. Preise werden pro Projekt kalkuliert, sobald der Umfang klar ist — wir nennen Ihnen lieber eine echte Zahl als eine Platzhalterzahl.',
      mostCommon: 'Am häufigsten',
      model: 'Modell'
    },
    faq: {
      label: 'Fragen',
      answers: 'Antworten',
      title: 'Die Fragen, die Kunden stellen, bevor sie sich festlegen.',
      description:
        'Klare Antworten, auch die unbequemen. Sollte hier etwas fehlen, fragen Sie uns direkt — wir antworten genauso.'
    },
    contact: {
      contact: 'Kontakt',
      projectInquiry: 'Projektanfrage',
      title: 'Eine Idee? Lassen Sie sie uns gemeinsam bauen.',
      description:
        'Sagen Sie uns, was Sie erstellen, verbessern oder automatisieren möchten. Wir helfen Ihnen, den richtigen Weg nach vorn zu finden.',
      descriptionShort: 'Sagen Sie uns, was Sie erstellen, verbessern oder automatisieren möchten.',
      emailLabel: 'E-Mail',
      locationLabel: 'Standort',
      responseLabel: 'Antwortzeit',
      whatYouGet: 'Was Sie bekommen, wenn Sie das senden'
    },
    contactForm: {
      name: 'Name',
      namePlaceholder: 'Ihr Name',
      email: 'E-Mail',
      emailPlaceholder: 'name@unternehmen.de',
      company: 'Unternehmen',
      companyPlaceholder: 'Name des Unternehmens',
      projectType: 'Projektart',
      projectTypeSelect: 'Art auswählen',
      projectTypeOptions: [
        { value: 'Website', label: 'Website' },
        { value: 'Application', label: 'Anwendung' },
        { value: 'AI & Automation', label: 'KI & Automatisierung' },
        { value: 'SaaS', label: 'SaaS' },
        { value: 'Design', label: 'Design' },
        { value: 'Social Media Management', label: 'Social-Media-Management' },
        { value: 'Integrations', label: 'Integrationen' }
      ],
      estimatedBudget: 'Geschätztes Budget',
      estimatedBudgetPlaceholder: 'z. B. 5.000 € – 20.000 €',
      timeline: 'Zeitrahmen (optional)',
      timelinePlaceholder: 'z. B. 6–8 Wochen',
      description: 'Projektbeschreibung',
      descriptionPlaceholder: 'Sagen Sie uns, was Sie erstellen, verbessern oder automatisieren möchten.',
      consent: 'Ich bin damit einverstanden, zu dieser Projektanfrage kontaktiert zu werden.',
      submit: 'Projektanfrage senden',
      submitting: 'Wird gesendet…',
      submitAria: 'Projektanfrage senden',
      success:
        'Danke — Ihre Anfrage wurde gesendet. Einer der Partner antwortet innerhalb von zwei Werktagen. Wenn es dringend ist, schreiben Sie uns direkt an {email}.',
      genericError: 'Bitte prüfen Sie die markierten Felder und versuchen Sie es erneut.',
      networkError: 'Wir konnten den Server nicht erreichen. Bitte schreiben Sie uns direkt an {email}.',
      errors: {
        name: 'Bitte geben Sie Ihren Namen ein.',
        email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        company: 'Bitte geben Sie Ihr Unternehmen an.',
        projectType: 'Bitte wählen Sie eine Projektart.',
        estimatedBudget: 'Bitte geben Sie ein geschätztes Budget an.',
        description: 'Bitte beschreiben Sie Ihr Projekt.',
        consent: 'Für das Absenden ist Ihre Einwilligung erforderlich.'
      }
    },
    footer: {
      general: 'Allgemein',
      services: 'Leistungen',
      socialMedia: 'Social Media',
      getInTouch: 'Nehmen Sie Kontakt mit uns auf',
      allRights: 'Alle Rechte vorbehalten.',
      terms: 'AGB',
      privacy: 'Datenschutzerklärung'
    },
    pages: {
      about: {
        eyebrow: 'Über uns',
        meta: 'Drei Köpfe. Unendliche Möglichkeiten.',
        title: 'Gebaut von drei Köpfen, die glauben: bessere Produkte entstehen aus besserer Zusammenarbeit.',
        description:
          'ParallelMinds verbindet technische Erfahrung, kreatives Denken und Geschäftsverständnis, um digitale Produkte mit Sinn zu bauen.',
        metaTitle: 'Über unsere Digitalagentur',
        metaDescription:
          'ParallelMinds ist eine Agentur für digitale Produkte, gegründet von drei Partnern für Strategie, Design und Entwicklung. Ansässig in Ferizaj, Kosovo, remote tätig in ganz Europa.',
        partnersLabel: 'Die Partner',
        foundersCount: '03 Gründer',
        foundersTitle: 'Drei Partner, drei Blickwinkel auf dasselbe Problem.',
        foundersParagraph:
          'ParallelMinds wurde von drei Partnern gegründet, die jeweils eine Disziplin von Anfang bis Ende verantworten. Nichts wird nach dem Pitch an eine Nachwuchskraft weitergereicht, und keine Entscheidung fällt ohne jemanden im Raum, der mit ihren Folgen leben muss.'
      },
      services: {
        eyebrow: 'Leistungen',
        title: 'Alles, um ein Produkt von der Idee bis zum Live-Gang zu bringen.',
        description:
          'Disziplinen, die als ein Team arbeiten — von Design und Entwicklung bis zum Content, der Sie nach dem Launch sichtbar hält. Die meisten Projekte kombinieren mehrere davon, und Sie müssen vor dem Gespräch nicht wissen, welche.',
        metaTitle: 'Web-, App-, KI- & SaaS-Entwicklungsleistungen',
        metaDescription:
          'Unsere Leistungen als Digitalagentur: Webdesign und -entwicklung, Web- und Mobil-Anwendungen, KI und Automatisierung, SaaS-Produktentwicklung, UI/UX-Design und Systemintegrationen.',
        disciplines: 'Disziplinen'
      },
      work: {
        eyebrow: 'Arbeiten',
        meta: 'Kundenprojekte & Konzepte',
        title: 'Arbeit, ehrlich gekennzeichnet.',
        description:
          'Kundenprojekte, die wir gestaltet, gebaut und ausgeliefert haben, neben intern gebauten Konzeptprojekten. Jedes ist gekennzeichnet für das, was es ist — wir blähen keine Kundenliste auf.',
        metaTitle: 'Unsere Arbeiten — Kundenprojekte & Konzepte',
        metaDescription:
          'Kundenwebsites und interne Plattformen, die wir ausgeliefert haben, neben intern gebauten Konzeptprojekten — jedes genau für das gekennzeichnet, was es ist.'
      },
      contact: {
        eyebrow: 'Kontakt',
        meta: 'Montag – Freitag · 09:00 – 18:00',
        title: 'Eine Idee? Lassen Sie sie uns gemeinsam bauen.',
        description:
          'Sagen Sie uns, was Sie erstellen, verbessern oder automatisieren möchten. Wir melden uns mit dem Weg, den wir gehen würden, was dazugehört und was es kosten würde.',
        metaTitle: 'Kontakt zu unserer Digitalagentur',
        metaDescription:
          'Sagen Sie uns, was Sie bauen, verbessern oder automatisieren möchten. Sie erhalten innerhalb von zwei Werktagen eine Antwort und einen schriftlichen Plan mit Umfang und Kosten, bevor etwas in Rechnung gestellt wird.'
      },
      privacy: {
        eyebrow: 'Rechtliches',
        meta: 'Datenschutz',
        legal: 'Datenschutz',
        title: 'Datenschutzerklärung',
        description:
          'Was wir erfassen, wenn Sie uns kontaktieren, warum wir es speichern und wie Sie es löschen lassen. Klare Sprache, keine Dark Patterns.',
        metaTitle: 'Datenschutzerklärung',
        metaDescription:
          'Wie ParallelMinds Informationen erfasst, nutzt und schützt, die über diese Website übermittelt werden.',
        sections: [
          {
            heading: 'Welche Daten wir erfassen',
            body: 'Wir erfassen nur, was Sie uns aktiv senden. Wenn Sie das Projektanfrage-Formular absenden, sind das Ihr Name, Ihre E-Mail-Adresse, der Firmenname, die Projektart, das geschätzte Budget, die Projektbeschreibung und ein von Ihnen angegebener Zeitrahmen. Wenn Sie uns direkt schreiben, speichern wir den Inhalt dieser Nachricht. Wir kaufen keine Kontaktdaten und erfassen keine besonderen Kategorien personenbezogener Daten.'
          },
          {
            heading: 'Wie wir sie verwenden',
            body: 'Ihre Daten werden zu einem Zweck genutzt: um auf Ihre Anfrage zu antworten, den Umfang zu bestimmen und mit Ihnen über ein mögliches oder laufendes Projekt zu kommunizieren. Rechtsgrundlage ist Ihre Einwilligung beim Absenden des Formulars sowie unser berechtigtes Interesse, auf Geschäftsanfragen zu antworten. Wir verkaufen Ihre Daten nicht und geben sie nicht an Werbetreibende weiter.'
          },
          {
            heading: 'Aufbewahrung und Weitergabe',
            body: 'Anfragedaten werden nur so lange gespeichert, wie sie für das damit begonnene Gespräch nützlich sind, sowie für unsere eigenen Unterlagen zu angebotener Arbeit. Wo wir Drittanbieter für Hosting und E-Mail-Versand nutzen, verarbeiten diese Daten in unserem Auftrag unter ihren eigenen Vereinbarungen. Wir geben Ihre Daten an niemanden weiter, ohne Sie vorher zu informieren.'
          },
          {
            heading: 'Cookies und Analytics',
            body: 'Diese Website nutzt keine Werbe-Cookies und kein seitenübergreifendes Tracking. Um zu verstehen, welche Seiten nützlich sind, zählen wir Seitenaufrufe mit Vercel Web Analytics, einem Dienst unseres Hosting-Anbieters Vercel. Dabei wird nichts auf Ihrem Gerät gespeichert und Sie werden nicht identifiziert; erfasst werden nur aggregierte Daten wie die aufgerufene Seite, die verweisende Website, Land, Browser, Betriebssystem und Gerätetyp.'
          },
          {
            heading: 'Ihre Rechte',
            body: 'Sie können uns jederzeit fragen, welche Daten wir über Sie speichern, eine Berichtigung verlangen oder uns bitten, sie zu löschen. Senden Sie die Anfrage an die untenstehende E-Mail-Adresse; wir setzen sie um und bestätigen schriftlich. Wenn Sie der Ansicht sind, dass wir Ihre Daten unrechtmäßig behandelt haben, können Sie sich an Ihre zuständige Datenschutzbehörde wenden.'
          },
          {
            heading: 'Kontakt',
            body: 'Fragen zu dieser Erklärung oder Anliegen zu Ihren Daten können Sie an {email} senden. Wir antworten innerhalb von zwei Werktagen.'
          }
        ]
      },
      terms: {
        eyebrow: 'Rechtliches',
        meta: 'AGB',
        legal: 'AGB',
        title: 'Nutzungsbedingungen',
        description:
          'Die Bedingungen für die Nutzung dieser Website und die Grundsätze, die gelten, sobald wir zusammenarbeiten.',
        metaTitle: 'Nutzungsbedingungen',
        metaDescription:
          'Die Bedingungen für die Nutzung der ParallelMinds-Website und für Projekte mit uns.',
        sections: [
          {
            heading: 'Nutzung dieser Website',
            body: 'Sie dürfen diese Website gerne lesen, teilen und darauf verweisen. Sie dürfen ihr Design oder ihre Inhalte nicht kopieren, um sie als eigene auszugeben, nicht versuchen, den Dienst zu stören, und sie nicht nutzen, um über unser Kontaktformular unaufgeforderte Werbenachrichten zu versenden.'
          },
          {
            heading: 'Geistiges Eigentum',
            body: 'Branding, Texte und das visuelle System dieser Website gehören {companyName}. Im Rahmen eines Kundenprojekts erstellte Arbeit ist etwas anderes: Bei vollständiger Bezahlung geht das Eigentum an dem Code, den Designs und den Assets, die wir für Sie erstellen, auf Sie über, zusammen mit den Konten und Repositories, in denen sie liegen.'
          },
          {
            heading: 'Projekte und Angebote',
            body: 'Nichts auf dieser Website ist ein verbindliches Angebot. Beschreibungen von Leistungen, Zusammenarbeitsmodellen und Zeitrahmen sind unverbindlich. Umfang, Ergebnisse, Preis und Zeitplan werden für jedes Projekt in einem schriftlichen Angebot und Vertrag vereinbart, und nur dieses unterzeichnete Dokument regelt die Arbeit.'
          },
          {
            heading: 'Vertraulichkeit',
            body: 'Alles, was Sie uns während der Besprechung eines Projekts mitteilen, wird vertraulich behandelt, ob eine Vereinbarung unterzeichnet ist oder nicht. Wir veröffentlichen weder Ihren Namen noch Ihre Geschäftsdaten oder Ergebnisse aus unserer Zusammenarbeit ohne Ihre ausdrückliche schriftliche Erlaubnis.'
          },
          {
            heading: 'Haftung',
            body: 'Wir erbringen unsere Arbeit mit angemessener Sorgfalt und Kompetenz und stehen hinter dem, was wir bauen. Soweit gesetzlich zulässig, ist unsere Haftung aus einem Projekt auf die für dieses Projekt gezahlten Honorare begrenzt. Für indirekte Schäden oder Folgeschäden haften wir nicht. Nichts hier begrenzt eine Haftung, die gesetzlich nicht begrenzt werden darf.'
          },
          {
            heading: 'Anwendbares Recht und Kontakt',
            body: 'Diese Bedingungen unterliegen dem Recht des Kosovo, und Streitigkeiten fallen in die Zuständigkeit der dortigen Gerichte, sofern ein unterzeichneter Projektvertrag nichts anderes bestimmt. Fragen zu diesen Bedingungen können an {email} gesendet werden.'
          }
        ]
      }
    },
    workDetail: {
      overview: 'Überblick',
      conceptNoteLabel: 'Warum es hier keine Kennzahlen gibt',
      conceptNote:
        'Dies ist ein intern gebautes Konzeptprojekt, es gibt also keine Kundenergebnisse zu berichten — und wir werden keine erfinden. Es zeigt, wie wir an Produktdenken, Struktur und Handwerk herangehen. Echte Projektergebnisse veröffentlichen wir erst, wenn ein Kunde zustimmt, sie zu teilen.',
      deliveredNoteLabel: 'Zu den Zahlen',
      deliveredNote:
        'Dies ist ausgelieferte Kundenarbeit. Wir veröffentlichen Performance- und Geschäftsergebnisse nur, wenn der Kunde zustimmt, sie zu teilen — was Sie hier sehen, ist also der Umfang und die Umsetzung, nicht erfundene Statistiken.',
      industry: 'Branche',
      year: 'Jahr',
      services: 'Leistungen',
      technology: 'Technologie',
      visitSite: 'Zur Live-Website',
      screenshots: {
        home: 'Die Startseite von {title} auf dem Desktop',
        mobile: 'Die Startseite von {title} auf dem Handy',
        inner: 'Eine Unterseite der Website von {title}'
      },
      startSimilar: 'Ähnliches Projekt starten',
      nextProject: 'Nächstes Projekt',
      serviceEyebrow: 'Leistung'
    },
    serviceDetail: {
      eyebrow: 'Leistung',
      whatWeDeliver: 'Was wir liefern',
      howItRuns: 'Wie das Projekt abläuft',
      scopeNote: 'Hinweis zum Umfang',
      scopeNoteBody:
        'Die hier genannten Leistungen beschreiben, wie wir üblicherweise arbeiten. Genauer Umfang, Zeitplan und Preis werden pro Projekt vereinbart.',
      startProject: 'Projekt starten',
      otherServices: 'Weitere Leistungen'
    },
    notFound: {
      error: 'Fehler 404',
      title: 'Diese Seite existiert nicht.',
      paragraph:
        'Der Link ist vielleicht veraltet oder die Seite wurde verschoben. Alles andere ist noch dort, wo Sie es verlassen haben.',
      backHome: 'Zurück zur Startseite',
      getInTouch: 'Kontakt aufnehmen'
    },
    metadata: {
      homeTitle: 'Agentur für digitale Produkte — Web, Apps & KI-Automatisierung',
      homeDescription:
        'ParallelMinds ist eine Digitalagentur, die Websites, Web- und Mobil-Apps, SaaS-Produkte und KI-Automatisierung entwickelt. Strategie, Design und Entwicklung in einem Team — mit schriftlichem Plan und festem Umfang, bevor Sie sich festlegen.'
    }
  }
}

export default de
