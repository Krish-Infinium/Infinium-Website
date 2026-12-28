
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./about.module.css";
import { contactHref } from "../components/site-nav";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Infinium Solution brings technology, creativity and engineering together to help ambitious businesses build, modernize and grow.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Infinium Solution",
    description:
      "Infinium Solution brings technology, creativity and engineering together to help ambitious businesses build, modernize and grow.",
    url: "/about",
    type: "website",
  },
};

const team = [
  ["Khushali Joshi", "Co Founder & Chief Executive Officer", "Khushali"],
  ["Mantra Bhatt", "Co Founder & CTO", "Mantra"],
  ["Vivek Bhatt", "Vice President - Client Success Manager", "Vivek"],
  ["Abhishekh Kumar", "Vice President - Sales Operations Head", "Abhishekh"],
  ["Dixit Chauhan", "Creative Head", "Dixit"],
  ["Tamannaah Dave", "Business Development Executive", "Tamannaah"],
  ["VR Patel", "Team Lead - Full Stack Developer", "VR"],
  ["Nilesh Chauhan", "Strategic Adviser", "Nilesh"],
  ["Riya Trivedi", "Customer Support Executive", "Riya"],
];

const impact = [
  ["12+", "Years of digital experience"],
  ["95%", "Customer retention"],
  ["60%", "Clients referred us"],
  ["100+", "Satisfied clients"],
  ["4+", "Years average client association"],
  ["10+", "Countries reached"],
];

const reasons = [
  ["01", "Business-first thinking", "Technology aligned with business objectives, users and measurable outcomes."],
  ["02", "End-to-end capability", "Design, engineering, QA, cloud, marketing and support in one connected team."],
  ["03", "Modern technology", "AI, cloud, web, mobile, e-commerce, data and DevOps capabilities for modern businesses."],
  ["04", "Long-term partnership", "Ongoing maintenance, improvements, optimization and technical support after launch."],
];

const process = [
  ["01", "Understand", "Business goals, users, current technology and opportunities come first."],
  ["02", "Design", "We shape the experience, architecture and delivery direction before development."],
  ["03", "Build & Validate", "Engineering and QA work together to deliver reliable, scalable products."],
  ["04", "Launch & Grow", "Deployment, optimization, marketing and support continue after launch."],
];

const capabilities = [
  ["Web Development", "Corporate websites, custom applications, WordPress, responsive UI, integrations and optimization."],
  ["UI/UX & Product Design", "UX research, wireframes, prototypes, design systems, web/mobile UI and conversion improvements."],
  ["Mobile App Development", "iOS, Android, React Native, Flutter, API integration, store deployment and support."],
  ["E-commerce Solutions", "Magento, Adobe Commerce, Shopify, WooCommerce, migration, customization and integrations."],
  ["AI Development & Automation", "AI assistants, LLM integrations, OpenAI, Gemini, n8n and AI-powered product features."],
  ["Digital Marketing", "SEO, search visibility, content, campaigns, landing pages, analytics and optimization."],
  ["QA & Testing", "Functional, regression, automation, performance, security and release validation."],
  ["Dedicated Resources", "Developers, designers, mobile specialists, QA and DevOps for flexible engagement."],
];

