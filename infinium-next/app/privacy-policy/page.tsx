import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../components/ui/Breadcrumb";
import ButtonLink from "../components/ui/ButtonLink";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import { companyEmail, contactHref, offices } from "../components/site-nav";
import {
  privacyBodySections,
  privacyHero,
  privacyIntroSections,
  privacyMeta,
  privacyOptOutClosing,
  privacyOutline,
  privacySourceContactLines,
} from "../data/privacy";

export const metadata: Metadata = {
  title: privacyMeta.title,
  description: privacyMeta.description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: `${privacyMeta.title} | Infinium Solution`,
    description: privacyMeta.description,
    url: "/privacy-policy",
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
        { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${SITE}/privacy-policy` },
      ],
    },
  ],
};

const focusLight =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]";

export default function PrivacyPolicyPage() {
  const allSections = [...privacyIntroSections, ...privacyBodySections];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb current="Privacy Policy" />
      <PageHero
        eyebrow={privacyHero.eyebrow}
        title={privacyHero.title}
        description={privacyHero.description}
      >
        <ButtonLink href="#policy-content">
          Read Privacy Policy <span aria-hidden="true">↓</span>
        </ButtonLink>
        <ButtonLink href={contactHref} variant="secondary">
          Contact Us <span aria-hidden="true">↗</span>
        </ButtonLink>
      </PageHero>

      <Section id="policy-content" labelledBy="policy-outline-heading" tone="light" className="scroll-mt-20">
        <div className="grid gap-10 lg:grid-cols-[290px_minmax(0,1fr)] lg:items-start lg:gap-14">
          <aside className="rounded-xl border border-[#dce8ee] bg-white p-6 shadow-xs lg:sticky lg:top-24">
            <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#0b93a8] uppercase">
              Policy Overview
            </p>
            <h2
              id="policy-outline-heading"
              className="mt-2.5 text-base leading-snug font-semibold text-[#104d78]"
            >
              This Privacy Policy covers the following points:
            </h2>
            <nav aria-label="Privacy policy sections" className="mt-4">
              <ul className="space-y-2 text-sm text-[#4a5b6b]">
                {privacyOutline.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`inline-block leading-6 text-[#104d78] transition hover:text-[#0b93a8] hover:underline ${focusLight}`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article aria-label="Infinium Solution Privacy Policy" className="min-w-0 space-y-6">
            {allSections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`heading-${section.id}`}
                className="scroll-mt-24 rounded-xl border border-[#dce8ee] bg-white p-6 shadow-xs sm:p-8"
              >
                <h2
                  id={`heading-${section.id}`}
                  className="text-xl font-semibold tracking-tight text-[#104d78] sm:text-2xl"
                >
                  {section.heading}
                </h2>

                {section.paragraphs && (
                  <div className="mt-4 space-y-4 text-[15px] leading-7 text-[#415364]">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={`${section.id}-p-${idx}`}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-[#415364]">
                    {section.bullets.map((bullet, idx) => (
                      <li key={`${section.id}-b-${idx}`}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.id === "how-to-opt-out" && (
                  <p className="mt-4 text-[15px] leading-7 text-[#415364]">
                    {privacyOptOutClosing}{" "}
                    <a
                      href={`mailto:${companyEmail}`}
                      className={`font-semibold text-[#0b8297] underline underline-offset-4 hover:text-[#104d78] ${focusLight}`}
                    >
                      {companyEmail}
                    </a>
                  </p>
                )}

                {section.cookies && (
                  <div className="mt-5 overflow-x-auto rounded-lg border border-[#dce8ee]">
                    <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                      <thead className="bg-[#eaf5f7] text-[#104d78]">
                        <tr>
                          <th scope="col" className="border-b border-[#dce8ee] px-4 py-3 font-semibold">
                            Cookie Type
                          </th>
                          <th scope="col" className="border-b border-[#dce8ee] px-4 py-3 font-semibold">
                            Purpose
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#eef3f6] text-[#415364]">
                        {section.cookies.map((cookie) => (
                          <tr key={cookie.name}>
                            <td className="px-4 py-3 font-semibold text-[#104d78]">{cookie.name}</td>
                            <td className="px-4 py-3">{cookie.purpose}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.isContactSection && (
                  <div className="mt-5 space-y-5">
                    <div className="rounded-lg border border-[#dce8ee] bg-[#f7fafc] p-4 text-sm leading-6 text-[#415364]">
                      <p className="text-[11px] font-bold tracking-[0.14em] text-[#0b93a8] uppercase">
                        Official Policy Contact Reference
                      </p>
                      <div className="mt-2 space-y-1">
                        {privacySourceContactLines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                        <a
                          href={`mailto:${companyEmail}`}
                          className={`font-semibold text-[#0b8297] underline underline-offset-4 hover:text-[#104d78] ${focusLight}`}
                        >
                          {companyEmail}
                        </a>
                        <a
                          href="https://www.infinium-solution.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`font-semibold text-[#0b8297] underline underline-offset-4 hover:text-[#104d78] ${focusLight}`}
                        >
                          www.infinium-solution.com
                        </a>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                      {offices.map((office) => (
                        <div
                          key={office.city}
                          className="rounded-lg border border-[#dce8ee] bg-[#fbfdfe] p-4"
                        >
                          <p className="text-[11px] font-bold tracking-[0.14em] text-[#0b93a8] uppercase">
                            {office.country}
                          </p>
                          <h3 className="mt-1 text-base font-semibold text-[#104d78]">{office.city}</h3>
                          <address className="mt-2 text-xs leading-6 text-[#526779] not-italic">
                            {office.lines.map((line) => (
                              <span key={line} className="block">
                                {line}
                              </span>
                            ))}
                          </address>
                          <div className="mt-3 space-y-1 border-t border-[#e8f0f4] pt-2.5 text-xs">
                            {office.phones.map((phone) => (
                              <a
                                key={phone.href}
                                href={phone.href}
                                className={`block font-semibold text-[#104d78] hover:text-[#0b93a8] hover:underline ${focusLight}`}
                              >
                                {phone.label}
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs text-[#526779]">
                      For project enquiries or office details, you can also{" "}
                      <Link
                        href={contactHref}
                        className={`font-semibold text-[#0b8297] underline underline-offset-4 hover:text-[#104d78] ${focusLight}`}
                      >
                        visit our Contact page
                      </Link>
                      .
                    </p>
                  </div>
                )}
              </section>
            ))}
          </article>
        </div>
      </Section>
    </main>
  );
}
