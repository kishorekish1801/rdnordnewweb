import type { GroupKey, ProductStatus, ProductType } from "./robotics";

const en = {
  meta: {
    breadcrumbHome: "Home",
    breadcrumbPage: "Robotics & Drones",
    breadcrumbLabel: "Breadcrumb",
  },
  hero: {
    label: "ROBOTICS & INNOVATION",
    titleLead: "Engineering the Future,",
    titleAccent: "One Innovation at a Time.",
    body: "Explore innovative robotics platforms, custom robotic components, drone technologies and engineering solutions from RD NORDFAB.",
    primary: "Explore Our Innovations",
    secondary: "Discuss a Project",
    imageAlt:
      "Concept studio with an articulated arm, mobile robot platform and civilian drone",
    footerLeft: "RD NORDFAB / INNOVATION STUDIO",
    footerRight: "CONCEPT STUDY 01",
  },
  index: {
    label: "Studio index",
    items: ["Marketplace", "Collections", "Innovations", "Project enquiry"],
  },
  groups: {
    arms: {
      title: "Robotic Arms",
      note: "Desktop manipulators, articulated links and end effectors.",
    },
    platforms: {
      title: "Robots & Autonomous Platforms",
      note: "Mobile platforms for learning, development and experimentation.",
    },
    drones: {
      title: "Drones",
      note: "Frames, protective enclosures, mounting systems and replacement components for experimental platforms.",
    },
    components: {
      title: "Robotics Components",
      note: "Mechanical interfaces for custom robotics and prototype development.",
    },
  } satisfies Record<GroupKey, { title: string; note: string }>,
  status: {
    available: "Available",
    "made-to-order": "Made to Order",
    concept: "Coming Soon / Concept",
  } satisfies Record<ProductStatus, string>,
  types: {
    kit: "Kit",
    platform: "Platform",
    airframe: "Airframe",
    component: "Component",
    replacement: "Replacement part",
    enclosure: "Enclosure",
  } satisfies Record<ProductType, string>,
  market: {
    eyebrow: "01 / THE MARKETPLACE",
    title: "Explore Robotics & Drone Products",
    body: "Discover innovative robotics platforms, robotic arms, drones and engineering components designed for creators, engineers, hobbyists and businesses.",
    disclosure:
      "Sample catalogue. These listings are concepts with unconfirmed prices. Made-to-order items can be quoted; concept items can be enquired about. None can be added to the cart until real inventory is confirmed.",
    searchLabel: "Search robotics products",
    searchPlaceholder: "Search products",
    categoryLabel: "Filter by category",
    all: "All",
    sortLabel: "Sort products",
    sorts: {
      featured: "Featured",
      new: "Newest",
      low: "Price: low to high",
      high: "Price: high to low",
    },
    showing: (shown: number, total: number) =>
      `Showing ${shown} of ${total} products`,
    showMore: "Show more products",
    empty: "No products match your search.",
    clear: "Clear search and filters",
  },
  card: {
    samplePrice: "Sample price · not confirmed",
    sampleListing: "Sample listing",
    addToCart: "Add to Cart",
    inCart: (n: number) => `In cart (${n})`,
    requestQuote: "Request a Quote",
    enquire: "Enquire About This Product",
    viewDetails: "View Details",
    wishlistAdd: (name: string) => `Add ${name} to wishlist`,
    wishlistRemove: (name: string) => `Remove ${name} from wishlist`,
    addLabel: (name: string) => `Add ${name} to cart`,
    imageAlt: (name: string) => `${name}, concept image`,
  },
  details: {
    back: "Back to Robotics & Drones",
    eyebrow: "SAMPLE CATALOGUE",
    status: "Availability",
    type: "Product type",
    category: "Category",
    material: "Material",
    dimensions: "Dimensions",
    notConfirmed: "Not yet confirmed",
    specsTitle: "Specifications",
    specsPending:
      "Specifications will be published once this product is confirmed. No materials, dimensions, electronics or performance figures are implied.",
    conceptNote:
      "This is a sample concept listing. The image is illustrative and the price is not confirmed.",
    droneNote:
      "No flight readiness, certification or regulatory compliance is implied.",
    notFoundTitle: "Concept not found",
  },
  saved: {
    title: "Robotics & Drones",
    note: "Concept and made-to-order listings are saved for reference only and are not included in the order subtotal.",
  },
  collections: {
    eyebrow: "02 / COLLECTION INDEX",
    title: "Inside the Robotics Studio",
    droneNote:
      "Custom components can be requested for suitable projects. These studies are not certified flight-ready drones.",
    browse: "Browse in marketplace",
    extra: [
      {
        title: "Educational Robotics",
        body: "Learning platforms for classroom exploration.",
        cta: "Explore",
      },
      {
        title: "Custom Robotics",
        body: "Tailored mechanical concepts and prototype development.",
        cta: "Explore",
      },
    ],
    imageAlt: (title: string) => `${title} concept collection`,
  },
  innovations: {
    eyebrow: "03 / CONCEPT JOURNAL",
    title: "Featured Innovation Projects",
    note: "Illustrative design studies, not completed customer projects.",
    learnMore: "Learn More",
    items: [
      {
        title: "Robotic Arm Development",
        tags: "Joint layout · Gripper interfaces",
        body: "Compare link shapes and the interface between the wrist and the gripper.",
        more: "Sketch the working area and identify the objects the arm needs to handle before selecting a joint arrangement.",
      },
      {
        title: "Autonomous Mobile Robotics",
        tags: "Chassis layout · Sensor placement",
        body: "Investigate how a mobile chassis accommodates its components.",
        more: "Map wheel clearance, sensor sight lines and access for maintenance on a non-powered model.",
      },
      {
        title: "Custom Drone Engineering",
        tags: "Frame geometry · Enclosure fit",
        body: "Explore the mechanical layout of an experimental aerial platform.",
        more: "Use a bench-fit prototype to compare mounting points and enclosure access. Flight suitability requires a separate assessment.",
      },
    ],
    imageAlt: (title: string) => `${title} concept study`,
  },
  capabilities: {
    eyebrow: "04 / ENGINEERING SERVICES",
    title: "Our Engineering Capabilities",
    body: "3D printing lets teams check fit, compare revisions and refine mechanical interfaces before committing to a batch.",
    items: [
      "3D Printed Robotics Components",
      "Mechanical Prototyping",
      "Custom Enclosures",
      "Functional Part Development",
      "Mounting and Assembly Components",
      "Small-Batch Manufacturing",
    ],
  },
  custom: {
    eyebrow: "CUSTOM ROBOTICS",
    title: "Have an Innovative Robotics Idea?",
    body: "From robotic components to experimental platforms, share your requirements with RD NORDFAB.",
    cta: "Request a Custom Robotics Quote",
  },
  business: {
    eyebrow: "BUSINESS & RESEARCH",
    title: "Innovation Starts with Collaboration.",
    body: "For engineering companies, robotics startups, educational institutions, research teams, product developers and technology innovators.",
    cta: "Discuss a Business Project",
  },
  faq: {
    eyebrow: "STUDIO NOTES",
    title: "Frequently Asked Questions",
    items: [
      [
        "What robotics solutions do you offer?",
        "Browse arm assemblies, mobile platforms, drone frames and mechanical components in our sample catalogue, then request a quote or enquire about a listing.",
      ],
      [
        "Can I request custom robotic components?",
        "Yes. Describe the mating interfaces, operating conditions and intended use in your brief.",
      ],
      [
        "Do you support prototype development?",
        "Start with a design review request through Prototype Parts. Include the current revision and your test objectives.",
      ],
      [
        "Can I submit CAD files?",
        "Select STL, OBJ, STEP or 3MF files, alongside PNG, JPG, JPEG or PDF references. Selection and preview happen on your device only.",
      ],
      [
        "Can you produce custom drone components?",
        "Frames, mounts and enclosures can be considered after an application review. Flight suitability is not implied.",
      ],
      [
        "Do you accept business enquiries?",
        "Yes. Use Business / Bulk Orders for a team or research enquiry.",
      ],
      [
        "Can I request small-batch manufacturing?",
        "Include the estimated batch size, revision and intended use for review.",
      ],
    ] as [string, string][],
  },
  final: {
    eyebrow: "BUILD · PRINT · INNOVATE",
    title: "Let's Create Something Innovative.",
    body: "Have an idea for a robot, drone or engineering component? Let's explore what we can build together.",
    cta: "Contact RD NORDFAB",
  },
  enquiry: {
    eyebrow: "PROJECT INTAKE",
    title: "Discuss a Project",
    intro:
      "Prepare a local enquiry brief. Online submission is not connected yet; nothing is sent to a server and files stay on your device. Required fields are marked *.",
    productLabel: "Product of interest",
    clearProduct: "Clear product",
    intents: { quote: "Quote request", enquiry: "Product enquiry" },
    fields: {
      name: "Full Name",
      company: "Company / Organization",
      email: "Email",
      phone: "Phone (optional)",
      quantity: "Estimated Quantity",
      type: "Project Type",
      typePlaceholder: "Select type",
      description: "Project Description",
      requirements: "Technical Requirements",
    },
    projectTypes: [
      "Robotic arm",
      "Mobile robot",
      "Drone component",
      "Mechanical part",
      "Education or research",
      "Other",
    ],
    submit: "Send Project Enquiry",
    required: (field: string) => `Please complete ${field}.`,
    ready:
      "Brief ready. Nothing has been sent. Download your brief and attach the original files separately.",
    download: "Download project brief",
    briefTitle: "RD NORDFAB — local robotics enquiry (not sent)",
    briefFiles: "Design files (attach separately):",
    briefName: "robotics-project-brief.txt",
  },
};

