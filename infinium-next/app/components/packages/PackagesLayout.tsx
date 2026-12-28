import { Fragment } from "react";
import Link from "next/link";
import Breadcrumb from "../ui/Breadcrumb";
import FaqAccordion from "./FaqAccordion";
import PackageSlider from "./PackageSlider";
import type { PackagesBlock, PackagesPage, PkLink } from "../../data/packages/types";
import "./pks-seo.css";
import "./pks-smo.css";

/** Renders a text with "\n" as <br />. */
function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {part}
        </Fragment>
      ))}
    </>
  );
}

/** Internal paths use next/link; hash, mailto and external links use a plain anchor. */
function PkAnchor({ link, className }: { link: PkLink; className: string }) {
  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} className={className}>
        {link.label}
      </Link>
    );
  }
  return (
    <a href={link.href} className={className}>
      {link.label}
    </a>
  );
}

function Block({ block }: { block: PackagesBlock }) {
  switch (block.t) {
    case "packages":
      return (
        <div className="pks-package-grid">
          {block.items.map((p) => (
            <article key={p.title} className={`pks-package-card${p.featured ? " pks-featured" : ""}`}>
              {p.badge && <span className="pks-package-badge">{p.badge}</span>}
              <div className="pks-package-name">{p.name}</div>
              <h3>{p.title}</h3>
              <div className="pks-package-price">
                {p.price} <small>{p.priceUnit}</small>
              </div>
              <p>{p.text}</p>
              <PkAnchor link={p.cta} className="pks-btn pks-primary pks-package-cta" />
              <div className="pks-package-features">
                {p.groups.map((g) => (
                  <div key={g.title} className="pks-feature-group">
                    <h4>{g.title}</h4>
                    <ul>
                      {g.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="pks-package-foot">{p.foot}</div>
            </article>
          ))}
        </div>
      );

    case "scope":
      return (
        <div className="pks-scope-grid">
          {block.items.map((s) => (
            <article key={s.no} className="pks-scope-card">
              <div className="pks-scope-no">{s.no}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      );

    case "comparison":
      return (
        <div className="pks-comparison-wrap">
          <table className="pks-comparison">
            <thead>
              <tr>
                {block.columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0].text}>
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={[cell.best ? "pks-best" : "", cell.yes ? "pks-yes" : ""].filter(Boolean).join(" ") || undefined}
                    >
                      {cell.text}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "platforms":
      return (
        <div className="pks-platform-grid">
          {block.items.map((p) => (
            <article key={p.title} className="pks-platform-card">
              <div className="pks-platform-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      );

    case "mix":
      return (
        <div className="pks-content-mix">
          {block.items.map((m) => (
            <article key={m.title} className="pks-mix-card">
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              <div className="pks-mix-list">
                {m.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      );

    case "tools":
      return (
        <>
          <div className="pks-tool-grid">
            {block.items.map((tool) => (
              <span key={tool} className="pks-tool-pill">
                {tool}
              </span>
            ))}
          </div>
          {block.note && <p className="pks-tool-note">{block.note}</p>}
        </>
      );

    case "workflow":
      return (
        <div className="pks-workflow">
          {block.items.map((w) => (
            <article key={w.n} className="pks-workflow-step">
              <div className="pks-n">{w.n}</div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      );

    case "related":
      return (
        <PackageSlider trackClass="pks-related-slider" controls={{ prev: block.prev, next: block.next }}>
          {block.items.map((r) => (
            <article key={r.title} className="pks-related-card">
              <div className={`pks-related-visual${r.visual ? ` pks-${r.visual}` : ""}`}>
                <strong>{r.brand}</strong>
              </div>
              <div className="pks-related-copy">
                <div className="pks-tag">{r.tag}</div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </article>
          ))}
        </PackageSlider>
      );

    case "testimonials":
      return (
        <PackageSlider trackClass="pks-testimonial-slider" controls={{ prev: block.prev, next: block.next }}>
          {block.items.map((t) => (
            <article key={t.author} className="pks-testimonial-card">
              <div className="pks-stars">{t.stars}</div>
              <blockquote>{t.quote}</blockquote>
              <div className="pks-testimonial-author">
                <strong>{t.author}</strong>
                <span>{t.meta}</span>
              </div>
            </article>
          ))}
        </PackageSlider>
      );

    case "clients":
      return (
        <PackageSlider trackClass="pks-client-slider">
          {block.items.map((name) => (
            <div key={name} className="pks-client-card">
              {name}
            </div>
          ))}
        </PackageSlider>
      );

    case "faq":
      return (
        <FaqAccordion
          prefix="pks"
          icon="＋"
          className="pks-faq-grid"
          items={block.items}
          initialOpen={block.items.findIndex((i) => i.open)}
        />
      );
  }
}

/**
 * Shared layout for the SEO and SMO package pages. Every piece of text comes from the page data;
 * the two pages keep their own stylesheet scope (pks-w-seo / pks-w-smo) so each design is preserved.
 */
export default function PackagesLayout({ page }: { page: PackagesPage }) {
  const { hero, final } = page;
  const scope = hero.variant === "smo" ? "pks-w-smo" : "pks-w-seo";
  const d = hero.dashboard;
  const barsClass = d.barStyle === "social" ? "pks-social-bars" : "pks-dashboard-bars";
  const rowClass = d.barStyle === "social" ? "pks-social-row" : "pks-bar-row";

  return (
    <div className={scope}>
      <main className="pks-seo-page">
        <Breadcrumb current={page.name} parents={[{ label: "Services", href: "/services" }]} />

        <section className={`pks-seo-hero${hero.variant === "smo" ? " pks-smo-hero" : ""}`}>
          <div className="pks-container pks-seo-hero-grid">
            <div className={hero.variant === "smo" ? "pks-seo-hero-copy" : undefined}>
              <div className="pks-eyebrow">{hero.eyebrow}</div>
              <h1>
                {hero.title} <span className="pks-gradient">{hero.accent}</span>
              </h1>
              <p>{hero.description}</p>
              <div className="pks-seo-actions">
                {hero.actions.map((a) => (
                  <PkAnchor key={a.label} link={a} className={`pks-btn${a.primary ? " pks-primary" : ""}`} />
                ))}
              </div>
              <div className="pks-seo-note">{hero.note}</div>
            </div>
            <div className="pks-seo-dashboard">
              <div className="pks-dashboard-head">
                <span>{d.headLeft}</span>
                <span>{d.headRight}</span>
              </div>
              <div className="pks-dashboard-score">
                <strong>{d.score}</strong>
                <span>
                  <Lines text={d.scoreLabel} />
                </span>
              </div>
              <div className={barsClass}>
                {d.bars.map((bar) => (
                  <div key={bar.label} className={rowClass}>
                    <span>{bar.label}</span>
                    <div className="pks-bar">
                      <i style={{ width: `${bar.value}%` }} />
                    </div>
                    <b>{bar.display}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {page.sections.map((section) => (
          <section
            key={section.id ?? section.title}
            id={section.id}
            className={`pks-section-${section.tone}${section.variant === "tools" ? " pks-tool-section" : ""}`}
          >
            <div className="pks-container">
              <div className="pks-section-intro">
                <div>
                  <div className="pks-eyebrow">{section.eyebrow}</div>
                  <h2>{section.title}</h2>
                </div>
                <p>{section.intro}</p>
              </div>
              {section.blocks.map((block, i) => (
                <Block key={`${block.t}-${i}`} block={block} />
              ))}
            </div>
          </section>
        ))}

        <section className="pks-seo-final" id={final.id}>
          <div className="pks-container">
            <div className="pks-cta-panel">
              <div className="pks-eyebrow">{final.eyebrow}</div>
              <h2>{final.title}</h2>
              <p>{final.text}</p>
              <PkAnchor link={final.cta} className="pks-btn pks-primary" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
