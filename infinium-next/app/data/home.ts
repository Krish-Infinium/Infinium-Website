/** Homepage content, taken from the original Infinium website (existing-website/index.html). */

export const heroContent = {
  eyebrow: "Trusted by 700+ brands - Digital Products · AI · Software · Cloud",
  titleStart: "Engineering the Next Generation of Digital",
  titleAccent: "Systems.",
  description:
    "Infinium Solution is a technology partner for ambitious businesses, helping organizations design, build and scale secure digital products, intelligent systems and modern commerce experiences.",
  note: "12+ years · 200+ projects · 10+ team members · 95% client retention",
};

export type Client = { name: string; file: string };

export const clients: Client[] = [
  { name: "AGAPET Technologies", file: "agapet-technologies.png" },
  { name: "AquaKing Enterprise", file: "aqua-king-enterprise.png" },
  { name: "Auto Design Online", file: "auto-design-online.png" },
  { name: "Bless Flowers Double Bay", file: "bless-flowers-double-bay.png" },
  { name: "CloudGuard", file: "cloudguard.jpg" },
  { name: "Data Nectar", file: "data-nectar.png" },
  { name: "The Enterprise Mentor", file: "the-enterprise-mentor.png" },
  { name: "Feder8", file: "feder8.png" },
  { name: "Gen8", file: "gen8.png" },
  { name: "Hariba", file: "hariba.avif" },
  { name: "Navines", file: "navines.png" },
  { name: "Jaguar", file: "jaguar.png" },
  { name: "Jomso", file: "jomso.avif" },
  { name: "JRBN Info Media Pvt. Ltd", file: "jrbn-info-media.png" },
  { name: "ChemHub", file: "chemhub.jpg" },
  { name: "Premium Healthcare", file: "premium-healthcare.png" },
  { name: "Privaan Health", file: "privaan-health.png" },
  { name: "EuroCollab", file: "eurocollab.jpg" },
  { name: "Tata", file: "tata.png" },
  { name: "Satya MHE", file: "satya-mhe.png" },
  { name: "Vibrant Gujarat Global Summit", file: "vibrant-gujarat.png" },
  { name: "City London Centre of Music", file: "city-london-centre-of-music.png" },
];

export type Service = { name: string; description: string; href: string };

export const services: Service[] = [
  {
    name: "Web Development",
    description:
      "Our team understands your concept of the business process by scheduling meetings with the best possible business executives who understand the process.",
    href: "/web-development",
  },
  {
    name: "UI/UX & Product Design",
    description:
      "End-to-end ui/ux & product design capabilities designed around your business goals, delivery needs and growth.",
    href: "/ui-ux-product-design",
  },
  {
    name: "Mobile App Development",
    description:
      "Our team of Mobile Application Developers provides economical solutions by isolating components in an application that hinders development, and solves the problem, with effective and industry standard techniques…",
    href: "/mobile-app-development",
  },
  {
    name: "E-commerce Development",
    description:
      "If you own a business and want to sell products online, our web development team will help you develop an exclusive, result-oriented, and reliable E-Commerce website…",
    href: "/ecommerce-development",
  },
  {
    name: "AI Development & Automation",
    description:
      "Upgrade with next-gen AI solutions. Using machine learning, NLP, and automation, we create data-powered AI applications custom to your business needs…",
    href: "/ai-development",
  },
  {
    name: "360° Digital Marketing",
    description:
      "We are a Branding/Marketing Agency that holds distinguished industry experience in helping brands reach the target audience via Digital and Traditional Marketing Channels…",
    href: "/360-digital-marketing-agency-seo-smm-marketing-services",
  },
  {
    name: "QA & Testing",
    description:
      "Streamline Software Quality Assurance with Advanced Testing Tools and Expertise for Faster, Reliable and Cost-Effective Software Delivery…",
    href: "/qa-testing",
  },
  {
    name: "Dedicated Resources",
    description:
      "Enjoy the brilliant opportunity to save around 40% of the development cost by hiring software developers from us. Now hire brilliant, dedicated resources from us to upgrade your software development capabilities to an all-new level…",
    href: "/hire-dedicated-developers-remote-development-team",
  },
  {
    name: "AWS Cloud & DevOps Services",
    description:
      "Cloud infrastructure, deployment pipelines and operational practices designed for resilience.",
    href: "/aws-cloud-devops",
  },
  {
    name: "Magento Development",
    description: "Magento / Adobe Commerce implementation, customization and integrations.",
    href: "/magento-development",
  },
  {
    name: "Shopify Development",
    description: "Shopify storefronts, custom themes and integrations for modern commerce.",
    href: "/shopify-development",
  },
  {
    name: "Internet of Things (IoT)",
    description:
      "Connected device solutions that transform real-world signals into actionable insights.",
    href: "/internet-of-things",
  },
];

