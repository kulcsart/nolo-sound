/**
 * NOLO SOUND — Central Content Store
 *
 * All static text content lives here so it's easy to update
 * without touching component files.
 */

// ─── Navigation ───────────────────────────────────────────
export const nav = {
  links: [],
  languages: ["EN", "HU"],
} as const;

// ─── Hero Section ─────────────────────────────────────────
export const hero = {
  fullHeadline: "",
  headline: {
    line1: "Building icons",
    line2_italic: "from Silence",
    line2_normal: "to",
    line2_bold: "Sound",
  },
  tagline: [
    "A BOUTIQUE LABEL FOR THE EXCEPTIONAL",
    "WE DON'T JUST PRODUCE TRACKS, WE CRAFT LEGACIES",
  ],
  scrollLabel: "SCROLL TO EXPLORE",
} as const;

// ─── News / From The Feed ─────────────────────────────────
export const newsFeed = {
  sectionLabel: "FROM THE FEED",
  sectionTitle: "What's happening at Nolo Sound?",
  /** Fallback cards — replaced by Instagram API when available */
  fallbackItems: [
    {
      date: "OCT 14, 2025",
      title: 'Midnight Echoes - "Velvet"',
      description: "The highly anticipated debut single drops on all platforms.",
      image: "/images/news-1.jpg",
    },
    {
      date: "OCT 10, 2025",
      title: "Showcase at Akvárium",
      description: "Join us for an exclusive night of live performances.",
      image: "/images/news-2.jpg",
    },
    {
      date: "SEP 28, 2024",
      title: "Studio Sessions: Vol 4",
      description: "Behind the scenes with our production team.",
      image: "/images/news-3.jpg",
    },
    {
      date: "SEP 22, 2024",
      title: "Signing: Alex Varga",
      description: "Welcome the newest talent to the Nolo roster.",
      image: "/images/news-4.jpg",
    },
  ],
} as const;

// ─── About / The Vision ───────────────────────────────────
export const about = {
  sectionLabel: "THE VISION",
  heading: "Building stars from ground zero",
  teamLabel: "THE TEAM",
  teamHeading: "The people behind the sound",
  paragraphs: [
    "NoLo Sound's operation is built on a deliberately small roster of artists and a high level of personalized attention. The label does not think in terms of the quantity of releases, but rather their quality: it works with only a few artists, while providing every project with complete focus and dedicated creative involvement.",
    "Every element of the workflow—from songwriting and sound design to visual presentation, including photography and music videos—is realized according to a unified concept and at a high standard. The goal is not merely to create songs, but to build complex, distinctive productions and artist brands that remain meaningful in the long term.",
    "Within NoLo Sound's philosophy, authenticity and timelessness play a central role. The projects are not built to serve current trends, but instead represent a unique sonic world that naturally reflects today's musical landscape while remaining relevant in the long run.",
  ],
  quote: "Quality over\nquantity.\nAlways.",
  owners: [
    {
      name: "Csicsák Norbert",
      role: "FOUNDER · MUSIC PRODUCER · SOUND ENGINEER",
      avatar: "/images/norbi-avatar.png",
      bio: [
        "Norbert Csicsák (Noresz) is a two-time Artisjus Award-winning composer, Petőfi Award-winning lyricist, music producer, and sound engineer, as well as a founding member of NoLo Sound. He has more than two decades of professional experience in the field of Hungarian pop music and audiovisual productions.",
        "His primary focus is pop music, and he has established long-term collaborations with a wide range of Hungarian artists, including Zséda, Ildikó Keresztes, Gigi Radics, Attila Kökény, Charlie, Peter Sramek, Csaba Vastag, and Nikolas Takács.",
        "He maintains a close professional relationship with Magneoton, one of Hungary's leading music labels, with whom he has worked for nearly a decade. As a producer, composer, and sound engineer, he has also participated in several international projects.",
        "Within NoLo Sound, Norbert is involved in the complete creative process: from songwriting through recording, sound design, mixing, and mastering, he is able to independently carry a production through from beginning to end. He works in his own professional recording studio, equipped with world-class gear—from the recording chain and premium microphones to high-end mastering equipment. This comprehensive, end-to-end approach makes it possible to create a consistent and distinctive sound for every project.",
        "Over the past twenty years, he has arranged hundreds of songs, giving him exceptional professional expertise and stylistic versatility.",
        "He is also active in television productions: he has worked on the Hungarian versions of X-Faktor and The Masked Singer, as well as on film and theatre projects such as Pappa Pia, The Toy Maker, and Dream Travelers.",
        "As a sound engineer and producer, he gained significant experience at Pannónia Studio, where he participated in the creation of live orchestral and film score recordings.",
        "Being invited to work on the music for the film \u201eA Király\u201d (about the life of Jimmy Zámbó) was both a great honor and an enormous challenge. However, the immense amount of effort invested was more than worthwhile, as the film and its soundtrack achieved unexpected success. The project was awarded a Fonogram Award.",
        "Norbert's professional development has been supported by numerous training programs and mentorships, including guidance from Tamás Silk Sellyei, Viktor Rakonczai, and Zsolt Gyulai. Within NoLo Sound, he works with a carefully selected group of artists, focusing on the creation of unique sounds and high-quality productions. His work is driven by collaboration and the shaping of new musical directions, in line with the label's long-term vision.",
      ],
    },
    {
      name: "Louis van Balen",
      role: "CO-OWNER · MUSIC PRODUCER · PARTNER · LEGAL & CREATIVE",
      avatar: "/images/lan-avatar.jpg",
      bio: [
        "Holds a Ph.D. in International and Commercial Law.",
        "Founder of many bands from the 1990s, such as Denise and the Beastie Girls and Cherish.",
        "Program maker and legal advisor for RTL Luxembourg in the 1990s.",
        "Advisor at Trans Continental Records.",
        "As well as writer and composer of various songs and film music.",
        "Currently co-owner of Nolo Sound (The music makers) with Csicsák Norbert.",
      ],
    },
  ],
} as const;

