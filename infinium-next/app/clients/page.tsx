import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "../components/ui/Breadcrumb";
import ButtonLink from "../components/ui/ButtonLink";
import ContactCard from "../components/ui/ContactCard";
import FaqList from "../components/ui/FaqList";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import { clientsPage as page } from "../data/clients";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/clients" },
  openGraph: {
    title: `${page.meta.title} | Infinium Solution`,
    description: page.meta.description,
    url: "/clients",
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
        { "@type": "ListItem", position: 2, name: "Clients", item: `${SITE}/clients` },
      ],
    },
  ],
};

const eyebrowLight = "text-xs font-bold tracking-[0.16em] text-brand-teal uppercase";
const eyebrowDark = "text-xs font-bold tracking-[0.16em] text-brand-cyan uppercase";
const logoCard =
  "inf-logo-card relative flex h-32 flex-col overflow-hidden rounded-xl border border-[#dbe5eb] bg-white p-3 text-brand-text";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal";

export default function ClientsPage() {
  const { showcase, industries, portfolio, impact, feedback, faq, cta } = page;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb current="Clients" />
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={`${page.hero.title} ${page.hero.accent}`}
        description={page.hero.text}
        highlights={page.hero.pills}
      />

      {/* Logo wall */}
      <Section id="clients" labelledBy="showcase-title" tone="light" className="scroll-mt-20">
        <SectionHeading
          eyebrow={showcase.eyebrow}
          title={showcase.title}
          id="showcase-title"
          description={showcase.text}
          tone="light"
          split
        />
        <ul
          aria-label={showcase.logoLabel}
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
        >
          {showcase.logos.map((logo) => {
            const inner = (
              <>
                <span className="text-xs font-bold tracking-widest text-brand-teal">{logo.index}</span>
                {logo.file ? (
                  <span className="relative mt-1 block flex-1">
                    <Image
                      src={`/images/clients/${logo.file}`}
                      alt={logo.alt}
                      fill
                      sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw"
                      className="object-contain"
                    />
                  </span>
                ) : (
                  <span className="flex flex-1 items-center justify-center text-center text-sm font-semibold">
                    {logo.label}
                  </span>
                )}
                {logo.href && (
                  <span aria-hidden="true" className="inf-logo-arrow absolute top-2 right-3 text-sm text-brand-teal">
                    ↗
                  </span>
                )}
              </>
            );
            return (
              <li key={logo.index}>
                {logo.href ? (
                  <a
                    href={logo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={logo.name}
                    className={`${logoCard} hover:border-brand-teal ${focus}`}
                  >
                    {inner}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <div role="group" aria-label={logo.name} className={logoCard}>
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#4a5b6b]">
          <span>{showcase.footLeft}</span>
          <span aria-hidden="true" className="h-px w-16 bg-[#cbd9e2]" />
          <strong className="text-brand-text">{showcase.footRight}</strong>
        </p>
      </Section>

      {/* Industries */}
      <Section labelledBy="industries-title" tone="dark">
        <SectionHeading
          eyebrow={industries.eyebrow}
          title={industries.title}
          id="industries-title"
          description={industries.text}
          split
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.items.map((item) => (
            <li key={item.title} className="inf-card-dark rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <span className="text-xs font-bold tracking-widest text-brand-cyan">{item.num}</span>
              <h3 className="inf-card-title mt-3 text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#aab7c5]">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Portfolio */}
      <Section id="work" labelledBy="portfolio-title" tone="light" className="scroll-mt-20">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14">
          <div>
            <p className={eyebrowLight}>{portfolio.eyebrow}</p>
            <h2
              id="portfolio-title"
              className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl lg:text-[44px]"
            >
              {portfolio.title}
            </h2>
          </div>
          <p className="text-base leading-7 text-[#4a5b6b]">
            {portfolio.text}{" "}
            <Link
              href={portfolio.link.href}
              className={`font-bold whitespace-nowrap text-brand-teal underline-offset-4 hover:underline ${focus}`}
            >
              {portfolio.link.label}
            </Link>
          </p>
        </div>
        <ul className="mt-12 grid items-start gap-6 lg:grid-cols-2">
          {portfolio.cases.map((item) => (
            <li key={item.title} className="inf-card-light flex flex-col overflow-hidden rounded-2xl border border-[#dbe5eb] bg-white">
              <div className="relative flex min-h-40 items-end justify-between bg-[radial-gradient(circle_at_85%_20%,rgba(21,155,211,0.35),transparent_45%),linear-gradient(120deg,#070b11,#0b1728)] p-6 text-white">
                <span className="text-xs font-bold tracking-widest text-brand-cyan">{item.index}</span>
                <p aria-hidden="true" className="text-right text-2xl leading-tight font-semibold">
                  {item.brand.map((part, i) => (
                    <span key={i} className={i > 0 ? "block text-brand-cyan" : "block"}>
                      {part}
                    </span>
                  ))}
                </p>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className={eyebrowLight}>{item.tag}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#4a5b6b]">{item.text}</p>
                <ul aria-label="Technical stack" className="mt-4 flex flex-wrap gap-2">
                  {item.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[#cbd9e2] px-3 py-1 text-xs font-semibold text-[#2f4256]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <details className="group mt-5 rounded-xl border border-[#dbe5eb]">
                  <summary
                    className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-bold text-brand-teal ${focus} [&::-webkit-details-marker]:hidden`}
                  >
                    {item.expandLabel}
                    <span aria-hidden="true" className="text-xl leading-none transition-transform group-open:rotate-45">
                      ＋
                    </span>
                  </summary>
                  <div className="border-t border-[#dbe5eb] p-4">
                    <h4 className="text-base font-semibold">{item.detailTitle}</h4>
                    <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                      {item.details.map((d) => (
                        <div key={d.title}>
                          <dt className="text-sm font-semibold">{d.title}</dt>
                          <dd className="mt-1 text-sm leading-6 text-[#4a5b6b]">{d.text}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </details>
                <p className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-5 text-sm text-[#4a5b6b]">
                  <span>{item.metaLeft}</span>
                  {item.metaRight.href ? (
                    <a
                      href={item.metaRight.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-bold text-brand-teal underline-offset-4 hover:underline ${focus}`}
                    >
                      {item.metaRight.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span>{item.metaRight.label}</span>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Impact */}
      <Section labelledBy="impact-title" tone="dark">
        <SectionHeading
          eyebrow={impact.eyebrow}
          title={impact.title}
          id="impact-title"
          description={impact.text}
          split
        />
        <dl className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {impact.items.map((item) => (
            <div key={item.label} className="inf-card-dark rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <dt className="order-2 mt-2 text-sm text-[#aab7c5]">{item.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-brand-cyan">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Feedback */}
      <Section id={feedback.id} labelledBy="feedback-title" tone="light" className="scroll-mt-20">
        <SectionHeading
          eyebrow={feedback.eyebrow}
          title={feedback.title}
          id="feedback-title"
          description={feedback.text}
          tone="light"
          split
        />
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {feedback.items.map((item) => (
            <li key={item.name} className="inf-card-light flex flex-col rounded-2xl border border-[#dbe5eb] bg-white p-6">
              <p aria-label="Rated 5 out of 5 stars" className="text-lg tracking-widest text-brand-teal">
                <span aria-hidden="true">{item.stars}</span>
              </p>
              <blockquote className="mt-4 flex-1 text-sm leading-7 text-[#4a5b6b]">{item.quote}</blockquote>
              <p className="mt-5 text-base font-semibold">{item.name}</p>
              <p className="text-sm text-[#4a5b6b]">{item.country}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* FAQ */}
      <Section id={faq.id} labelledBy="faq-title" tone="dark" className="scroll-mt-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className={eyebrowDark}>{faq.eyebrow}</p>
            <h2
              id="faq-title"
              className="mt-3 text-3xl leading-[1.05] font-semibold tracking-tight sm:text-4xl lg:text-5xl"
            >
              {faq.title}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#8c98a8]">{faq.text}</p>
          </div>
          <FaqList items={faq.items} />
        </div>
      </Section>

      {/* Closing call to action */}
      <Section labelledBy="clients-cta-title" tone="navy">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <p className={eyebrowDark}>{cta.eyebrow}</p>
            <h2
              id="clients-cta-title"
              className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl lg:text-[44px]"
            >
              {cta.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#aab7c5]">{cta.text}</p>
            <div className="mt-8">
              <ButtonLink href="/contact#contact">
                Go to the Contact Page <span aria-hidden="true">→</span>
              </ButtonLink>
            </div>
          </div>
          <ContactCard />
        </div>
      </Section>
    </main>
  );
}
