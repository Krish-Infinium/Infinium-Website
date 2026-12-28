import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EnquiryForm from "./components/contact/EnquiryForm";
import HeroVideoToggle from "./components/home/HeroVideoToggle";
import HomeFaqSection from "./components/home/HomeFaqSection";
import { Icon, serviceIcons } from "./components/home/icons";
import IndustriesCarousel from "./components/home/IndustriesCarousel";
import PortfolioCarousel from "./components/home/PortfolioCarousel";
import ButtonLink from "./components/ui/ButtonLink";
import Section from "./components/ui/Section";
import SectionHeading from "./components/ui/SectionHeading";
import { companyEmail, contactHref, socialLinks } from "./components/site-nav";
import {
  clients,
  contactDetails,
  heroContent,
  homeFaqs,
  industries,
  insights,
  recognitionCards,
  services,
  techGroups,
  testimonials,
  whyPoints,
} from "./data/home";
import { caseStudies, products } from "./data/work";

const description =
  "Infinium Solution — digital engineering, AI, web, mobile, commerce and cloud solutions.";

export const metadata: Metadata = {
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Infinium Solution | Digital Engineering Partner",
    description,
    url: "/",
    type: "website",
  },
};

/* Structured data uses only details already published on the Infinium website. */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Infinium Solution",
  url: "https://infinium-solution.com/",
  email: companyEmail,
  description,
  sameAs: socialLinks.map((link) => link.href),
  location: [
    {
      "@type": "Place",
      name: "Infinium Solution, Ahmedabad",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Link Complex, NR. Seventh Parisar, OPP. Shree Vishnudhara Gardens, Gota",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        postalCode: "382481",
        addressCountry: "IN",
      },
    },
    {
      "@type": "Place",
      name: "Infinium Solution, Aylesbury",
      address: {
        "@type": "PostalAddress",
        streetAddress: "2, Mitcham Walk",
        addressLocality: "Aylesbury",
        postalCode: "HP19 9HF",
        addressCountry: "GB",
      },
    },
    {
      "@type": "Place",
      name: "Infinium Solution, Esslingen am Neckar",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Zollhausweg 57",
        addressLocality: "Esslingen am Neckar",
        postalCode: "73734",
        addressCountry: "DE",
      },
    },
  ],
};

function SolutionPanelIcon({ id }: { id: string }) {
  if (id === "meeting-room-booking") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-8 w-8">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4m10-4v4M3 10h18m-13 4h3m3 0h3" />
      </svg>
    );
  }
  if (id === "hiring-recruitment") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-8 w-8">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-2a6 6 0 0 1 12 0v2M17 8h4m-2-2v4m-2 6h4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-8 w-8">
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 22h8m-4-4v4M7 9h10m-10 4h6" />
    </svg>
  );
}

