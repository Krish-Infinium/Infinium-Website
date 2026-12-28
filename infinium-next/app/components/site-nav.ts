/**
 * Routes that exist in this Next.js app. Links to any other internal route are
 * rendered as "coming soon" (see NavItem) so unmigrated pages are never
 * presented as finished. Add a path here when its page is migrated.
 */
export const implementedPaths: readonly string[] = [
  "/",
  "/about",
  "/projects",
  "/solutions",
  "/case-studies",
  "/clients",
  "/contact",
  "/privacy-policy",
  "/career",
  "/case-studies/sitorah-lifecare",
  "/case-studies/premium-healthcare-mauritius",
  "/case-studies/plusgold",
  "/case-studies/jomso",
  "/case-studies/bless-flowers",
  "/case-studies/data-nectar",
  "/infinium-digital-signage",
  "/smart-meeting-room-booking-app",
  "/hiring-recruitment-solutions",
  "/services",
  "/web-development",
  "/ui-ux-product-design",
  "/mobile-app-development",
  "/ecommerce-development",
  "/ai-automation",
  "/360-digital-marketing-agency-seo-smm-marketing-services",
  "/qa-testing",
  "/hire-dedicated-developers-remote-development-team",
  "/aws-cloud-devops",
  "/magento-development",
  "/shopify-development",
  "/internet-of-things",
  "/marketplace-management-packages",
  "/seo-packages",
  "/smo-packages",
  "/website-development-packages",
  // Day 7+ (service pages migrated with tools/convert.py)
  "/agentic-ai-development",
  "/ai-agent-development",
  "/ai-chatbot-development",
  "/ai-development",
  "/ai-workflow-automation",
  "/aiops-development",
  "/amazon-product-listing-catalogue-services",
  "/amazon-seller-account-management-services",
  "/artificial-intelligence-deployment",
  "/chatgpt-integration",
  "/ecommerce-account-management-services",
  "/ecommerce-product-listing-services",
  "/etsy-account-management-services",
  "/flipkart-account-management-services",
  "/generative-ai-consulting",
  "/generative-ai-development",
  "/generative-ai-integration",
  "/large-language-model-integration",
  "/meesho-account-management-services",
  "/multimodal-ai-development",
  "/prompt-engineering",
  "/shopify-store-management-services",
];

export function isLive(href: string): boolean {
  if (!href.startsWith("/")) return true;
  const path = href.split("#")[0].split("?")[0] || "/";
  return implementedPaths.includes(path);
}

/* Anchors on the homepage, used until dedicated pages are migrated. */
export const contactHref = "/contact";
export const servicesHubHref = "/services";
export const aiHubHref = "/ai-development";

export type NavLink = {
  label: string;
  href: string;
  /** Text for the non-clickable badge when the page does not exist yet. Defaults to "Soon". */
  badge?: string;
};

export type NavGroup = {
  id: string;
  title: string;
  links: NavLink[];
};

export const serviceGroups: NavGroup[] = [
  {
    id: "web-experience",
    title: "Web & Experience",
    links: [
      { label: "Web Development", href: "/web-development" },
      { label: "UI/UX & Product Design", href: "/ui-ux-product-design" },
      { label: "Mobile App Development", href: "/mobile-app-development" },
    ],
  },
  {
    id: "commerce",
    title: "Commerce",
    links: [
      { label: "E-commerce Development", href: "/ecommerce-development" },
      { label: "Magento Development", href: "/magento-development" },
      { label: "Shopify Development", href: "/shopify-development" },
    ],
  },
  {
    id: "intelligence-growth",
    title: "Intelligence & Growth",
    links: [
      {
        label: "360° Digital Marketing",
        href: "/360-digital-marketing-agency-seo-smm-marketing-services",
      },
      { label: "Internet of Things (IoT)", href: "/internet-of-things" },
    ],
  },
  {
    id: "cloud-delivery",
    title: "Cloud & Delivery",
    links: [
      { label: "AWS Cloud & DevOps", href: "/aws-cloud-devops" },
      { label: "QA & Testing", href: "/qa-testing" },
      {
        label: "Dedicated Resources",
        href: "/hire-dedicated-developers-remote-development-team",
      },
    ],
  },
];

export const marketplaceLinks: NavLink[] = [
  {
    label: "Amazon Seller Account Management",
    href: "/amazon-seller-account-management-services",
  },
  {
    label: "Flipkart Account Management",
    href: "/flipkart-account-management-services",
  },
  {
    label: "Meesho Account Management",
    href: "/meesho-account-management-services",
  },
  {
    label: "Shopify Store Management",
    href: "/shopify-store-management-services",
  },
  {
    label: "Amazon Product Listing & Catalogue",
    href: "/amazon-product-listing-catalogue-services",
  },
  {
    label: "Etsy Account Management",
    href: "/etsy-account-management-services",
  },
  {
    label: "E-commerce Product Listing",
    href: "/ecommerce-product-listing-services",
  },
  {
    label: "E-commerce Account Management",
    href: "/ecommerce-account-management-services",
  },
  { label: "Marketplace Management Packages", href: "/marketplace-management-packages" },
  { label: "GeM Services", href: "/gem-services" },
];

