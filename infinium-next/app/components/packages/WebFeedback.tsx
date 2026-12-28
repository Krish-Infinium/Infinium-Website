"use client";

import { useCardCarousel } from "./useCardCarousel";
import type { WebPackagesPage } from "../../data/packages/types";

/** Client feedback cards (mobile swipe carousel with autoplay). */
export default function WebFeedback({ feedback }: { feedback: WebPackagesPage["feedback"] }) {
  const { ref } = useCardCarousel(false);
  return (
    <section className="pkw-feedback pkw-section-dark">
      <div className="pkw-container pkw-feedback-grid">
        <div className="pkw-feedback-copy pkw-reveal">
          <div className="pkw-eyebrow">{feedback.eyebrow}</div>
          <h2>{feedback.title}</h2>
          <p>{feedback.intro}</p>
          <a className="pkw-btn" href={feedback.cta.href}>
            {feedback.cta.label}
          </a>
        </div>
        <div className="pkw-feedback-cards" ref={ref}>
          {feedback.items.map((f) => (
            <article key={f.name} className="pkw-feedback-card pkw-reveal">
              <div className="pkw-quote-mark">“</div>
              <p>{f.quote}</p>
              <div className="pkw-person">
                <b>{f.name}</b>
                <span>
                  {f.place} ·{" "}
                  <a href={f.url} rel="noopener" target="_blank">
                    {f.linkLabel}
                  </a>
                </span>
              </div>
            </article>
          ))}
        </div>
        <div className="pkw-mobile-carousel-hint">{feedback.hint}</div>
      </div>
    </section>
  );
}
