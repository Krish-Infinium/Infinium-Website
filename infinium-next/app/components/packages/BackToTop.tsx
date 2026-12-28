"use client";

import { useEffect, useRef } from "react";

/** Round "back to top" button that appears after scrolling 350px (as on the original page). */
export default function BackToTop() {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onScroll = () => ref.current?.classList.toggle("pkw-visible", window.scrollY > 350);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      id="backTop"
      aria-label="Back to top"
      className="pkw-back-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}