const projects = [
  {
    number: "01",
    name: "Sitorah Lifecare",
    category: "Healthcare · Brand 360",
    title: "Brand 360 & Digital Healthcare Experience",
    description: "Built Sitorah Lifecare's digital and brand presence through logo and corporate identity design, website design and development, service management, digital marketing and social media management.",
    technologies: ["Figma", "WordPress", "UI/UX", "Brand Identity", "Digital Marketing"],
  },
  {
    number: "02",
    name: "Premium Healthcare Mauritius",
    category: "Healthcare · Mauritius",
    title: "Digital Presence & Brand 360",
    description: "Built Premium Healthcare LTD's digital presence from scratch with a modern Laravel platform and digital marketing services.",
    technologies: ["Laravel 12", "HTML", "Bootstrap", "MySQL"],
  },
  {
    number: "03",
    name: "Plus Gold Bullion",
    category: "Fintech · Digital Gold",
    title: "Digital Gold Platform Engineering & Migration",
    description: "Worked on provider migration, payment modernization, gold ledger management, user migration and AWS infrastructure transformation.",
    technologies: ["Python", "Next.js", "React", "Flutter", "REST API", "AWS"],
  },
  {
    number: "04",
    name: "Jomso",
    category: "Fashion · E-commerce",
    title: "Magento 2 to Shopify Migration",
    description: "Migrated the e-commerce platform from Magento 2 to Shopify, including product migration, storefront customization and a streamlined shopping experience.",
    technologies: ["Magento 2", "Shopify", "Liquid", "HTML5", "CSS3", "JavaScript"],
  },
  {
    number: "05",
    name: "Data Nectar",
    category: "Technology · Enterprise",
    title: "Static HTML to WordPress Migration",
    description: "Migrated a static HTML website to a structured WordPress platform with content migration, responsive implementation and a manageable CMS.",
    technologies: ["HTML", "WordPress", "Custom Development", "CMS", "Responsive UI"],
  },
];

const technologies = [
  ["AI Technologies", "OpenAI", "Gemini", "Llama", "LangChain", "Vertex AI", "OpenCV", "n8n"],
  ["Graphics Design", "Adobe Photoshop", "Adobe Illustrator", "Adobe XD", "Figma"],
  ["Frontend", "Angular", "React", "Vue.js", "HTML5", "JavaScript", "TypeScript"],
  ["Backend", "Node.js", "Python", ".NET", "PHP", "Laravel"],
  ["Mobile", "iOS", "Android", "React Native", "Flutter", "Xamarin"],
  ["CMS", "WordPress", "Magento", "Shopify", "WooCommerce"],
  ["Database", "MongoDB", "Redis", "PostgreSQL", "MySQL", "Elasticsearch"],
  ["QA & DevOps", "Selenium", "JMeter", "SonarQube", "AWS", "Azure", "Docker", "Kubernetes", "Jenkins"],
];

