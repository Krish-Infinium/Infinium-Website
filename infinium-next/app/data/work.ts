/** Projects and case-study content, taken from the original Infinium website. */

export type Product = {
  id: string;
  category: string;
  name: string;
  summary: string;
  features: { title: string; text: string }[];
  ctaLabel: string;
  detailHref: string;
  /** Optional verified external link (e.g. a store listing). */
  external?: { label: string; href: string };
};

export const products: Product[] = [
  {
    id: "digital-signage",
    category: "Digital Signage Platform",
    name: "Infinium Digital Signage",
    summary:
      "Display content beautifully across screens, manage campaigns centrally, and keep messaging consistent across locations.",
    features: [
      { title: "Screen Management", text: "Manage content across multiple displays" },
      { title: "Content Scheduling", text: "Plan and publish campaigns with ease" },
      { title: "Business Displays", text: "Digital menus, promotions and information screens" },
    ],
    ctaLabel: "Request a Demo",
    detailHref: "/infinium-digital-signage",
  },
  {
    id: "meeting-room-booking",
    category: "Workplace Technology",
    name: "Smart Meeting Room Booking App",
    summary:
      "Make meeting rooms easier to discover, reserve and manage with a streamlined workplace booking experience.",
    features: [
      { title: "Ad-hoc Booking", text: "Book available rooms without unnecessary steps" },
      { title: "Calendar & Room Status", text: "View availability and manage meeting schedules" },
      {
        title: "Easy Deployment",
        text: "No external hardware required; simple setup and customization",
      },
    ],
    ctaLabel: "Request a Demo",
    detailHref: "/smart-meeting-room-booking-app",
    external: {
      label: "View on Google Play",
      href: "https://play.google.com/store/apps/details?id=de.smacsoftwares.smacmeetingroom&hl=en_AU",
    },
  },
  {
    id: "hiring-recruitment",
    category: "Talent Solutions",
    name: "Hiring & Recruitment Solutions",
    summary:
      "Find the right people for your team with recruitment support, technical hiring and flexible staffing solutions.",
    features: [
      { title: "Talent Sourcing", text: "Identify candidates aligned with your needs" },
      { title: "Technical Recruitment", text: "Support for specialized technology roles" },
      { title: "Dedicated Resources", text: "Flexible staffing for evolving project needs" },
    ],
    ctaLabel: "Discuss Hiring",
    detailHref: "/hiring-recruitment-solutions",
  },
];

export const categories = [
  "Web Development",
  "Mobile App Development",
  "E-commerce",
  "Other Projects",
] as const;

export type Category = (typeof categories)[number];

