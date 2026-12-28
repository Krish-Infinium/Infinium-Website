"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Floating Back to Top button matching the original site's .infinium-back-to-top control. */
export default function GlobalBackToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  // /website-development-packages renders its own scoped .pkw-back-top button.
  const disabled = pathname === "/website-development-packages";

  useEffect(() => {
    if (disabled) return;
    const onScroll = () => setVisible(window.scrollY > 350);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [disabled]);

  if (disabled) return null;

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={scrollToTop}
      className={`infinium-back-to-top${visible ? " is-visible" : ""}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 14 6-6 6 6" />
        <path d="M12 8v12" />
      </svg>
    </button>
  );
}