const testimonials = [
  {
    quote: "Great customer service and very knowledgeable team. The entire Infinium Solution team is a genuine pleasure to work with. Communication is their strongest suit.",
    client: "Privaan Health",
    location: "India",
  },
  {
    quote: "Pure joy to work with Infinium Solution. From beginning to end, their team communication, technical knowledge, project management, attention to detail, and support are above expectations.",
    client: "Orgad Haim Hayak",
    location: "Israel",
  },
  {
    quote: "They provide a wide range of services, including website development, security, performance optimization, and server management. Their support is exceptional.",
    client: "Bless Flowers",
    location: "Double Bay, Australia",
  },
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">About Us</span>
      </nav>

      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>About Infinium Solution</span>
          <h1>We build digital experiences that move businesses forward.</h1>
          <p>
            Technology, creativity and engineering working together to help
            ambitious businesses build, modernize and grow.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryButton} href={contactHref}>Start a Project ↗</Link>
            <a className={styles.secondaryButton} href="#story">Discover Infinium ↓</a>
          </div>
        </div>
      </section>

      <section className={styles.lightSection} id="story">
        <div className={styles.container}>
          <span className={styles.eyebrow}>Our Story</span>
          <h2>One technology partner. From idea to long-term growth.</h2>
          <div className={styles.storyGrid}>
            <p className={styles.bigText}>
              Digital products should solve business problems — not simply look good.
            </p>
            <div>
              <p>
                Infinium Solution combines product thinking, user experience
                and engineering depth across web, mobile, e-commerce, AI, QA,
                cloud infrastructure and digital growth.
              </p>
              <p>
                Our role continues beyond launch through maintenance,
                optimization and long-term technical support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.darkSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Our People</span>
          <h2>Meet the people behind Infinium Solution.</h2>
          <p className={styles.sectionLead}>
            A multidisciplinary team bringing business, technology, creative
            and project expertise together.
          </p>
          <div className={styles.teamGrid}>
            {team.map(([name, role, initials]) => (
              <article className={styles.personCard} key={name}>
                <div className={styles.personPhoto} aria-label={`${name} photo placeholder`}>
                  {initials}
                </div>
                <h3>{name}</h3>
                <p>{role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.lightSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Infinium Impact</span>
          <h2>A global delivery mindset, built around practical execution.</h2>
          <p className={styles.sectionLead}>
            Our international presence and long-term client relationships
            help us deliver practical digital outcomes across markets.
          </p>
          <div className={styles.impactGrid}>
            {impact.map(([number, label]) => (
              <article className={styles.impactCard} key={label}>
                <strong>{number}</strong>
                <span>{label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.darkSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Why Infinium</span>
          <h2>More than a technology vendor.</h2>
          <p className={styles.sectionLead}>
            We aim to become the partner businesses can rely on before launch,
            during growth and long after.
          </p>
          <div className={styles.cardGrid}>
            {reasons.map(([number, title, description]) => (
              <article className={styles.infoCard} key={number}>
                <span className={styles.number}>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.lightSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>How We Work</span>
          <h2>From challenge to measurable digital progress.</h2>
          <p className={styles.sectionLead}>
            A clear delivery rhythm keeps projects focused while leaving room
            for collaboration and iteration.
          </p>
          <div className={styles.cardGrid}>
            {process.map(([number, title, description]) => (
              <article className={styles.processCard} key={number}>
                <span className={styles.number}>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.darkSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Our Capabilities</span>
          <h2>Full-lifecycle engineering capabilities.</h2>
          <p className={styles.sectionLead}>
            The same service language and visual system used across the
            Infinium homepage.
          </p>
          <div className={styles.cardGrid}>
            {capabilities.map(([title, description], index) => (
              <article className={styles.infoCard} key={title}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.lightSection} id="portfolio">
        <div className={styles.container}>
          <span className={styles.eyebrow}>Selected Portfolio</span>
          <h2>Work That Moves Brands Forward.</h2>
          <p className={styles.sectionLead}>
            Selected digital, healthcare and fintech engagements.
          </p>
          <div className={styles.projectGrid}>
            {projects.map((project) => (
              <article className={styles.projectCard} key={project.number}>
                <span className={styles.number}>{project.number}</span>
                <span className={styles.projectCategory}>{project.category}</span>
                <h3>{project.name}</h3>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className={styles.tags}>
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className={styles.portfolioNote}>
            Project descriptions reflect the information presented on the
            original Infinium website.
          </p>
        </div>
      </section>

      <section className={styles.darkSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Technologies</span>
          <h2>End-to-End Technology Solutions for Modern Businesses.</h2>
          <p className={styles.sectionLead}>
            From AI and product engineering to cloud infrastructure and
            quality assurance, we use technologies to build digital solutions.
          </p>
          <div className={styles.techGrid}>
            {technologies.map(([category, ...items]) => (
              <article className={styles.infoCard} key={category}>
                <h3>{category}</h3>
                <div className={styles.tags}>
                  {items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.lightSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Client Feedback</span>
          <h2>What Clients Say About Us.</h2>
          <p className={styles.sectionLead}>
            Engineering trust through collaboration and long-term partnerships.
          </p>
          <div className={styles.cardGrid}>
            {testimonials.map((testimonial) => (
              <article className={styles.testimonialCard} key={testimonial.client}>
                <span className={styles.quoteMark}>“</span>
                <p>{testimonial.quote}</p>
                <h3>{testimonial.client}</h3>
                <span>{testimonial.location}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.finalSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Let&apos;s Work Together</span>
          <h2>Let&apos;s Build Your Next Digital Product.</h2>
          <p>
            Tell us about your project and we’ll get back to you with a focused
            approach for design, engineering and growth.
          </p>
          <Link className={styles.primaryButton} href={contactHref}>
            Start a Project ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