export type CaseStudy = {
  number: string;
  /** URL segment: /case-studies/<slug> */
  slug: string;
  /** Categories follow the original site's filters. "Other Projects" = category not yet verified. */
  categories: Category[];
  /** Client logo from the original site, when one exists. */
  logo?: { src: string; alt: string };
  /*
   * Optional sections. The original site has no source content for these, so
   * they are left empty and the page omits them. Fill in only verified information.
   */
  challenge?: string;
  challenges?: string[];
  results?: string[];
  techStack?: { category: string; value: string }[];
  solutionHighlights?: { title: string; intro?: string; points: string[] }[];
  /** Only images that Infinium has confirmed it may publish. */
  gallery?: { src: string; alt: string }[];
  client: string;
  sector: string;
  title: string;
  summary: string;
  tags: string[];
  scopeTitle: string;
  scope: { title: string; text: string }[];
  website?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    number: "01",
    slug: "sitorah-lifecare",
    categories: ["Other Projects"],
    client: "Sitorah Lifecare",
    sector: "Pharma · B2B · Healthcare",
    title: "Brand 360 & Digital Healthcare Experience",
    summary:
      "We built Sitorah Lifecare's digital and brand presence from the ground up — from logo and corporate identity design to website design, development, service management, and ongoing digital marketing and social media management.",
    tags: ["Figma", "WordPress", "UI/UX", "Brand Identity", "Digital Marketing", "Social Media"],
    scopeTitle: "Brand 360 & Digital Presence",
    scope: [
      {
        title: "Brand Identity",
        text: "Designed the Sitorah Lifecare logo, letterhead, visiting card and core visual identity.",
      },
      {
        title: "Website Design",
        text: "Created the website experience and interface design in Figma with a healthcare-focused visual system.",
      },
      {
        title: "WordPress Development",
        text: "Developed the responsive website in WordPress with a maintainable content structure.",
      },
      {
        title: "Service Management",
        text: "Implemented and manage the website's service and content presentation.",
      },
      {
        title: "Digital Marketing",
        text: "Ongoing website digital marketing support to strengthen the brand's online presence.",
      },
      {
        title: "Social Media Management",
        text: "Ongoing social media management and digital presence support handled by Infinium Solution.",
      },
    ],
  },
  {
    number: "02",
    slug: "premium-healthcare-mauritius",
    categories: ["Other Projects"],
    logo: { src: "/images/clients/premium-healthcare.png", alt: "Premium Healthcare logo" },
    client: "Premium Healthcare",
    sector: "Pharma · B2B · Healthcare · Mauritius",
    title: "Premium Healthcare Mauritius",
    summary:
      "Building Premium Healthcare LTD's digital presence from scratch with a modern Laravel platform and Brand 360 digital marketing services.",
    tags: ["Laravel 12", "HTML", "Bootstrap", "MySQL"],
    scopeTitle: "Digital Presence & Brand 360",
    scope: [
      {
        title: "Website Development",
        text: "Designed and developed the Premium Healthcare LTD website from scratch with a tailored digital experience.",
      },
      {
        title: "Laravel 12",
        text: "Built on Laravel 12 with a structured and maintainable application architecture.",
      },
      {
        title: "Frontend Experience",
        text: "Responsive HTML and Bootstrap implementation for a consistent experience across devices.",
      },
      {
        title: "MySQL Database",
        text: "Implemented MySQL for reliable application data management and structured content.",
      },
      {
        title: "Brand 360 Services",
        text: "Delivered end-to-end digital marketing services to support the brand beyond the website.",
      },
      {
        title: "Digital Growth Support",
        text: "Ongoing digital support and optimization focused on strengthening the brand's online presence.",
      },
    ],
    website: "https://www.premiumhcare.com/",
  },
  {
    number: "03",
    slug: "plusgold",
    categories: ["Web Development", "Mobile App Development"],
    client: "Plus Gold",
    sector: "Bullion · B2B · Fintech · Digital Gold",
    title: "Digital Gold Platform & Mobile App Modernization",
    summary:
      "Plus Gold is a digital gold investment platform that enables users to purchase eGold and enroll in Gold SIP plans. Following a change in gold provider and a broader platform transition, the project required significant business logic updates, payment infrastructure changes, and a complete AWS modernization effort.",
    tags: ["Python", "HTML", "React.js (Next.js)", "Flutter", "Python (RESTful APIs)", "AWS", "CI/CD"],
    techStack: [
      { category: "Web Application", value: "Python, HTML, React.js (Next.js)" },
      { category: "Mobile Application", value: "Flutter" },
      { category: "Backend & APIs", value: "Python (RESTful APIs)" },
      { category: "Cloud & Infrastructure", value: "AWS" },
      { category: "Environments", value: "Staging and Production on AWS" },
    ],
    challenges: [
      "Migration of live gold rate integrations.",
      "Payment gateway and SIP mandate transition.",
      "Complex gold bifurcation and accounting logic.",
      "Authentication and user migration during the platform takeover.",
      "AWS server migration and infrastructure upgrade.",
    ],
    scopeTitle: "Solution Highlights",
    scope: [
      {
        title: "Live Gold Rate Migration",
        text: "Transitioned from Augmont APIs to the Amrapali Gujarat live rate system with provider-aware rate rendering.",
      },
      {
        title: "Gold Ledger Bifurcation",
        text: "Dual-ledger accounting separating legacy Augmont sell-first holdings from Amrapali inventory and post-migration purchases.",
      },
      {
        title: "UPI Mandate & Payment Migration",
        text: "Migrated recurring SIP mandates to Cashfree with preserved history, reconciliation, and zero plan disruption.",
      },
      {
        title: "User Management & Security",
        text: "Resolved transition authentication conflicts and executed secure user migration with uninterrupted access.",
      },
      {
        title: "AWS Modernization",
        text: "Migrated AWS infrastructure, hardened security and access policies, and implemented staging/production CI/CD pipelines.",
      },
    ],
    solutionHighlights: [
      {
        title: "Live Gold Rate Migration",
        points: [
          "Transitioned from Augmont APIs to the Amrapali Gujarat live rate system.",
          "Implemented provider-aware rate rendering to ensure users see the appropriate live gold prices.",
        ],
      },
      {
        title: "Gold Ledger Bifurcation",
        intro:
          "A dual-ledger architecture was designed to maintain complete transparency and accounting accuracy:",
        points: [
          "Legacy users can transact only with their existing Augmont holdings, which must be sold first.",
          "New users purchase exclusively from Amrapali inventory.",
          "Existing users making new purchases after migration have those purchases recorded under the new provider while retaining historical holdings separately.",
        ],
      },
      {
        title: "UPI Mandate & Payment Migration",
        points: [
          "Migrated recurring SIP mandates to Cashfree with no disruption to active plans.",
          "Preserved mandate history and ensured accurate reconciliation of payment and scheme data.",
          "Updated transaction flows and retired legacy payment integrations while maintaining consistency.",
        ],
      },
      {
        title: "User Management & Security",
        points: [
          "Resolved authentication conflicts arising from the transition.",
          "Performed secure user migration with uninterrupted access and strong data integrity controls.",
        ],
      },
      {
        title: "AWS Modernization",
        points: [
          "Migrated and restructured the AWS infrastructure.",
          "Enhanced security and access policies.",
          "Implemented CI/CD pipelines for reliable staging and production deployments.",
        ],
      },
    ],
    results: [
      "The platform was successfully stabilized and relaunched, enabling both legacy and new customers to continue investing seamlessly. Enhanced dashboards now provide real-time visibility into gold holdings, SIP status, and provider-specific asset information, resulting in a transparent and reliable investment experience.",
    ],
    website: "https://www.plusgold.in/",
  },
  {
    number: "04",
    slug: "jomso",
    categories: ["E-commerce"],
    logo: { src: "/images/clients/jomso.avif", alt: "Jomso logo" },
    client: "Jomso",
    sector: "Fashion · B2C · E-commerce",
    title: "Magento 2 → Shopify E-commerce Migration",
    summary:
      "Migrating Jomso's e-commerce platform from Magento 2 to Shopify, with comprehensive Shopify product migration, storefront customization, and a streamlined shopping experience for international fashion customers.",
    tags: ["Magento 2", "Shopify", "Shopify Product Migration", "Liquid", "HTML5", "CSS3", "JavaScript"],
    scopeTitle: "Magento 2 to Shopify Migration & Customization",
    scope: [
      {
        title: "Magento 2 → Shopify Migration",
        text: "Transitioned the e-commerce platform from Magento 2 to Shopify with a structured migration approach.",
      },
      {
        title: "Shopify Product Migration",
        text: "Migrated product information and catalog structure into Shopify for a clean, manageable storefront.",
      },
      {
        title: "Product & Category Structuring",
        text: "Organized products, collections and category presentation for a streamlined shopping journey.",
      },
      {
        title: "Shopify Customization",
        text: "Customized the Shopify storefront and theme experience around Jomso's brand and e-commerce requirements.",
      },
      {
        title: "UI/UX Implementation",
        text: "Implemented a responsive storefront experience focused on usability across desktop and mobile devices.",
      },
      {
        title: "SEO & Performance",
        text: "Supported URL migration, search-friendly storefront structure and performance-focused implementation.",
      },
    ],
    website: "https://jomso.com/",
  },
  {
    number: "05",
    slug: "bless-flowers",
    categories: ["E-commerce"],
    logo: { src: "/images/clients/bless-flowers-double-bay.png", alt: "Bless Flowers Double Bay logo" },
    client: "Bless Flowers",
    sector: "Australia · E-commerce · Shopify",
    title: "Shopify Website Redesign & Custom Product Experience",
    summary:
      "Redesigned Bless Flowers Double Bay's website on Shopify and created a customized product page experience based on the client's specific requirements.",
    tags: ["Shopify", "E-commerce", "Website Redesign", "Custom Product Page"],
    scopeTitle: "Shopify Redesign & Custom Product Page",
    scope: [
      {
        title: "Shopify Website Redesign",
        text: "Redesigned the Bless Flowers Double Bay website on Shopify with a refreshed e-commerce experience.",
      },
      {
        title: "Custom Product Page",
        text: "Created and customized the product page experience around the client's specific requirements.",
      },
      {
        title: "Requirement-Led Experience",
        text: "Translated the client's product and shopping requirements into a focused storefront experience.",
      },
      {
        title: "E-commerce Presentation",
        text: "Improved the presentation of products and key shopping information within the Shopify storefront.",
      },
    ],
    website: "https://www.blessflowers.com.au/",
  },
  {
    number: "06",
    slug: "data-nectar",
    categories: ["Web Development"],
    logo: { src: "/images/clients/data-nectar.png", alt: "Data Nectar logo" },
    client: "Data Nectar",
    sector: "Data & AI · Technology · Enterprise",
    title: "Static HTML → Fully Managed WordPress Migration",
    summary:
      "Migrating Data Nectar's static HTML website to a fully structured WordPress platform, creating a flexible, scalable and easy-to-manage website while preserving the existing brand experience and content.",
    tags: ["HTML", "WordPress", "Custom Development", "Migration", "Responsive UI", "CMS"],
    scopeTitle: "HTML to WordPress Website Migration",
    scope: [
      {
        title: "Static HTML Migration",
        text: "Converted the existing static HTML website into a structured WordPress implementation.",
      },
      {
        title: "Custom WordPress Development",
        text: "Built the WordPress experience around Data Nectar's existing content, brand and website requirements.",
      },
      {
        title: "Content Migration",
        text: "Moved and structured the existing website content within the new WordPress CMS.",
      },
      {
        title: "Responsive Implementation",
        text: "Implemented a responsive website experience across desktop, tablet and mobile devices.",
      },
      {
        title: "CMS Integration",
        text: "Enabled a flexible WordPress content management workflow for ongoing website updates.",
      },
      {
        title: "Performance & SEO",
        text: "Focused on maintainable implementation, performance and an SEO-friendly website structure.",
      },
    ],
    website: "https://data-nectar.com/",
  },
];