export type RoboticsCopy = typeof en;

const sv: RoboticsCopy = {
  meta: {
    breadcrumbHome: "Hem",
    breadcrumbPage: "Robotik & drönare",
    breadcrumbLabel: "Brödsmulor",
  },
  hero: {
    label: "ROBOTIK & INNOVATION",
    titleLead: "Vi formar framtiden,",
    titleAccent: "en innovation i taget.",
    body: "Utforska innovativa robotplattformar, specialanpassade robotkomponenter, drönarteknik och tekniska lösningar från RD NORDFAB.",
    primary: "Utforska våra innovationer",
    secondary: "Diskutera ett projekt",
    imageAlt:
      "Konceptstudio med en ledad robotarm, en mobil robotplattform och en civil drönare",
    footerLeft: "RD NORDFAB / INNOVATIONSSTUDIO",
    footerRight: "KONCEPTSTUDIE 01",
  },
  index: {
    label: "Studioöversikt",
    items: [
      "Marknadsplats",
      "Kollektioner",
      "Innovationer",
      "Projektförfrågan",
    ],
  },
  groups: {
    arms: {
      title: "Robotarmar",
      note: "Skrivbordsmanipulatorer, ledade länkar och gripdon.",
    },
    platforms: {
      title: "Robotar & autonoma plattformar",
      note: "Mobila plattformar för lärande, utveckling och experiment.",
    },
    drones: {
      title: "Drönare",
      note: "Ramar, skyddskapslingar, monteringssystem och reservkomponenter för experimentella plattformar.",
    },
    components: {
      title: "Robotkomponenter",
      note: "Mekaniska gränssnitt för specialanpassad robotik och prototyputveckling.",
    },
  },
  status: {
    available: "Tillgänglig",
    "made-to-order": "Tillverkas på beställning",
    concept: "Kommer snart / koncept",
  },
  types: {
    kit: "Byggsats",
    platform: "Plattform",
    airframe: "Drönarram",
    component: "Komponent",
    replacement: "Reservdel",
    enclosure: "Kapsling",
  },
  market: {
    eyebrow: "01 / MARKNADSPLATSEN",
    title: "Utforska robot- och drönarprodukter",
    body: "Upptäck innovativa robotplattformar, robotarmar, drönare och tekniska komponenter för skapare, ingenjörer, hobbyister och företag.",
    disclosure:
      "Exempelkatalog. Produkterna är koncept med obekräftade priser. Artiklar som tillverkas på beställning kan offereras och konceptartiklar kan efterfrågas. Inget kan läggas i varukorgen förrän verkligt lager har bekräftats.",
    searchLabel: "Sök robotikprodukter",
    searchPlaceholder: "Sök produkter",
    categoryLabel: "Filtrera efter kategori",
    all: "Alla",
    sortLabel: "Sortera produkter",
    sorts: {
      featured: "Utvalda",
      new: "Nyast",
      low: "Pris: lägst först",
      high: "Pris: högst först",
    },
    showing: (shown, total) => `Visar ${shown} av ${total} produkter`,
    showMore: "Visa fler produkter",
    empty: "Inga produkter matchar din sökning.",
    clear: "Rensa sökning och filter",
  },
  card: {
    samplePrice: "Exempelpris · ej bekräftat",
    sampleListing: "Exempelprodukt",
    addToCart: "Lägg i varukorgen",
    inCart: (n) => `I varukorgen (${n})`,
    requestQuote: "Begär offert",
    enquire: "Fråga om produkten",
    viewDetails: "Visa detaljer",
    wishlistAdd: (name) => `Lägg till ${name} i önskelistan`,
    wishlistRemove: (name) => `Ta bort ${name} från önskelistan`,
    addLabel: (name) => `Lägg ${name} i varukorgen`,
    imageAlt: (name) => `${name}, konceptbild`,
  },
  details: {
    back: "Tillbaka till Robotik & drönare",
    eyebrow: "EXEMPELKATALOG",
    status: "Tillgänglighet",
    type: "Produkttyp",
    category: "Kategori",
    material: "Material",
    dimensions: "Mått",
    notConfirmed: "Ännu inte bekräftat",
    specsTitle: "Specifikationer",
    specsPending:
      "Specifikationer publiceras när produkten har bekräftats. Inga material, mått, elektronik eller prestanda utlovas.",
    conceptNote:
      "Detta är en exempelprodukt i konceptform. Bilden är illustrativ och priset är inte bekräftat.",
    droneNote:
      "Ingen flygfärdighet, certifiering eller regelefterlevnad utlovas.",
    notFoundTitle: "Konceptet hittades inte",
  },
  saved: {
    title: "Robotik & drönare",
    note: "Koncept och artiklar som tillverkas på beställning sparas endast som referens och ingår inte i orderns delsumma.",
  },
  collections: {
    eyebrow: "02 / KOLLEKTIONSÖVERSIKT",
    title: "Inne i robotikstudion",
    droneNote:
      "Specialkomponenter kan beställas för lämpliga projekt. Studierna är inte certifierade, flygfärdiga drönare.",
    browse: "Visa i marknadsplatsen",
    extra: [
      {
        title: "Robotik för undervisning",
        body: "Lärplattformar för utforskande i klassrummet.",
        cta: "Utforska",
      },
      {
        title: "Specialanpassad robotik",
        body: "Skräddarsydda mekaniska koncept och prototyputveckling.",
        cta: "Utforska",
      },
    ],
    imageAlt: (title) => `Konceptkollektion: ${title}`,
  },
  innovations: {
    eyebrow: "03 / KONCEPTJOURNAL",
    title: "Utvalda innovationsprojekt",
    note: "Illustrativa designstudier, inte genomförda kundprojekt.",
    learnMore: "Läs mer",
    items: [
      {
        title: "Utveckling av robotarmar",
        tags: "Ledplacering · Gripdonsgränssnitt",
        body: "Jämför länkarnas form och gränssnittet mellan handled och gripdon.",
        more: "Skissa arbetsområdet och identifiera vilka föremål armen ska hantera innan du väljer ledkonfiguration.",
      },
      {
        title: "Autonom mobil robotik",
        tags: "Chassilayout · Sensorplacering",
        body: "Undersök hur ett mobilt chassi rymmer sina komponenter.",
        more: "Kartlägg hjulfrigång, sensorernas siktlinjer och åtkomst för underhåll på en modell utan drivning.",
      },
      {
        title: "Specialanpassad drönarteknik",
        tags: "Ramgeometri · Kapslingspassform",
        body: "Utforska den mekaniska uppbyggnaden av en experimentell flygplattform.",
        more: "Använd en prototyp för bänkprovning för att jämföra fästpunkter och åtkomst till kapslingen. Flyglämplighet kräver en separat bedömning.",
      },
    ],
    imageAlt: (title) => `Konceptstudie: ${title}`,
  },
  capabilities: {
    eyebrow: "04 / TEKNISKA TJÄNSTER",
    title: "Vår tekniska kompetens",
    body: "3D-printning låter team kontrollera passform, jämföra revisioner och förfina mekaniska gränssnitt innan en serie beställs.",
    items: [
      "3D-printade robotkomponenter",
      "Mekanisk prototyptillverkning",
      "Specialanpassade kapslingar",
      "Utveckling av funktionella delar",
      "Monterings- och fästkomponenter",
      "Tillverkning i små serier",
    ],
  },
  custom: {
    eyebrow: "SPECIALANPASSAD ROBOTIK",
    title: "Har du en innovativ robotidé?",
    body: "Från robotkomponenter till experimentella plattformar – berätta om dina krav för RD NORDFAB.",
    cta: "Begär offert på specialanpassad robotik",
  },
  business: {
    eyebrow: "FÖRETAG & FORSKNING",
    title: "Innovation börjar med samarbete.",
    body: "För teknikföretag, robotikstartups, utbildningsinstitutioner, forskargrupper, produktutvecklare och teknikinnovatörer.",
    cta: "Diskutera ett företagsprojekt",
  },
  faq: {
    eyebrow: "STUDIOANTECKNINGAR",
    title: "Vanliga frågor",
    items: [
      [
        "Vilka robotiklösningar erbjuder ni?",
        "Bläddra bland armmonteringar, mobila plattformar, drönarramar och mekaniska komponenter i vår exempelkatalog och begär sedan offert eller ställ en fråga om en produkt.",
      ],
      [
        "Kan jag beställa specialanpassade robotkomponenter?",
        "Ja. Beskriv anslutande gränssnitt, driftförhållanden och avsedd användning i din förfrågan.",
      ],
      [
        "Stöder ni prototyputveckling?",
        "Börja med en begäran om designgranskning via Prototypdelar. Ange aktuell revision och dina testmål.",
      ],
      [
        "Kan jag skicka CAD-filer?",
        "Välj STL-, OBJ-, STEP- eller 3MF-filer tillsammans med referenser i PNG, JPG, JPEG eller PDF. Val och förhandsgranskning sker endast på din enhet.",
      ],
      [
        "Kan ni tillverka specialanpassade drönarkomponenter?",
        "Ramar, fästen och kapslingar kan övervägas efter en granskning av användningsområdet. Flyglämplighet utlovas inte.",
      ],
      [
        "Tar ni emot företagsförfrågningar?",
        "Ja. Använd Företag / storbeställningar för en förfrågan från ett team eller en forskargrupp.",
      ],
      [
        "Kan jag beställa tillverkning i små serier?",
        "Ange uppskattad seriestorlek, revision och avsedd användning för granskning.",
      ],
    ],
  },
  final: {
    eyebrow: "BYGG · PRINTA · INNOVERA",
    title: "Låt oss skapa något innovativt.",
    body: "Har du en idé om en robot, en drönare eller en teknisk komponent? Låt oss utforska vad vi kan bygga tillsammans.",
    cta: "Kontakta RD NORDFAB",
  },
  enquiry: {
    eyebrow: "PROJEKTFÖRFRÅGAN",
    title: "Diskutera ett projekt",
    intro:
      "Förbered en lokal förfrågan. Onlineinskick är ännu inte anslutet; inget skickas till en server och filerna stannar på din enhet. Obligatoriska fält är markerade med *.",
    productLabel: "Aktuell produkt",
    clearProduct: "Ta bort produkt",
    intents: { quote: "Offertförfrågan", enquiry: "Produktförfrågan" },
    fields: {
      name: "Fullständigt namn",
      company: "Företag / organisation",
      email: "E-post",
      phone: "Telefon (valfritt)",
      quantity: "Uppskattat antal",
      type: "Projekttyp",
      typePlaceholder: "Välj typ",
      description: "Projektbeskrivning",
      requirements: "Tekniska krav",
    },
    projectTypes: [
      "Robotarm",
      "Mobil robot",
      "Drönarkomponent",
      "Mekanisk del",
      "Utbildning eller forskning",
      "Annat",
    ],
    submit: "Skicka projektförfrågan",
    required: (field) => `Fyll i ${field}.`,
    ready:
      "Förfrågan är klar. Inget har skickats. Ladda ner förfrågan och bifoga originalfilerna separat.",
    download: "Ladda ner projektförfrågan",
    briefTitle: "RD NORDFAB – lokal robotikförfrågan (ej skickad)",
    briefFiles: "Designfiler (bifoga separat):",
    briefName: "robotik-projektforfragan.txt",
  },
};

