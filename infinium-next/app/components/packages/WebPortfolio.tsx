"use client";

import { useState } from "react";
import { useCardCarousel } from "./useCardCarousel";
import type { WebPackagesPage, WebPortfolioCase } from "../../data/packages/types";

function Case({ c }: { c: WebPortfolioCase }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`pkw-case pkw-reveal pkw-portfolio-${c.key} pkw-portfolio-expandable${open ? " pkw-open" : ""}`}>
      <div className="pkw-case-visual pkw-portfolio-visual">
        <div className="pkw-portfolio-index">{c.index}</div>
        <div className="pkw-portfolio-brand">
          {c.brand.main}
          {c.brand.br && <br />}
          <span>{c.brand.sub}</span>
        </div>
        <div className="pkw-portfolio-orb"></div>
      </div>
      <div className="pkw-case-copy">
        <div className="pkw-tag">{c.tag}</div>
        <h3>{c.title}</h3>
        <p className="pkw-portfolio-support">{c.support}</p>
        <div aria-label="Technical stack" className="pkw-portfolio-tech">
          {c.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <button
          type="button"
          className="pkw-portfolio-expand"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {c.expandLabel} <span>＋</span>
        </button>
        <div className="pkw-portfolio-details" aria-hidden={!open}>
          <div className="pkw-portfolio-detail-title">{c.detailTitle}</div>
          <div className="pkw-portfolio-detail-grid">
            {c.details.map((d) => (
              <div key={d.title} className="pkw-portfolio-detail-item">
                <strong>{d.title}</strong>
                <span>{d.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="pkw-case-meta">
          <span>{c.metaLeft}</span>
          {c.metaRight.href ? (
            <a href={c.metaRight.href} rel="noopener" target="_blank">
              {c.metaRight.label}
            </a>
          ) : (
            <span>{c.metaRight.label}</span>
          )}
        </div>
      </div>
    </article>
  );
}

/** Portfolio slider with expandable case studies ("Explore case study"). */
export default function WebPortfolio({ portfolio }: { portfolio: WebPackagesPage["portfolio"] }) {
  const { ref, prev, next } = useCardCarousel(true);
  return (
    <section className="pkw-section-dark pkw-v34-portfolio" id={portfolio.id}>
      <div className="pkw-container">
        <div className="pkw-case-head pkw-reveal">
          <div>
            <div className="pkw-eyebrow">{portfolio.eyebrow}</div>
            <h2>{portfolio.title}</h2>
          </div>
          <p>{portfolio.intro}</p>
        </div>
        <div aria-label={portfolio.controlsLabel} className="pkw-portfolio-slider-controls">
          <button aria-label={portfolio.prevLabel} className="pkw-portfolio-prev" type="button" onClick={prev}>
            ←
          </button>
          <button aria-label={portfolio.nextLabel} className="pkw-portfolio-next" type="button" onClick={next}>
            →
          </button>
        </div>
        <div className="pkw-case-list" ref={ref}>
          {portfolio.cases.map((c) => (
            <Case key={c.key} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
