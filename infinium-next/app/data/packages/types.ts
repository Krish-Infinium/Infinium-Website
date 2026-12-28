/** Data model for the package pages (SEO, SMO and Website Development packages). */

export type PkLink = { label: string; href: string; primary?: boolean };

export type PackageCardData = {
  badge?: string;
  featured: boolean;
  name: string;
  title: string;
  price: string;
  priceUnit: string;
  text: string;
  cta: PkLink;
  groups: { title: string; items: string[] }[];
  foot: string;
};

export type SliderMeta = { slider: string; prev: string; next: string };

export type PackagesBlock =
  | { t: "packages"; items: PackageCardData[] }
  | { t: "scope"; items: { no: string; title: string; text: string }[] }
  | { t: "comparison"; columns: string[]; rows: { text: string; best?: boolean; yes?: boolean }[][] }
  | { t: "platforms"; items: { icon: string; title: string; text: string }[] }
  | { t: "mix"; items: { title: string; text: string; tags: string[] }[] }
  | { t: "tools"; items: string[]; note?: string }
  | { t: "workflow"; items: { n: string; title: string; text: string }[] }
  | ({ t: "related"; items: { visual: string; brand: string; tag: string; title: string; text: string }[] } & SliderMeta)
  | ({ t: "testimonials"; items: { stars: string; quote: string; author: string; meta: string }[] } & SliderMeta)
  | { t: "clients"; slider: string; items: string[] }
  | { t: "faq"; items: { q: string; a: string; open?: boolean }[] };

export type PackagesSection = {
  id?: string;
  tone: "light" | "dark";
  variant?: "tools";
  eyebrow: string;
  title: string;
  intro: string;
  blocks: PackagesBlock[];
};

export type PackagesPage = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    variant: "seo" | "smo";
    eyebrow: string;
    title: string;
    accent: string;
    description: string;
    actions: PkLink[];
    note: string;
    dashboard: {
      headLeft: string;
      headRight: string;
      score: string;
      scoreLabel: string;
      barStyle: "bar" | "social";
      bars: { label: string; value: number; display: string }[];
    };
  };
  sections: PackagesSection[];
  final: { id: string; eyebrow: string; title: string; text: string; cta: PkLink };
};

/* ---------- Website Development Packages ---------- */

export type WebPackageCard = {
  pill: string;
  popular?: string;
  featured: boolean;
  title: string;
  desc: string;
  price: string;
  priceNote: string;
  cta: { label: string; arrow: string; href: string };
  includedTitle: string;
  items: string[];
  meta: { label: string; value: string }[];
};

export type WebPortfolioCase = {
  key: string;
  index: string;
  brand: { main: string; sub: string; br: boolean };
  tag: string;
  title: string;
  support: string;
  tech: string[];
  expandLabel: string;
  detailTitle: string;
  details: { title: string; text: string }[];
  metaLeft: string;
  metaRight: { label: string; href?: string };
};

export type WebServiceOption =
  | { label: string; value: string }
  | { group: string; options: { label: string; value: string }[] };

export type WebPackagesPage = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    pill: string;
    eyebrow: string;
    title: string;
    accent: string;
    description: string;
    actions: { label: string; href: string; secondary: boolean }[];
  };
  packageSections: {
    id: string;
    tone: "light" | "dark";
    eyebrow: string;
    title: string;
    intro: string;
    cards: WebPackageCard[];
  }[];
  tech: {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    items: { name: string; text: string }[];
    notice: { label: string; text: string };
  };
  portfolio: {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    controlsLabel: string;
    prevLabel: string;
    nextLabel: string;
    cases: WebPortfolioCase[];
  };
  support: {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; text: string }[];
  };
  feedback: {
    eyebrow: string;
    title: string;
    intro: string;
    cta: { label: string; href: string };
    hint: string;
    items: { quote: string; name: string; place: string; linkLabel: string; url: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    intro: string;
    cta: { label: string; href: string; originalHref: string };
    items: { q: string; a: string }[];
  };
  contact: {
    id: string;
    eyebrow: string;
    title: string;
    accent: string;
    text: string;
    person: {
      name: string;
      role: string;
      email: string;
      phoneLabel: string;
      phoneHref: string;
      linkedinLabel: string;
      linkedin: string;
    };
    form: {
      serviceOptions: WebServiceOption[];
      submitLabel: string;
      disclaimer: string;
      fields: {
        name: string;
        label: string;
        placeholder: string;
        type: string;
        required: boolean;
        autocomplete: string | null;
      }[];
    };
  };
};