export type WebProject = {
  name: string;
  region: string;
  description: string;
  website: string;
  logo: string;
  logoAlt: string;
};

/** Additional website projects listed on the original Case Studies page. */
export const webProjects: WebProject[] = [
  {
    name: "Feder8",
    region: "United Kingdom",
    description: "Website development and ongoing maintenance.",
    website: "https://feder8.com/",
    logo: "/images/clients/feder8.png",
    logoAlt: "Feder8 logo",
  },
  {
    name: "EuroCollab GmbH",
    region: "Germany",
    description: "Website development and ongoing maintenance.",
    website: "https://eurocollab.com/",
    logo: "/images/clients/eurocollab.jpg",
    logoAlt: "EuroCollab logo",
  },
  {
    name: "The Enterprise Mentor",
    region: "United Kingdom",
    description: "Website development and ongoing maintenance.",
    website: "https://theenterprisementor.com/",
    logo: "/images/clients/the-enterprise-mentor.png",
    logoAlt: "The Enterprise Mentor logo",
  },
  {
    name: "Auto Design Online",
    region: "India & Germany",
    description: "Website development and ongoing maintenance.",
    website: "https://www.auto-design-online.com/",
    logo: "/images/clients/auto-design-online.png",
    logoAlt: "Auto Design Online logo",
  },
];

