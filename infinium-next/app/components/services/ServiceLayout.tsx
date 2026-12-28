import Breadcrumb from "../ui/Breadcrumb";
import ButtonLink from "../ui/ButtonLink";
import ContactCard from "../ui/ContactCard";
import PageHero from "../ui/PageHero";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import { ContentButton, LabelText } from "./ContentLink";
import ServiceBlock from "./ServiceBlocks";
import { companyEmail } from "../site-nav";
import type { ServicePage } from "../../data/services/types";

const SITE = "https://infinium-solution.com";

/** Shared layout for the individual service pages. All text comes from the page data. */
export default function ServiceLayout({ page }: { page: ServicePage }) {
  const parent = page.parent ?? { label: "Services", href: "/services" };
  const faqs = page.sections.flatMap((s) => s.blocks).flatMap((b) => (b.t === "faqs" ? b.items : []));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: parent.label, item: `${SITE}${parent.href}` },
          { "@type": "ListItem", position: 3, name: page.name, item: `${SITE}/${page.slug}` },
        ],
      },
      {
        "@type": "Service",
        name: page.hero.title,
        description: page.metaDescription,
        url: `${SITE}/${page.slug}`,
        provider: { "@type": "Organization", name: "Infinium Solution", url: SITE },
      },
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb current={page.name} parents={[parent]} />
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle || undefined}
        description={page.hero.description}
        highlights={page.hero.pills}
      >
        {page.hero.actions.map((action) => (
          <ContentButton key={action.href + action.label} link={action} />
        ))}
      </PageHero>

      {page.sections.map((section, index) => {
        const titleId = `${section.id || `section-${index}`}-title`;
        const light = section.tone === "light";
        return (
          <Section
            key={section.id || index}
            id={section.id || undefined}
            labelledBy={titleId}
            tone={light ? "light" : "dark"}
            className="scroll-mt-20"
          >
            <SectionHeading
              eyebrow={section.eyebrow}
              title={section.title}
              id={titleId}
              description={section.intro || undefined}
              tone={light ? "light" : "dark"}
              split={Boolean(section.intro)}
            />
            <div className="mt-10 space-y-8">
              {section.blocks.map((block, i) => (
                <ServiceBlock
                  key={i}
                  block={block}
                  tone={section.tone}
                  prefix={section.id || `section-${index}`}
                />
              ))}
            </div>
          </Section>
        );
      })}

      <Section id="contact" labelledBy="service-contact-title" tone="navy" className="scroll-mt-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-brand-cyan uppercase">
              {page.contact.eyebrow}
            </p>
            <h2
              id="service-contact-title"
              className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl lg:text-[44px]"
            >
              {page.contact.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#aab7c5]">{page.contact.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {page.contact.kind === "cta" ? (
                <ButtonLink href={page.contact.link.href}>
                  <LabelText label={page.contact.link.label} />
                </ButtonLink>
              ) : (
                <ButtonLink href={`mailto:${companyEmail}`}>
                  Email Our Team <span aria-hidden="true">↗</span>
                </ButtonLink>
              )}
              <ButtonLink href="/services" variant="secondary">
                All Services <span aria-hidden="true">→</span>
              </ButtonLink>
            </div>
          </div>
          <ContactCard />
        </div>
      </Section>
    </main>
  );
}
