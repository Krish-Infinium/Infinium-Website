"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Progressive-enhancement scroll reveal observer matching the original .reveal behavior. */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".inf-reveal"));
    if (targets.length === 0) return;

    document.documentElement.classList.add("inf-reveal-ready");

    // Immediately show elements already inside or above the initial viewport.
    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
      }
    }

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );

    for (const el of targets) {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