/* ------------------------------------------------------------------ */
/* Case-study library (cards on /case-studies)                         */
/* ------------------------------------------------------------------ */

export type LibraryEntry = {
  id: string;
  name: string;
  sector: string;
  title?: string;
  summary: string;
  tags: string[];
  categories: Category[];
  logo?: { src: string; alt: string };
  /** Internal page for this entry (only set where the page exists). */
  detailHref?: string;
  website?: string;
  extraLink?: { label: string; href: string };
};

const detailedEntries: LibraryEntry[] = caseStudies.map((study) => ({
  id: study.slug,
  name: study.client,
  sector: study.sector,
  title: study.title,
  summary: study.summary,
  tags: study.tags,
  categories: study.categories,
  logo: study.logo,
  detailHref: `/case-studies/${study.slug}`,
  website: study.website,
}));

const meetingRoomEntry: LibraryEntry = {
  id: "smart-meeting-room-booking-app",
  name: "Smart Meeting Room Booking App",
  sector: "Infinium Solution Product · Android",
  summary:
    "An Android app developed by Infinium Solution to help workplace teams find meeting rooms, check availability, and book shared spaces.",
  tags: [],
  categories: ["Mobile App Development"],
  detailHref: "/smart-meeting-room-booking-app",
  extraLink: {
    label: "View on Google Play",
    href: "https://play.google.com/store/apps/details?id=de.smacsoftwares.smacmeetingroom&hl=en_AU",
  },
};

