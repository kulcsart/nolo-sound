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
  paragraphs: [
    "Nolo Sound isn't just a label; it's a prestige showroom for exceptional talent. Founded by industry veterans with over 20 years of experience—ranging from X-Factor production to major film scores—we combine deep musical heritage with a modern, transparent approach.",
    "Backed by international investment and a world-class studio infrastructure, we focus on a select few. No mass production. Just pure, cultivated artistry.",
    "Within NoLo Sound's philosophy, authenticity and timelessness play a central role. The projects are not built to serve current trends, but instead represent a unique sonic world that naturally reflects today's musical landscape while remaining relevant in the long run.",
  ],
  quote: "Quality over\nquantity.\nAlways.",
  owners: [
    {
      name: "Csicsák Norbert",
      role: "FOUNDER · MUSIC PRODUCER · SOUND ENGINEER",
      avatar: "/images/norbi-avatar.png",
      bio: [
        "Two-time Artisjus Award-winning composer and Petőfi Award-winning lyricist with over two decades of experience in Hungarian pop music and audiovisual productions. Long-term collaborations with Zséda, Ildikó Keresztes, Heni Dér, Radics Gigi, Attila Kökény, Charlie, Csaba Vastag, and many more.",
        "Active in television: X-Factor and The Masked Singer. Film and theatre: Pappa Pia, The Toy Maker, Dream Travelers. His work on the film \"A Király\" (about Jimmy Zámbó's life) was awarded a Fonogram Award.",
      ],
    },
    {
      name: "Louis van Balen",
      role: "CO-OWNER · PARTNER · LEGAL & CREATIVE",
      avatar: "/images/lan-avatar.jpg",
      bio: [
        "Holds a Ph.D. in International and Commercial Law. Founder of bands from the 1990s, including Denise and the Beastie Girls and Cherish. Program maker and legal advisor for RTL Luxembourg; advisor at Trans Continental Records. Writer and composer of various songs and film music.",
      ],
    },
  ],
} as const;

// ─── Artists ──────────────────────────────────────────────
export interface Artist {
  name: string;
  tag: string;
  description?: string;
  image: string;
  teaser?: string[];
  track?: {
    name: string;
    duration: string;
  };
  social?: {
    instagram?: string;
    facebook?: string;
  };
}

export const artists: Artist[] = [
  {
    name: "Alexa",
    tag: "",
    image: "/images/artist-alexa.png",
    teaser: [
      "Something new…",
      "Something exciting…",
      "Something special…",
      "Something passionate…",
    ],
  },
];

// ─── Contact ─────────────────────────────────────────────
export const contact = {
  sectionLabel: "GET IN TOUCH",
  heading: "Contact Us",
  description:
    "Interested in collaboration or booking? Reach out to our management team. We are based in the heart of Budapest.",
  details: [
    {
      icon: "MapPin" as const,
      label: "Office / Studio",
      value: "Budapest, Hungary",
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