export const aiGroups: NavGroup[] = [
  {
    id: "generative-ai",
    title: "Generative AI",
    links: [
      { label: "Generative AI Development", href: "/generative-ai-development" },
      { label: "Generative AI Consulting", href: "/generative-ai-consulting" },
      { label: "Generative AI Integration", href: "/generative-ai-integration" },
      { label: "Multimodal AI Development", href: "/multimodal-ai-development" },
      { label: "Prompt Engineering", href: "/prompt-engineering" },
      { label: "AI Chatbot Development", href: "/ai-chatbot-development" },
      {
        label: "Large Language Model Integration",
        href: "/large-language-model-integration",
      },
    ],
  },
  {
    id: "agentic-ai",
    title: "Agentic AI",
    links: [
      { label: "AI Workflow Automation", href: "/ai-workflow-automation" },
      { label: "AI Agent Development", href: "/ai-agent-development" },
      { label: "Agentic AI Development", href: "/agentic-ai-development" },
    ],
  },
  {
    id: "ai-engineering",
    title: "AI Engineering & Integration",
    links: [
      { label: "AIOps Development", href: "/aiops-development" },
      { label: "AI Development", href: "/ai-development" },
      { label: "AI Deployment", href: "/artificial-intelligence-deployment" },
      { label: "ChatGPT Integration", href: "/chatgpt-integration" },
    ],
  },
];

export const footerServiceLinks: NavLink[] = [
  { label: "All Services", href: "/services" },
  { label: "Web Development", href: "/web-development" },
  { label: "E-commerce Development", href: "/ecommerce-development" },
  { label: "Mobile App Development", href: "/mobile-app-development" },
  {
    label: "360° Digital Marketing",
    href: "/360-digital-marketing-agency-seo-smm-marketing-services",
  },
  { label: "QA & Testing", href: "/qa-testing" },
  {
    label: "Dedicated Resources",
    href: "/hire-dedicated-developers-remote-development-team",
  },
  { label: "UI/UX & Product Design", href: "/ui-ux-product-design" },
  { label: "AWS Cloud & DevOps", href: "/aws-cloud-devops" },
  { label: "Magento Development", href: "/magento-development" },
  { label: "Shopify Development", href: "/shopify-development" },
  { label: "Internet of Things (IoT)", href: "/internet-of-things" },
  { label: "Website Development Packages", href: "/website-development-packages" },
  { label: "SEO Packages", href: "/seo-packages" },
  { label: "SMO Packages", href: "/smo-packages" },
];

export const footerAiLinks: NavLink[] = [
  { label: "Generative AI", href: "/generative-ai-development" },
  { label: "AI Chatbots", href: "/ai-chatbot-development" },
  { label: "AI Agents", href: "/ai-agent-development" },
  { label: "Workflow Automation", href: "/ai-workflow-automation" },
  { label: "AI Integration", href: "/generative-ai-integration" },
  { label: "View All AI Services", href: "/ai-development" },
];

export const companyLinks: NavLink[] = [
  { label: "Why Us", href: "/#why" },
  { label: "About Us", href: "/about" },
  { label: "Career", href: "/career" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Clients", href: "/clients" },
  { label: "Insights", href: "/#insights" },
  { label: "Contact", href: contactHref },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export const projectLinks: NavLink[] = [
  { label: "All Projects", href: "/projects" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Hiring & Recruitment", href: "/hiring-recruitment-solutions" },
  { label: "Digital Signage", href: "/infinium-digital-signage" },
  { label: "Smart Meeting Room Booking", href: "/smart-meeting-room-booking-app" },
  { label: "Plus Gold", href: "/case-studies/plusgold" },
];

export const offices = [
  {
    index: "01",
    country: "India",
    city: "Ahmedabad",
    lines: [
      "Link Complex, NR. Seventh Parisar,",
      "OPP. Shree Vishnudhara Gardens",
      "Gota, Ahmedabad, Gujarat 382481",
    ],
    phones: [
      { label: "+91 9408 856030", href: "tel:+919408856030" },
      { label: "+91 7874 464660", href: "tel:+917874464660" },
    ],
  },
  {
    index: "02",
    country: "United Kingdom",
    city: "Aylesbury, London",
    lines: ["2, Mitcham Walk, Aylesbury,", "HP19 9HF, London,", "United Kingdom"],
    phones: [
      { label: "+44 7767 934158", href: "tel:+447767934158" },
      { label: "+44 7361 579602", href: "tel:+447361579602" },
    ],
  },
  {
    index: "03",
    country: "Germany",
    city: "Esslingen am Neckar",
    lines: ["Zollhausweg 57,", "73734, Esslingen am Neckar,", "Deutschland."],
    phones: [{ label: "+49 176 32459936", href: "tel:+4917632459936" }],
  },
] as const;

export const companyEmail = "info@infinium-solution.com";

export const socialLinks = [
  {
    label: "Infinium Solution on Facebook",
    href: "https://www.facebook.com/infiniumsolution",
  },
  {
    label: "Infinium Solution on Instagram",
    href: "https://www.instagram.com/infiniumsolution/",
  },
  {
    label: "Infinium Solution on LinkedIn",
    href: "https://www.linkedin.com/company/infiniumsolution/",
  },
] as const;