const webEntries: LibraryEntry[] = webProjects.map((project) => ({
  id: project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name: project.name,
  sector: `Web Development · ${project.region}`,
  summary: project.description,
  tags: [],
  categories: ["Web Development"],
  logo: { src: project.logo, alt: project.logoAlt },
  website: project.website,
}));

const shopifyNote = "A Shopify project from Infinium Solution’s portfolio.";

const shopifyLibraryEntries: LibraryEntry[] = [
  { id: "zatki", name: "Zatki", sector: "Ethnic Fashion", website: "https://zatki.com/" },
  { id: "koshertop", name: "Koshertop", sector: "Food & Beauty", website: "https://koshertop.com/" },
  { id: "capetown", name: "Capetown", sector: "Fashion & Apparel", website: "https://capetown.co.in/" },
].map((item) => ({
  ...item,
  summary: shopifyNote,
  tags: ["Shopify"],
  categories: ["E-commerce"] as Category[],
}));

/** Order: the six detailed case studies first, then the original library's remaining cards. */
export const libraryEntries: LibraryEntry[] = [
  ...detailedEntries,
  meetingRoomEntry,
  ...webEntries,
  ...shopifyLibraryEntries,
];

/**
 * Shopify stores listed on the original Shopify Development page. The original
 * gives only a name, sector and link for each, so they are shown as simple cards.
 */
export type ShopifyProject = {
  name: string;
  sector: string;
  note: string;
  website: string;
};

export const additionalShopifyProjects: ShopifyProject[] = [
  {
    name: "Falguni Food",
    sector: "B2B · Food & Snacks",
    note: "A Shopify project from Infinium Solution’s B2B portfolio.",
    website: "https://falgunifood.com/",
  },
  {
    name: "Frutzy",
    sector: "B2B · Fruit Snacks",
    note: "A Shopify project from Infinium Solution’s B2B portfolio.",
    website: "https://frutzy.in/",
  },
  {
    name: "Ramsport",
    sector: "B2B · Sports & Lifestyle",
    note: "A Shopify project from Infinium Solution’s B2B portfolio.",
    website: "https://www.ramsport.co.il/",
  },
  {
    name: "Athletis",
    sector: "B2B · Sports",
    note: "A Shopify project from Infinium Solution’s B2B portfolio.",
    website: "https://www.athletis.co.il/",
  },
];

/** Featured live project card highlighted in Projects / Solutions listings. */
export const plannedProjects = [
  {
    id: "plus-gold",
    name: "Plus Gold",
    category: "Fintech · Digital Gold",
    summary:
      "Digital gold investment platform for eGold purchases and Gold SIP plans, modernized with Cashfree SIP mandates, dual-ledger accounting, and AWS CI/CD.",
    href: "/case-studies/plusgold",
  },
];
