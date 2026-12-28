"use client";

import { useId, useState } from "react";

/**
 * Single-open FAQ accordion shared by the package pages.
 * `prefix` selects the page's stylesheet scope ("pks" = SEO/SMO, "pkw" = website packages).
 */
export default function FaqAccordion({
  prefix,
  items,
  icon,
  initialOpen = -1,
  className,
}: {
  prefix: "pks" | "pkw";
  items: { q: string; a: string }[];
  icon: string;
  initialOpen?: number;
  className?: string;
}) {
  const [open, setOpen] = useState(initialOpen);
  const base = useId();
  return (
    <div className={className}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${base}-faq-${i}`;
        return (
          <div key={item.q} className={`${prefix}-faq-item${isOpen ? ` ${prefix}-open` : ""}`}>
            <button
              type="button"
              className={`${prefix}-faq-q`}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              {item.q}
              <span>{icon}</span>
            </button>
            <div id={panelId} className={`${prefix}-faq-a`}>
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
