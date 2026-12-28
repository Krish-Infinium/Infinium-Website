import type { Metadata } from "next";
import Breadcrumb from "../components/ui/Breadcrumb";
import ButtonLink from "../components/ui/ButtonLink";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import { contactHref } from "../components/site-nav";
import CareerOpeningSection from "../components/career/CareerOpeningSection";
import {
  careerHero,
  careerMeta,
  careerPerks,
  careerUsp,
} from "../data/career";

export const metadata: Metadata = {
  title: careerMeta.title,
  description: careerMeta.description,
  alternates: { canonical: "/career" },
  openGraph: {
    title: `${careerMeta.title} | Infinium Solution`,
    description: careerMeta.description,
    url: "/career",
    type: "website",
  },
};

const SITE = "https://infinium-solution.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Career", item: `${SITE}/career` },
      ],
    },
    {
      "@type": "WebPage",
      name: `${careerMeta.title} | Infinium Solution`,
      description: careerMeta.description,
      url: `${SITE}/career`,
    },
  ],
};

export default function CareerPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb current="Career" />
      <PageHero
        eyebrow={careerHero.eyebrow}
        title={careerHero.title}
        description={careerHero.tagline}
      >
        <ButtonLink href="#current-opening">
          Current Opening <span aria-hidden="true">↓</span>
        </ButtonLink>
        <ButtonLink href={contactHref} variant="secondary">
          Contact Us <span aria-hidden="true">↗</span>
        </ButtonLink>
      </PageHero>

      {/* Introduction + Our USP */}
      <Section id="our-usp" labelledBy="usp-title" tone="light">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
            Who We Are
          </p>
          <p className="mt-4 text-base leading-8 text-[#2b3d4d] sm:text-lg">
            {careerHero.introduction}
          </p>
        </div>

        <div className="mt-14">
          <SectionHeading eyebrow="Why Infinium" title="Our USP" id="usp-title" tone="light" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careerUsp.map((item) => (
              <li
                key={item.label}
                className="inf-card-light flex flex-col justify-between rounded-2xl border border-[#dce8ee] bg-white p-7"
              >
                <strong className="text-4xl font-bold tracking-tight text-[#104d78] sm:text-5xl">
                  {item.metric}
                </strong>
                <span className="mt-4 text-sm leading-6 font-medium text-[#4a5b6b]">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Perks & Benefits */}
      <Section id="perks" labelledBy="perks-title" tone="navy">
        <SectionHeading
          eyebrow="Life at Infinium"
          title="Perks & Benefits"
          id="perks-title"
          description="Supportive policies and growth opportunities designed around balanced, collaborative engineering and delivery."
          split
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {careerPerks.map((perk, idx) => (
            <li
              key={perk}
              className="inf-card-dark flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6"
            >
              <span className="text-xs font-bold tracking-widest text-brand-cyan">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="inf-card-title mt-5 text-base font-semibold tracking-tight text-white">
                {perk}
              </h3>
            </li>
          ))}
        </ul>
      </Section>

      {/* Current Opening: Compact Card -> Side-by-Side Role & Application Form */}
      <Section id="current-opening" labelledBy="opening-title" tone="light" className="scroll-mt-20">
        <SectionHeading
          eyebrow="Current Opening"
          title="Current Opening"
          id="opening-title"
          description="Select an open position card to view the complete role description and submit your application."
          tone="light"
          split
        />
        <CareerOpeningSection />
      </Section>
    </main>
  );
}
