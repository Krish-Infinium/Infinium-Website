import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../components/ui/Breadcrumb";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import { ContentButton, ContentTextLink } from "../components/services/ContentLink";
import { isLive } from "../components/site-nav";
import { page as hub } from "../data/services/services-hub";

export const metadata: Metadata = {
  title: hub.metaTitle,
  description: hub.metaDescription,
  alternates: { canonical: "/services" },
  openGraph: {
    title: `${hub.metaTitle} | Infinium Solution`,
    description: hub.metaDescription,
    url: "/services",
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
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
      ],
    },
    {
      "@type": "ItemList",
      name: hub.services.title,
      itemListElement: hub.services.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `${SITE}${item.href}`,
      })),
    },
  ],
};

const cardClasses =
  "inf-card-dark flex h-full flex-col rounded-2xl border border-[#2d4354] bg-[#0e1722] p-7 transition";

export default function ServicesPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb current="Services" />
      <PageHero eyebrow={hub.hero.kicker} title={hub.hero.title} description={hub.hero.text}>
        {hub.hero.actions.map((action) => (
          <ContentButton key={action.label} link={action} />
        ))}
      </PageHero>

      <Section id="all-services" labelledBy="all-services-title" tone="light" className="scroll-mt-20">
        <SectionHeading
          eyebrow={hub.services.kicker}
          title={hub.services.title}
          id="all-services-title"
          description={hub.services.text}
          tone="light"
          split
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hub.services.items.map((item) => (
            <li
              key={item.title}
              className="inf-card-light flex flex-col rounded-[19px] border border-[#dce6ec] bg-white p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="inf-card-icon grid h-12 w-12 place-items-center rounded-[13px] bg-[#e4f5f8] text-2xl text-[#0b93a8]"
                >
                  {item.icon}
                </span>
                <span className="text-xs font-bold tracking-widest text-brand-teal">{item.num}</span>
              </div>
              <h3 id={item.anchor || undefined} className="inf-card-title mt-5 scroll-mt-28 text-xl font-semibold tracking-tight text-[#104d78]">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-7 text-[#4a5b6b]">{item.text}</p>
              <div className="mt-5">
                <ContentTextLink
                  link={{ label: item.linkLabel, href: item.href }}
                  tone="light"
                />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <div className="bg-[#eaf5f7] px-5 py-6 text-center text-[#104d78]">
        <strong>{hub.banner.text}</strong>{" "}
        <span className="ml-2 inline-block">
          <ContentTextLink link={hub.banner.link} tone="light" />
        </span>
      </div>

      <Section labelledBy="how-title" tone="dark">
        <SectionHeading
          eyebrow={hub.how.kicker}
          title={hub.how.title}
          id="how-title"
          description={hub.how.text}
          split
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-3">
          {hub.how.steps.map((step) => (
            <li key={step.title} className="inf-card-dark rounded-2xl border border-[#294052] bg-[#101e2b] p-7">
              <span className="text-xs font-bold tracking-widest text-brand-cyan">{step.label}</span>
              <h3 className="inf-card-title mt-3 text-lg font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#aab7c5]">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="services-cta-title" tone="light">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">{hub.cta.kicker}</p>
          <h2
            id="services-cta-title"
            className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl lg:text-[44px]"
          >
            {hub.cta.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-[#4a5b6b]">{hub.cta.text}</p>
          <div className="mt-8">
            <ContentButton link={{ ...hub.cta.link, primary: true }} />
          </div>
        </div>
      </Section>

      <Section id={hub.ai.id} labelledBy="ai-services-title" tone="light" className="scroll-mt-20 !pt-0">
        <SectionHeading
          eyebrow={hub.ai.eyebrow}
          title={hub.ai.title}
          id="ai-services-title"
          description={hub.ai.text}
          tone="light"
          split
        />
        <div className="mt-8">
          <ContentButton link={{ ...hub.ai.link, primary: true }} />
        </div>
      </Section>

      <Section id={hub.marketplace.id} labelledBy="marketplace-title" tone="dark" className="scroll-mt-20">
        <SectionHeading
          eyebrow={hub.marketplace.kicker}
          title={hub.marketplace.title}
          id="marketplace-title"
          description={hub.marketplace.text}
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hub.marketplace.cards.map((card) => {
            const live = isLive(card.href);
            return (
              <li key={card.title}>
                {live ? (
                  <Link
                    href={card.href}
                    className={`${cardClasses} hover:border-brand-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan`}
                  >
                    <h3 className="text-lg font-semibold tracking-tight">{card.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-7 text-[#aab7c5]">{card.text}</p>
                    <span className="mt-5 text-sm font-bold text-brand-cyan">{card.cta}</span>
                  </Link>
                ) : (
                  <div className={cardClasses}>
                    <h3 className="text-lg font-semibold tracking-tight">{card.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-7 text-[#aab7c5]">{card.text}</p>
                    <span className="mt-5 text-sm text-[#9fb0c1]">
                      Detail page coming soon
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Section>
    </main>
  );
}