// ─── Artists ──────────────────────────────────────────────
/** External press article shown in the artist feed */
export interface ArtistArticle {
  title: string;
  source: string;
  url: string;
  /** ISO date, e.g. "2026-09-01" */
  date: string;
  image?: string;
}

export interface Artist {
  /** URL segment of the artist page and key of the stored social tokens */
  slug: string;
  name: string;
  tag: string;
  description?: string;
  image: string;
  teaser?: string[];
  track?: {
    name: string;
    duration: string;
  };
  /** Pre-save buttons on the artist card, in this order */
  presaves?: {
    title: string;
    url: string;
  }[];
  social?: {
    instagram?: string;
    tiktok?: string;
    facebook?: string;
  };
  articles?: ArtistArticle[];
  /** Photo gallery on the artist page; width/height keep each photo's own shape */
  gallery?: ArtistPhoto[];
}

export interface ArtistPhoto {
  src: string;
  width: number;
  height: number;
}

export const artists: Artist[] = [
  {
    slug: "vakter-alexandra",
    name: "Vakter Alexandra",
    tag: "",
    image: "/images/alexa-new.jpg",
    teaser: [
      "Something new…",
      "Something exciting…",
      "Something special…",
      "Something passionate…",
    ],
    presaves: [
      { title: "Been Hiding", url: "https://magneoton.lnk.to/BeenHiding" },
      { title: "Hazudj még", url: "https://magneoton.lnk.to/Hazudjmeg" },
    ],
    social: {
      instagram: "https://www.instagram.com/alexandra.vakter",
      tiktok: "https://www.tiktok.com/@alexandra.vakter",
    },
    articles: [],
    gallery: [
      { src: "/images/alexandra/alexandra-01.jpg", width: 1368, height: 2000 },
      { src: "/images/alexandra/alexandra-02.jpg", width: 1418, height: 2000 },
      { src: "/images/alexandra/alexandra-03.jpg", width: 1333, height: 2000 },
      { src: "/images/alexandra/alexandra-04.jpg", width: 1427, height: 2000 },
      { src: "/images/alexandra/alexandra-05.jpg", width: 1361, height: 2000 },
      { src: "/images/alexandra/alexandra-06.jpg", width: 1301, height: 2000 },
      { src: "/images/alexandra/alexandra-07.jpg", width: 1412, height: 1030 },
      { src: "/images/alexandra/alexandra-08.jpg", width: 1404, height: 2000 },
      { src: "/images/alexandra/alexandra-09.jpg", width: 1333, height: 2000 },
      { src: "/images/alexandra/alexandra-10.jpg", width: 1408, height: 2000 },
    ],
  },
];

export const artistPage = {
  presaveLabel: "PRE-SAVE",
  openFeed: "View feed",
  feedLabel: "FEED",
  feedHeading: "Latest from",
  empty: "New posts are coming soon.",
  photosButton: "PHOTOS",
  galleryLabel: "GALLERY",
  galleryHeading: "Photos",
  photoAlt: "Photo of",
  close: "Close",
  previous: "Previous photo",
  next: "Next photo",
  sourceLabels: {
    instagram: "Instagram",
    tiktok: "TikTok",
    article: "Article",
  },
  backHome: "Back to home",
  backToArtist: "Back to the artist page",
} as const;