export const roboticsCopy = { en, sv };

export const designFilesSv: Record<string, string> = {
  "Design files": "Designfiler",
  "Upload your 3D model, CAD design, technical drawing or reference image. Our team will review your files and get back to you with a quotation.":
    "Välj din 3D-modell, CAD-konstruktion, tekniska ritning eller referensbild. Filerna stannar på din enhet tills onlineinskick har anslutits.",
  "Drop your files here": "Släpp dina filer här",
  "STL, OBJ, STEP, 3MF, PNG, JPG, JPEG or PDF":
    "STL, OBJ, STEP, 3MF, PNG, JPG, JPEG eller PDF",
  "MB per file": "MB per fil",
  "files maximum": "filer som mest",
  "MB total": "MB totalt",
  "Browse Files": "Bläddra bland filer",
  "Checking files…": "Kontrollerar filer…",
  "Local selection only. No files are uploaded.":
    "Endast lokalt val. Inga filer laddas upp.",
  "Selected locally": "Vald lokalt",
  Replace: "Byt",
  Remove: "Ta bort",
  "Replace {name}": "Byt {name}",
  "Remove {name}": "Ta bort {name}",
  "Local preview of {name}": "Lokal förhandsvisning av {name}",
  "Local PDF: {name}": "Lokal PDF: {name}",
  "PDF preview": "Förhandsvisning av PDF",
  "PDF display depends on your browser.":
    "Visningen av PDF beror på din webbläsare.",
  "Design file · no 3D preview": "Designfil · ingen 3D-förhandsvisning",
  "{name} is already selected.": "{name} är redan vald.",
  "Select at most {n} files.": "Välj högst {n} filer.",
  "Combined files must not exceed {n} MB.":
    "Filerna får sammanlagt inte överstiga {n} MB.",
  "Only the first {n} files were checked.":
    "Endast de första {n} filerna kontrollerades.",
  "Unable to read that file. Please choose it again.":
    "Filen kunde inte läsas. Välj den igen.",
  "Unsupported extension. Choose a listed model, document or image format.":
    "Filändelsen stöds inte. Välj ett av de listade modell-, dokument- eller bildformaten.",
  "The file is empty.": "Filen är tom.",
  "Exceeds the 25 MB limit.": "Överskrider gränsen på 25 MB.",
  "The reported file type does not match its extension.":
    "Den angivna filtypen matchar inte filändelsen.",
  "The contents do not match this file format.":
    "Innehållet matchar inte filformatet.",
};