export const whyPoints = [
  {
    title: "AI-First Architecture",
    text: "We identify where AI can become a core capability rather than a bolt-on feature.",
  },
  {
    title: "Outcome-Driven Engineering",
    text: "Product decisions stay connected to measurable customer and business outcomes.",
  },
  {
    title: "Senior-Led Execution",
    text: "Experienced designers and engineers stay close to the work from discovery through launch.",
  },
  {
    title: "Global Scale Readiness",
    text: "Secure, maintainable architecture designed to support growth and operational resilience.",
  },
];

export const industries = [
  { name: "Technology", text: "Software platforms, cloud services and digital transformation." },
  { name: "Healthcare", text: "Secure patient experiences and streamlined healthcare workflows." },
  { name: "Automotive", text: "Digital platforms and connected automotive experiences." },
  { name: "Telecommunications", text: "Customer portals, automation and scalable service systems." },
  { name: "Consulting", text: "Digital tools and websites for professional advisory teams." },
  { name: "Energy", text: "Operational dashboards, IoT and digital monitoring solutions." },
  { name: "FMCG", text: "Digital commerce, supply-chain visibility and brand engagement." },
  { name: "Education", text: "Learning platforms and digital experiences for institutions." },
  { name: "Media", text: "Content platforms, publishing workflows and audience engagement." },
  { name: "Manufacturing", text: "Production workflows, dashboards and automation." },
  { name: "Real Estate", text: "Property websites, lead management and customer portals." },
  { name: "Engineering", text: "Technical applications, integrations and workflow tools." },
  { name: "Retail & eCommerce", text: "Online storefronts, omnichannel commerce and integrations." },
  { name: "Fashion", text: "Digital storefronts and brand-led shopping experiences." },
  { name: "Finance & Fintech", text: "Secure financial platforms and digital customer journeys." },
  { name: "Diamond & Jewelry", text: "Premium catalogs and tailored eCommerce experiences." },
  { name: "Logistics", text: "Shipment visibility, operations and process automation." },
  { name: "Hospitality", text: "Guest experiences, booking tools and digital signage." },
];

export type Testimonial = {
  quote: string;
  name: string;
  place: string;
  website: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Great customer service and very knowledgeable team. The entire Infinium Solution team is a genuine pleasure to work with. I have been working with them for a couple of years now across various projects — including standard informative websites and custom Shopify eCommerce stores. Most recently, they developed our brand website for Privaan Health from scratch and continue to manage it for us. The team always takes the time to provide clear instructions and guidance on new projects and tasks. Communication is their strongest suit — they are excellent at explaining how to implement changes and consistently offer quality, practical recommendations. I trust Infinium Solution completely with our web development needs and will continue to work with them for all future projects.",
    name: "Privaan Health",
    place: "India",
    website: "https://www.privaanhealth.com/",
  },
  {
    quote:
      "Pure joy to work with Infinium Solution. From beginning to end, their team communication, technical knowledge, project management, attention to detail, and support are above expectations. We would not hesitate to use their skills.",
    name: "Orgad Haim Hayak",
    place: "Israel",
    website: "https://www.navines.com/",
  },
  {
    quote:
      "I had a great experience working with Infinium. They provide a wide range of services, including website development, security, performance optimization, and server management. With their extensive experience in the field, Infinium's team is highly skilled and motivated, and their support is exceptional. We consider Infinium Solutions to be one of our most trusted service providers.",
    name: "Bless Flowers Double Bay",
    place: "Australia",
    website: "https://www.blessflowers.com.au/",
  },
];

