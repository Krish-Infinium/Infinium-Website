import type { Metadata } from "next";
import Breadcrumb from "../components/ui/Breadcrumb";
import ButtonLink from "../components/ui/ButtonLink";
import ContactCard from "../components/ui/ContactCard";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import { offices } from "../components/site-nav";
import EnquiryForm from "../components/contact/EnquiryForm";
import GeneralInquiryForm from "../components/contact/GeneralInquiryForm";
import { contactPage as page, generalInquirySection } from "../data/contact";
import { isGeneralInquiryEnabled } from "@/lib/contact/config";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `${page.meta.title} | Infinium Solution`,
    description: page.meta.description,
    url: "/contact",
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
        { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE}/contact` },
      ],
    },
  ],
};

/** The original "#offices" link pointed at the Global Presence block of the shared footer. */
const anchorMap: Record<string, string> = { "#offices": "#office-heading" };

export default function ContactPage() {
  const [primary, secondary] = page.hero.actions;
  const showGeneralInquiry = isGeneralInquiryEnabled();
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb current="Contact" />
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} description={page.hero.text}>
        <ButtonLink href={primary.href}>{primary.label.replace(/\s*↓$/u, "")} <span aria-hidden="true">↓</span></ButtonLink>
        <ButtonLink href={anchorMap[secondary.href] ?? secondary.href} variant="secondary">
          {secondary.label.replace(/\s*↓$/u, "")} <span aria-hidden="true">↓</span>
        </ButtonLink>
      </PageHero>

      <Section id="contact" labelledBy="contact-title" tone="navy" className="scroll-mt-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-brand-cyan uppercase">{page.intro.eyebrow}</p>
            <h2
              id="contact-title"
              className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl lg:text-[44px]"
            >
              {page.intro.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#aab7c5]">{page.intro.text}</p>
            <div className="mt-8 space-y-6">
              <ContactCard />
              <div className="rounded-2xl border border-[#243242] bg-[#0e151f] p-6 text-white">
                <h3 className="text-xs font-bold tracking-[0.16em] text-brand-cyan uppercase">
                  Regional Office Phones
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {offices.map((office) => (
                    <div key={office.city}>
                      <p className="text-xs font-semibold text-white">{office.country}</p>
                      <div className="mt-1.5 space-y-1 text-xs">
                        {office.phones.map((phone) => (
                          <a
                            key={phone.href}
                            href={phone.href}
                            className="block whitespace-nowrap text-cyan-200 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                          >
                            {phone.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold tracking-[0.16em] text-brand-cyan uppercase">
              Project Discussion
            </h3>
            <EnquiryForm />
          </div>
        </div>
      </Section>

      {showGeneralInquiry && (
        <Section
          id={generalInquirySection.id}
          labelledBy="general-inquiry-title"
          tone="light"
          className="scroll-mt-20"
        >
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
                {generalInquirySection.eyebrow}
              </p>
              <h2
                id="general-inquiry-title"
                className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight text-[#104d78] sm:text-4xl lg:text-[44px]"
              >
                {generalInquirySection.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#526779]">
                {generalInquirySection.text}
              </p>
              <div className="mt-6 rounded-xl border border-[#dce8ee] bg-white p-5 text-sm leading-6 text-[#415364]">
                <p>{generalInquirySection.note}</p>
                <a
                  href="#contact"
                  className="mt-2 inline-block font-semibold text-[#0b8297] underline underline-offset-4 hover:text-[#104d78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
                >
                  {generalInquirySection.noteCta}
                </a>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold tracking-[0.16em] text-brand-teal uppercase">
                General Inquiry Form
              </h3>
              <GeneralInquiryForm enabled={showGeneralInquiry} />
            </div>
          </div>
        </Section>
      )}
    </main>
  );
}