// ─── Contact ─────────────────────────────────────────────
export const contact = {
  sectionLabel: "GET IN TOUCH",
  heading: "Contact Us",
  description:
    "Interested in collaboration or booking? Reach out to our management team.",
  details: [
    {
      icon: "MapPin" as const,
      label: "Office / Studio",
      value: "1021 Budapest, Hűvösvölgyi út 64.",
      subValue: "",
    },
    {
      icon: "Mail" as const,
      label: "General Inquiries",
      value: "info@nolosound.com",
      subValue: "",
    },
    {
      icon: "Phone" as const,
      label: "Phone - Hungary",
      value: "+36 70 609 8961",
      subValue: "Csicsák Norbert",
    },
    {
      icon: "Phone" as const,
      label: "Phone - International",
      value: "+31 613 088 280",
      subValue: "Loet van Balen",
    },
  ],
  formLabels: {
    name: "NAME",
    email: "EMAIL",
    message: "MESSAGES",
    submit: "SEND MESSAGE",
  },
} as const;

// ─── Footer ──────────────────────────────────────────────
export const footer = {
  tagline: "Crafting legacies,\nnot just records.",
  description:
    "A boutique music label focused on developing exceptional artists with a premium, quality-first approach.",
  columns: [
    {
      title: "MENU",
      links: [
        { label: "Artists", href: "#artists" },
        { label: "News", href: "#news" },
        { label: "About", href: "#about" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "LEGAL",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Use", href: "/terms" },
      ],
    },
    {
      title: "SOCIAL",
      links: [
        { label: "Instagram", href: "#" },
        { label: "Facebook", href: "#" },
        { label: "Spotify", href: "#" },
        { label: "YouTube", href: "#" },
      ],
    },
  ],
  copyright: "© 2026 NoLo Sound Kft.",
  bottomLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
} as const;

export type Locale = "en" | "hu";

const huAbout = {
  ...about,
  sectionLabel: "Hitvallásunk",
  heading: "A felfedezés a küldetésünk.",
  teamLabel: "Rólunk",
  teamHeading: "A hang mögött.",
  paragraphs: [
    "A NoLo Sound működésének alapja a tudatosan szűk művészkör és a kiemelt, személyre szabott figyelem. A kiadó nem a kiadványok mennyiségében, hanem azok minőségében gondolkodik: kevés előadóval dolgozik, viszont minden projekt mögé teljes fókuszt és dedikált alkotói jelenlétet biztosít.",
    "A munkafolyamat minden eleme – a dalszerzéstől a hangzás kialakításán át a vizuális megjelenésig, beleértve a fotózást és videoklipeket – egységes koncepció mentén, magas színvonalon valósul meg. A cél nem csupán dalok létrehozása, hanem komplex, karakteres produkciók és hosszú távon is értelmezhető előadói brandek felépítése.",
    "A NoLo Sound szemléletében kiemelt szerepet kap az önazonosság és az időtállóság. A projektek nem aktuális trendek kiszolgálására épülnek, hanem olyan egyedi hangzásvilágot képviselnek, amely természetes módon reflektál a jelen zenei környezetére, miközben hosszú távon is releváns marad.",
  ],
  quote: "Minőség a\nmennyiség felett.\nMindig",
  owners: [
    {
      ...about.owners[0],
      role: "ALAPÍTÓ - PRODUCER - HANGMÉRNÖK",
      bio: [
        "Csicsák Norbert (Noresz) kétszeres Artisjus-díjas zeneszerző, Petőfi-díjas szövegíró, zenei producer és hangmérnök, a NoLo Sound alapító tagja. Több mint két évtizedes szakmai tapasztalattal rendelkezik a hazai popzenei és audiovizuális produkciók területén.",
        "Fő profilja a popzene, és hosszú távú együttműködéseket alakított ki a hazai előadók széles körével, többek között Zséda, Keresztes Ildikó, Dér Heni, Paulina, Radics Gigi, Kökény Attila, Charlie, Peter Sramek, Vastag Csaba, Takács Nikolas....",
        "Szoros szakmai kapcsolatban áll a Magneotonnal, Magyarország egyik vezető zenei kiadójával, amellyel közel egy évtizede dolgozik. Producerként, zeneszerzőként és hangmérnökként több nemzetközi projektben is részt vett.",
        "A NoLo Sound keretében Norbert teljes körű alkotói folyamatban vesz részt: a dal megírásától a felvételeken, hangzás kialakításán, keverésen és maszterelésen át képes önállóan végig vinni a produkciót. Saját, professzionális hangstúdiójában dolgozik, ahol a világ élvonalába tartozó berendezések állnak rendelkezésre – a felvételi lánctól kezdve a prémium mikrofonokon át egészen a high-end mastering eszközökig. Ez a komplex, „end-to-end” szemlélet lehetővé teszi az egységes, karakteres hangzás kialakítását minden projektben.",
        "Az elmúlt húsz évben több száz dal hangszerelését készítette el, amely kiemelkedő szakmai rutint és stílusbeli sokoldalúságot biztosít számára.",
        "Televíziós produkciókban is aktív: dolgozott az X-Faktor és az Álarcos Énekes formátumokban, valamint film- és színházi projektekben, például a Pappa Pia, A Játékkészítő és az Álomutazók produkciókban. Hangmérnökként és producerként jelentős tapasztalatot szerzett a Pannónia Stúdióban, ahol élőzenekari és filmzenei felvételeken vett részt hangmérnökként.",
        "A Király c. film (Zámbó Jimmy életéről szóló film) zenei munkájára való felkérés nagyon megtisztelő és óriási kihívás volt, de a rengeteg befektetett energia nem volt hiába, hiszen nem várt sikereket hozott a film, illetve a filmzenék fogadtatása, ezt a projektet Fonogram díjjal jutalmazták.",
        "Norbert szakmai fejlődését számos képzés és mentorprogram segítette, többek között Sellyei Silk Tamástól, Rakonczai Viktortól és Gyulai Zsolttól tanult. A NoLo Sound keretében fókuszált művészkörrel dolgozik, ahol az egyedi hangzás és magas minőségű produkciók létrehozása áll a középpontban. Munkáját az együttműködés és az új zenei irányok formálása vezérli, a kiadó hosszú távú víziójával összhangban.",
      ],
    },
    {
      ...about.owners[1],
      role: "TÁRSALAPÍTÓ · PRODUCER · SZERZŐ · JOGI TANÁCSADÓ",
      bio: [
        "Nemzetközi és kereskedelmi jogból doktorált.",
        "Számos zenekar alapítója az 1990-es években, mint például a Denise and the Beastie Girls és a Cherish.",
        "Az RTL Luxembourg műsorkészítője és jogi tanácsadója az 1990-es években.",
        "Tanácsadó a Trans Continental Recordsnál.",
        "Valamint különböző dalok és filmzenék szerzője és zeneszerzője.",
        "Jelenleg a Nolo Sound (The music makers) társtulajdonosa Csicsak Norbert mellett.",
      ],
    },
  ],
} as const;

const huHero = {
  ...hero,
  fullHeadline: "Csendből a rivaldafénybe.",
  tagline: [
    "KIVÉTELES TEHETSÉGEK BOUTIQUE KIADÓJA",
    "NEMCSAK DALOKAT ÍRUNK, HANEM HAGYOMÁNYT IS TEREMTÜNK.",
  ],
  scrollLabel: "Görgess tovább",
} as const;

const huArtists: Artist[] = [
  {
    ...artists[0],
    teaser: [
      "Valami új…",
      "Valami izgalmas…",
      "Valami különleges…",
      "Valami szenvedélyes…",
    ],
  },
];

const huArtistPage = {
  ...artistPage,
  openFeed: "Hírfolyam",
  feedLabel: "HÍRFOLYAM",
  feedHeading: "A legfrissebb hírek:",
  empty: "Hamarosan érkeznek az új bejegyzések.",
  photosButton: "FOTÓK",
  galleryLabel: "GALÉRIA",
  galleryHeading: "Fotók",
  photoAlt: "Fotó:",
  close: "Bezárás",
  previous: "Előző fotó",
  next: "Következő fotó",
  sourceLabels: {
    instagram: "Instagram",
    tiktok: "TikTok",
    article: "Cikk",
  },
  backHome: "Vissza a főoldalra",
  backToArtist: "Vissza az előadó oldalára",
} as const;

const huContact = {
  ...contact,
  sectionLabel: "Írj nekünk",
  heading: "Kapcsolat",
  description:
    "Együttműködési vagy koncertszervezési kérdésekkel fordulj hozzánk bizalommal.",
  details: [
    {
      ...contact.details[0],
      label: "Iroda / Stúdió",
    },
    {
      ...contact.details[1],
      label: "Email",
    },
    {
      ...contact.details[2],
      label: "Mobil",
    },
    {
      ...contact.details[3],
      label: "Telefon",
    },
  ],
  formLabels: {
    name: "NÉV",
    email: "EMAIL",
    message: "ÜZENET",
    submit: "ÜZENET KÜLDÉSE",
  },
} as const;

const huFooter = {
  ...footer,
  description: "Boutique kiadó, ahol a minőség nem alku tárgya.",
} as const;

export const content = {
  en: {
    nav,
    hero,
    newsFeed,
    about,
    artists,
    artistPage,
    contact,
    footer,
  },
  hu: {
    nav,
    hero: huHero,
    newsFeed,
    about: huAbout,
    artists: huArtists,
    artistPage: huArtistPage,
    contact: huContact,
    footer: huFooter,
  },
} as const;

export function getContent(locale: Locale = "en") {
  return content[locale];
}