export const techGroups: { title: string; items: string[] }[] = [
  {
    title: "AI Technologies",
    items: ["OpenAI", "Gemini", "Llama", "LangChain", "Codex", "Vertex AI", "Cloud Vision", "OpenCV", "n8n"],
  },
  { title: "Graphics Design", items: ["Adobe Photoshop", "Adobe Illustrator", "Adobe XD", "Figma"] },
  {
    title: "Frontend Technologies",
    items: ["Angular", "React", "Vue.JS", "HTML5", "JavaScript", "TypeScript"],
  },
  { title: "Backend Technologies", items: ["Node.js", "Python", ".Net", "PHP", "PHP Laravel"] },
  { title: "Mobile Technologies", items: ["iOS", "Android", "React Native", "Flutter", "Xamarin"] },
  { title: "CMS Technologies", items: ["WordPress", "Magento", "Shopify", "Laravel", "WooCommerce"] },
  { title: "Database", items: ["MongoDB", "Redis", "PostgreSQL", "MySQL", "Elasticsearch"] },
  {
    title: "Quality Assurance",
    items: ["JUnit", "Selenium", "Headless UI Testing", "Apache JMeter", "SonarQube"],
  },
  {
    title: "Infra & DevOps",
    items: [
      "AWS",
      "Google Cloud",
      "Azure",
      "CI/CD",
      "Docker",
      "Kubernetes",
      "Custom Linux Deployment",
      "Bamboo",
      "Jira & Bitbucket Integration",
      "Gitlab Integration",
      "Gradle",
      "Jenkins",
      "Appium",
    ],
  },
];

export const insights = [
  {
    category: "Technology",
    title: "How AI Is Transforming Business Operations",
    text: "Practical perspectives on moving from AI experiments to useful business workflows.",
  },
  {
    category: "Product Design",
    title: "The Future of Digital Product Experiences",
    text: "Design principles for building intuitive products around real customer needs.",
  },
  {
    category: "Cloud",
    title: "Why Modern Businesses Are Moving to the Cloud",
    text: "How scalable infrastructure supports speed, resilience and continuous improvement.",
  },
];

/** Industry Recognition cards from existing-website/index.html. */
export const recognitionCards = [
  {
    mark: "DIGITAL ENGINEERING",
    title: "Web & Apps",
    text: "Custom web, mobile and commerce solutions",
  },
  {
    mark: "TECHNOLOGY SERVICES",
    title: "AI & Cloud",
    text: "Automation, integrations and infrastructure",
  },
  {
    mark: "DELIVERY SUPPORT",
    title: "QA & Teams",
    text: "Testing, dedicated resources and ongoing support",
  },
];

/** Frequently Asked Questions from existing-website/index.html ("10 CLEAR ANSWERS"). */
export const homeFaqs = [
  {
    q: "What does Infinium Solution specialize in?",
    a: "Infinium Solution provides digital product engineering across web, mobile, e-commerce, AI, QA, cloud and dedicated engineering teams.",
  },
  {
    q: "Do you work with enterprises and growing businesses?",
    a: "Yes. Projects can range from focused product builds to long-term engineering partnerships and dedicated teams.",
  },
  {
    q: "What industries do you serve?",
    a: "We serve businesses across Technology, Healthcare, Automotive, Telecommunications, Consulting, Energy, FMCG, Education, Media, Manufacturing, Real Estate, Engineering, Retail & eCommerce, Fashion, Finance & Fintech, Diamond & Jewelry, Logistics and Hospitality.",
  },
  {
    q: "What are typical project timelines?",
    a: "Timelines depend on scope, integrations, design requirements and delivery model. We define milestones during discovery.",
  },
  {
    q: "Do you provide post-launch support?",
    a: "Yes. Maintenance, QA, monitoring, optimization and ongoing engineering support can be structured around the product.",
  },
  {
    q: "How do we get started?",
    a: "Send a project brief through the contact form. The team can then discuss requirements, priorities and the right delivery model.",
  },
];

/** Contact details shown on the original homepage's contact section. */
export const contactDetails = {
  person: "Khushali Joshi",
  role: "Co-Founder & Chief Executive Officer",
  phoneLabel: "+91 7874 46 4660",
  phoneHref: "tel:+917874464660",
  linkedin: "https://www.linkedin.com/in/khushvi/",
};