const solutionMeta: Record<string, { panelClass: string; category: string }> = {
  "digital-signage": {
    panelClass: "inf-solution-panel-1",
    category: "Digital Signage Platform",
  },
  "meeting-room-booking": {
    panelClass: "inf-solution-panel-2",
    category: "Workplace Technology",
  },
  "hiring-recruitment": {
    panelClass: "inf-solution-panel-3",
    category: "Talent Solutions",
  },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* 01 HERO */}
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[680px] items-center overflow-hidden border-b border-white/10 bg-brand-ink text-white lg:min-h-[780px]"
      >
        <Image
          src="/images/hero/hero-poster.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="z-0 object-cover saturate-[0.72] brightness-[0.48]"
        />
        <HeroVideoToggle src="/media/banner-video.mp4" />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(4,8,13,0.98)_0%,rgba(4,8,13,0.86)_35%,rgba(4,8,13,0.43)_68%,rgba(4,8,13,0.72)_100%),linear-gradient(0deg,#05080c_0%,transparent_25%,rgba(0,0,0,0.12)_100%)]"
        />
        <div className="inf-container inf-reveal relative z-[2] py-24 sm:py-28">
          <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#8290a2] uppercase">
            {heroContent.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-5 max-w-4xl text-5xl leading-[0.94] font-semibold tracking-[-0.06em] sm:text-6xl lg:text-[84px]"
          >
            {heroContent.titleStart}{" "}
            <span className="bg-[linear-gradient(100deg,#fff_0%,#78d4df_55%,#0b93a8_100%)] bg-clip-text text-transparent">
              {heroContent.titleAccent}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#aab4c2] sm:text-[17px]">
            {heroContent.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={contactHref}>
              Start a Project <span aria-hidden="true">↗</span>
            </ButtonLink>
            <ButtonLink href="/#work" variant="secondary">
              Our Work <span aria-hidden="true">→</span>
            </ButtonLink>
          </div>
          <p className="mt-12 text-[11px] tracking-[0.08em] text-[#8493a4] uppercase">
            {heroContent.note}
          </p>
        </div>
      </section>

      {/* 02 TRUSTED BRANDS — continuous marquee slider */}
      <section
        id="clients"
        aria-labelledby="clients-title"
        className="scroll-mt-20 border-b border-[#e4e8ee] bg-[#f5f7fa] py-10 text-[#104d78]"
      >
        <div className="inf-container">
          <h2 id="clients-title" className="text-[11px] font-extrabold tracking-[0.18em] text-[#64748b] uppercase">
            Trusted by Leading Global Brands
          </h2>
          <div className="inf-logo-slider mt-5" aria-label="Client and partner logos">
            <div className="inf-logo-track">
              {clients.map((client) => (
                <div key={`a-${client.file}`} className="inf-logo-tile">
                  <div className="relative h-full w-full">
                    <Image
                      src={`/images/clients/${client.file}`}
                      alt={`${client.name} logo`}
                      fill
                      sizes="160px"
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
              {clients.map((client) => (
                <div key={`b-${client.file}`} className="inf-logo-tile" aria-hidden="true">
                  <div className="relative h-full w-full">
                    <Image
                      src={`/images/clients/${client.file}`}
                      alt=""
                      fill
                      sizes="160px"
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 ENTERPRISE EXPERTISE — 4-column seamless bordered grid */}
      <Section id="services" labelledBy="services-title" tone="dark">
        <SectionHeading
          eyebrow="Our Innovative"
          title="IT Services & Custom Solutions"
          id="services-title"
          description="From strategy to scale, Infinium combines product thinking, engineering depth and business understanding to deliver digital systems that perform in the real world."
          split
        />
        <ul className="inf-service-grid inf-reveal mt-12">
          {services.map((service, index) => (
            <li key={service.name} className="inf-service-cell">
              <span className="text-[11px] font-semibold text-[#5d6b7d]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="inf-service-icon my-6 inline-block text-[#42c4ff]">
                <Icon>{serviceIcons[service.name]}</Icon>
              </span>
              <h3 className="text-[17px] font-semibold tracking-tight text-white transition-colors">
                {service.name}
              </h3>
              <p className="mt-2.5 flex-1 text-xs leading-[1.65] text-[#8a98a8]">
                {service.description}
              </p>
              <Link
                href={service.href}
                className="mt-5 inline-flex items-center justify-between text-[11px] font-semibold tracking-[0.08em] text-[#dce8f5] uppercase transition hover:text-[#42c4ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39c6d5]"
              >
                <span>Explore Service</span>
                <span aria-hidden="true" className="text-sm">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 04 INTERACTIVE EDGE — light section */}
      <section
        id="why"
        aria-labelledby="why-title"
        className="scroll-mt-20 bg-[#f5f7fa] py-20 text-[#104d78] sm:py-24"
      >
        <div className="inf-container grid gap-12 lg:grid-cols-[0.85fr_1.65fr] lg:gap-16">
          <div className="inf-reveal">
            <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#0b93a8] uppercase">
              The Interactive Edge
            </p>
            <h2
              id="why-title"
              className="mt-3 text-3xl leading-[1.06] font-semibold tracking-tight text-[#104d78] sm:text-5xl"
            >
              Built for Outcomes, Not Just Output
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#526779]">
              We go beyond development. Our focus is creating business value through thoughtful
              strategy, modern engineering and technology that can scale with you.
            </p>
            <div className="mt-7">
              <ButtonLink href={contactHref} variant="secondary-light">
                Why Infinium Solution <span aria-hidden="true">→</span>
              </ButtonLink>
            </div>
          </div>

          <ol className="grid gap-3 sm:grid-cols-2">
            {whyPoints.map((point, index) => (
              <li
                key={point.title}
                className="inf-card-light min-h-[210px] rounded-xl border border-[#dce8ee] bg-white p-6 shadow-[0_8px_30px_rgba(16,24,40,0.035)]"
              >
                <span className="text-[11px] font-bold tracking-widest text-[#0b93a8]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="inf-card-title mt-7 text-lg font-semibold tracking-tight text-[#104d78]">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-xs leading-[1.65] text-[#526779]">{point.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRODUCTS / SOLUTIONS — stacked sticky scroll panels */}
      <section
        id="solutions"
        aria-labelledby="products-title"
        className="scroll-mt-20 bg-[#070d16] py-20 text-white sm:py-24"
      >
        <div className="inf-container">
          <SectionHeading
            eyebrow="Our Products & Solutions"
            title="Solutions Built for Real-World Impact"
            id="products-title"
            description="Infinium’s solutions turn recurring business challenges into focused digital products — from workplace intelligence to hiring and digital signage."
            split
          />

          <div className="inf-solutions-stack mt-10 pb-10">
            {products.map((product, pIdx) => {
              const meta = solutionMeta[product.id] ?? {
                panelClass: "inf-solution-panel-1",
                category: product.category,
              };
              return (
                <article
                  key={product.id}
                  aria-label={product.name}
                  className={`inf-solution-panel ${meta.panelClass}`}
                >
                  <div className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-[13px] font-bold text-white">
                    {String(pIdx + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
                  </div>

                  <div className="mb-3 flex items-center gap-4">
                    <div className="grid h-[62px] w-[62px] shrink-0 place-items-center rounded-[17px] bg-white/95 text-[#126ba1]">
                      <SolutionPanelIcon id={product.id} />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-[0.13em] text-[#dceeff] uppercase">
                        {meta.category}
                      </p>
                      <h3 className="mt-1 text-2xl leading-tight font-semibold text-white sm:text-4xl">
                        {product.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mb-6 max-w-3xl text-[15px] leading-relaxed text-[#e6f1fc]">
                    {product.summary}
                  </p>

                  <div className="grid gap-4 md:grid-cols-3">
                    {product.features.map((feature, fIdx) => (
                      <div key={feature.title} className="inf-solution-feature-card">
                        <div className="inf-solution-feature-visual">
                          <span className="inf-feature-glyph">
                            <SolutionPanelIcon id={product.id} />
                          </span>
                          <span className="absolute top-3 right-4 text-xs font-bold text-[#64748b]">
                            {String(fIdx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="p-5 text-[#1b2b3f]">
                          <h4 className="text-[19px] font-semibold text-[#132943]">{feature.title}</h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#475467]">
                            {feature.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      href={product.detailHref}
                      className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#155e9b] transition hover:-translate-y-0.5 hover:bg-[#e7f5ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {product.ctaLabel} <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 PORTFOLIO — light section with slider & expandable scope */}
      <section
        id="work"
        aria-labelledby="work-title"
        className="scroll-mt-20 bg-[#f5f7fa] py-20 text-[#104d78] sm:py-24"
      >
        <div className="inf-container">
          <SectionHeading
            eyebrow="Selected Portfolio"
            title="Work That Moves Brands Forward."
            id="work-title"
            description="Selected digital, healthcare, fintech and e-commerce engagements delivered by the Infinium team."
            tone="light"
            split
          />
          <div className="mt-8">
            <PortfolioCarousel caseStudies={caseStudies} />
          </div>
          <div className="mt-10">
            <ButtonLink href="/case-studies" variant="secondary-light">
              View All Case Studies <span aria-hidden="true">→</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 06 INDUSTRY RECOGNITION — dark section restored */}
      <Section labelledBy="recognition-title" tone="dark">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1.9fr] lg:gap-16">
          <div className="inf-reveal">
            <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#42c4ff] uppercase">
              Industry Recognition
            </p>
            <h2
              id="recognition-title"
              className="mt-3 text-3xl leading-[1.06] font-semibold tracking-tight sm:text-5xl"
            >
              Expertise Across Digital Solutions
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#aab7c5]">
              Explore the capabilities that support our software delivery, cross-industry solutions
              and long-term client relationships.
            </p>
            <div className="mt-7">
              <ButtonLink href={contactHref} variant="secondary">
                Discuss Your Project <span aria-hidden="true">→</span>
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {recognitionCards.map((card) => (
              <div
                key={card.title}
                className="inf-card-dark flex min-h-[190px] flex-col justify-between rounded-xl border border-white/10 bg-[#0a1119] p-6"
              >
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#7f8b9b] uppercase">
                  {card.mark}
                </span>
                <div>
                  <strong className="inf-card-title mt-8 block text-3xl font-bold tracking-tight text-white">
                    {card.title}
                  </strong>
                  <span className="mt-2 block text-xs leading-relaxed text-[#8d9baa]">
                    {card.text}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* INDUSTRIES WE SERVE — light section + mobile/tablet carousel */}
      <section
        id="industries"
        aria-labelledby="industries-title"
        className="scroll-mt-20 bg-[#f5f7fa] py-20 text-[#104d78] sm:py-24"
      >
        <div className="inf-container">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Digital Solutions for Every Industry"
            id="industries-title"
            description="We bring design, engineering, automation and digital expertise to businesses across sectors."
            tone="light"
            split
          />
          <IndustriesCarousel industries={industries} />
        </div>
      </section>

      {/* 07 CLIENT FEEDBACK — dark gradient section */}
      <section
        id="testimonials"
        aria-labelledby="testimonials-title"
        className="scroll-mt-20 bg-[linear-gradient(120deg,#071623,#0a293e)] py-20 text-[#f4fbff] sm:py-24"
      >
        <div className="inf-container grid gap-12 lg:grid-cols-[0.8fr_2.2fr] lg:gap-16">
          <div className="inf-reveal">
            <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#63d5dd] uppercase">
              Client Feedback
            </p>
            <h2
              id="testimonials-title"
              className="mt-3 text-3xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl"
            >
              What Clients Say About Us.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#d0e3ec]">
              Engineering trust through rigorous delivery, strategic collaboration and long-term
              partnerships.
            </p>
            <div className="mt-7">
              <ButtonLink href="/clients#feedback" variant="secondary">
                View All Testimonials <span aria-hidden="true">→</span>
              </ButtonLink>
            </div>
          </div>

          <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible [&::-webkit-scrollbar]:hidden">
            {testimonials.map((item) => (
              <li key={item.name} className="flex-[0_0_88%] snap-start md:flex-auto">
                <figure className="inf-card-dark flex h-full flex-col rounded-xl border border-[#315469] bg-[#102f43] p-6">
                  <span aria-hidden="true" className="text-3xl leading-none text-[#a9b8c9]">
                    “
                  </span>
                  <blockquote className="mt-3 flex-1 text-[13px] leading-[1.7] text-[#d0e3ec]">
                    <p>{item.quote}</p>
                  </blockquote>
                  <figcaption className="mt-7 border-t border-white/10 pt-4 text-xs text-[#afc7d2]">
                    <strong className="block text-sm font-semibold text-white">{item.name}</strong>
                    <span className="mt-1 inline-block">{item.place} · </span>
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#63d5dd] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#63d5dd]"
                    >
                      Visit Website <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 08 OUR ARSENAL / TECHNOLOGIES — light section */}
      <section
        id="technologies"
        aria-labelledby="tech-title"
        className="scroll-mt-20 bg-[#f5f7fa] py-20 text-[#104d78] sm:py-24"
      >
        <div className="inf-container">
          <SectionHeading
            eyebrow="Technologies"
            title="End-to-End Technology Solutions for Modern Businesses"
            id="tech-title"
            description="From AI and product engineering to cloud infrastructure and quality assurance, we use proven technologies to build secure, scalable digital solutions."
            tone="light"
            split
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {techGroups.map((group) => {
              const isWide = group.title === "Infra & DevOps";
              return (
                <div
                  key={group.title}
                  className={`inf-card-light min-h-[170px] rounded-xl border border-[#dce8ee] bg-white p-6 ${
                    isWide ? "sm:col-span-2" : ""
                  }`}
                >
                  <h3 className="inf-card-title text-base font-semibold text-[#104d78]">
                    {group.title}
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={group.title}>
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-[#dce8ee] bg-[#f3f7fa] px-2.5 py-1.5 text-[11px] font-semibold text-[#375269]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 09 LATEST INSIGHTS — dark section */}
      <Section id="insights" labelledBy="insights-title" tone="dark">
        <SectionHeading
          eyebrow="Latest Insights"
          title="Engineering Insights"
          id="insights-title"
          description="Perspectives on AI, software, design, commerce and the technologies shaping digital business."
          split
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {insights.map((item) => (
            <li key={item.title}>
              <article className="inf-card-dark inf-insight-card flex h-full flex-col overflow-hidden rounded-xl border border-[#263442] bg-[#101923]">
                <div
                  aria-hidden="true"
                  className="inf-insight-art relative h-[190px] overflow-hidden bg-[linear-gradient(135deg,#08243b,#1a1034)]"
                >
                  <div className="absolute -top-16 -right-14 h-[220px] w-[220px] rounded-full border border-[#49c7ff]/30 shadow-[0_0_70px_rgba(49,170,255,0.15)]" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-bold tracking-[0.14em] text-[#52c5ff] uppercase">
                    {item.category}
                  </p>
                  <h3 className="inf-card-title mt-2.5 text-xl leading-snug font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#aebccb]">{item.text}</p>
                  <p className="mt-5 text-xs font-bold text-[#63d5dd]">Article coming soon</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      {/* 10 CLEAR ANSWERS / FAQ — restored original light section */}
      <HomeFaqSection items={homeFaqs} />

      {/* CONTACT / FINAL CTA */}
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="scroll-mt-20 border-t border-b border-[#1f2c3b] bg-[#080d14] py-20 text-white sm:py-24"
      >
        <div className="inf-container grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#59cdd7] uppercase">
              Let’s Build
            </p>
            <h2
              id="contact-title"
              className="mt-3 text-4xl leading-[1.04] font-semibold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Your Next{" "}
              <span className="bg-[linear-gradient(105deg,#ffffff_0%,#b8e9ed_65%,#6dd3dc_100%)] bg-clip-text text-transparent">
                Digital Product.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#cbd5e1]">
              Tell us about your project and we’ll get back to you with a focused approach for
              design, engineering and growth.
            </p>
            <address className="mt-7 max-w-md border-t border-[#85b8c6]/30 pt-5 not-italic">
              <strong className="block text-xl font-bold text-white">{contactDetails.person}</strong>
              <span className="mt-1 block text-xs text-white/80">{contactDetails.role}</span>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#d7eff2]">
                <a
                  href={`mailto:${companyEmail}`}
                  className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#59cdd7]"
                >
                  {companyEmail}
                </a>
                <a
                  href={contactDetails.phoneHref}
                  className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#59cdd7]"
                >
                  {contactDetails.phoneLabel}
                </a>
              </div>
              <a
                href={contactDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-2 text-xs font-semibold text-[#d7eff2] opacity-90 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#59cdd7]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96C2 21.32 2.69 22 3.55 22h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.52 2.8-1.52 2.99 0 3.55 1.97 3.55 4.53v5.24Z" />
                </svg>
                Connect on LinkedIn <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </address>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
