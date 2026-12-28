import { Fragment } from "react";
import Link from "next/link";
import BackToTop from "./BackToTop";
import FaqAccordion from "./FaqAccordion";
import WebEnquiryForm from "./WebEnquiryForm";
import WebFeedback from "./WebFeedback";
import WebPortfolio from "./WebPortfolio";
import type { WebPackagesPage } from "../../data/packages/types";
import "./pkw.css";

function Anchor({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

/**
 * Layout for the Website Development Packages page. It has its own design (separate from the SEO/SMO
 * layout) and its own stylesheet scope; all text comes from the page data.
 */
// The mobile card carousels bleed 3px past the viewport edge (same in the original page).
// `overflow-x-clip` on <main> removes the sideways page scroll without changing the visible layout.
export default function WebPackagesLayout({ page }: { page: WebPackagesPage }) {
  const { hero, tech, support, feedback, faq, contact } = page;
  return (
    <main id="packages-page" className="pkw-w overflow-x-clip">
      <section className="pkw-hero">
        <div className="pkw-container pkw-v40-hero-layout">
          <div className="pkw-v35-hero-copy">
            <nav aria-label="Breadcrumb" className="pkw-v35-crumb pkw-inf-breadcrumb">
              <Link href="/">Home</Link>
              <span>›</span>
              <Link href="/services">Services</Link>
              <span>›</span>
              <span>{page.name}</span>
            </nav>
            <div className="pkw-v35-pill">
              <span aria-hidden="true">●</span> {hero.pill}
            </div>
            <div className="pkw-eyebrow">{hero.eyebrow}</div>
            <h1>
              {hero.title} <em>{hero.accent}</em>
            </h1>
            <p>{hero.description}</p>
            <div className="pkw-actions">
              {hero.actions.map((a) => (
                <Anchor key={a.label} href={a.href} className={`pkw-btn${a.secondary ? " pkw-secondary" : ""}`}>
                  {a.label}
                </Anchor>
              ))}
            </div>
          </div>
        </div>
      </section>

      {page.packageSections.map((section) => (
        <section key={section.id} className={`pkw-section pkw-${section.tone}`} id={section.id}>
          <div className="pkw-container">
            <div className="pkw-section-head">
              <div className="pkw-eyebrow">{section.eyebrow}</div>
              <h2>{section.title}</h2>
              <p>{section.intro}</p>
            </div>
            <div className="pkw-grid">
              {section.cards.map((card) => (
                <article key={card.title} className={`pkw-package-card${card.featured ? " pkw-featured" : ""}`}>
                  <div className="pkw-card-top">
                    <span className="pkw-pill">{card.pill}</span>
                    {card.popular && <span className="pkw-popular">{card.popular}</span>}
                  </div>
                  <h3>{card.title}</h3>
                  <p className="pkw-card-desc">{card.desc}</p>
                  <div className="pkw-price">{card.price}</div>
                  <p className="pkw-price-note">{card.priceNote}</p>
                  <Anchor href={card.cta.href} className="pkw-card-cta">
                    {card.cta.label} <span>{card.cta.arrow}</span>
                  </Anchor>
                  <h4>{card.includedTitle}</h4>
                  <ul>
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="pkw-card-meta">
                    {card.meta.map((m) => (
                      <Fragment key={m.label}>
                        <b>{m.label}</b>
                        <span>{m.value}</span>
                      </Fragment>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="pkw-section pkw-light" id={tech.id}>
        <div className="pkw-container">
          <div className="pkw-section-head">
            <div className="pkw-eyebrow">{tech.eyebrow}</div>
            <h2>{tech.title}</h2>
            <p>{tech.intro}</p>
          </div>
          <div className="pkw-tech-grid">
            {tech.items.map((t) => (
              <div key={t.name} className="pkw-tech">
                <strong>{t.name}</strong>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
          <div className="pkw-notice">
            <strong>{tech.notice.label}</strong> {tech.notice.text}
          </div>
        </div>
      </section>

      <WebPortfolio portfolio={page.portfolio} />

      <section className="pkw-section pkw-light pkw-v34-support" id={support.id}>
        <div className="pkw-container">
          <div className="pkw-section-head">
            <div className="pkw-eyebrow">{support.eyebrow}</div>
            <h2>{support.title}</h2>
            <p>{support.intro}</p>
          </div>
          <div className="pkw-support-grid">
            {support.items.map((s) => (
              <div key={s.title} className="pkw-support">
                <b>{s.title}</b>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WebFeedback feedback={feedback} />

      <section className="pkw-faq pkw-section-light">
        <div className="pkw-container pkw-faq-grid">
          <div className="pkw-faq-copy pkw-reveal">
            <div className="pkw-eyebrow">{faq.eyebrow}</div>
            <h2>{faq.title}</h2>
            <p>{faq.intro}</p>
            {/* The original linked to #v35-enquiry, an id that no longer exists on the page; the enquiry form is #contact. */}
            <a className="pkw-btn" href={faq.cta.href}>
              {faq.cta.label}
            </a>
          </div>
          <FaqAccordion prefix="pkw" icon="+" items={faq.items} />
        </div>
      </section>

      <section className="pkw-cta pkw-section-dark pkw-v40-contact" id={contact.id}>
        <div className="pkw-container pkw-cta-grid">
          <div className="pkw-v40-contact-copy">
            <div className="pkw-eyebrow">{contact.eyebrow}</div>
            <h2>
              {contact.title} <span className="pkw-gradient">{contact.accent}</span>
            </h2>
            <p>{contact.text}</p>
            <address className="pkw-consultation-person">
              <strong>{contact.person.name}</strong>
              <span className="pkw-consultation-role">{contact.person.role}</span>
              <div className="pkw-consultation-links">
                <a href={`mailto:${contact.person.email}`}>{contact.person.email}</a>
                <a href={contact.person.phoneHref}>{contact.person.phoneLabel}</a>
              </div>
              <a
                className="pkw-consultation-linkedin"
                href={contact.person.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96C2 21.32 2.69 22 3.55 22h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.52 2.8-1.52 2.99 0 3.55 1.97 3.55 4.53v5.24Z" />
                </svg>
                {contact.person.linkedinLabel} <span aria-hidden="true">↗</span>
              </a>
            </address>
          </div>
          <WebEnquiryForm form={contact.form} />
        </div>
      </section>

      <BackToTop />
    </main>
  );
}
