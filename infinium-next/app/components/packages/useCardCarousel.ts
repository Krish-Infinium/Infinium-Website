"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Index-based scroll carousel used by the Website Packages portfolio and feedback cards.
 * Port of the original page script. The portfolio shows up to 3 cards on desktop and autoplays on every
 * screen size; the feedback cards only scroll/autoplay at phone width. Autoplay pauses on hover and is
 * disabled when the user prefers reduced motion.
 */
export function useCardCarousel(portfolio: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<{ move: (dir: number) => void; start: () => void } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length < 2) return;
    let idx = 0;
    let timer: ReturnType<typeof setInterval> | undefined;

    const visible = () => (window.innerWidth <= 680 ? 1 : portfolio ? Math.min(3, cards.length) : cards.length);
    const stop = () => clearInterval(timer);
    const move = (dir: number) => {
      const max = Math.max(0, cards.length - visible());
      idx += dir;
      if (idx > max) idx = 0;
      if (idx < 0) idx = max;
      el.scrollTo({ left: Math.max(0, cards[idx].offsetLeft - el.offsetLeft), behavior: "smooth" });
    };
    const start = () => {
      stop();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!portfolio && window.innerWidth > 680) return;
      timer = setInterval(() => move(1), 4200);
    };
    api.current = { move, start };

    el.addEventListener("mouseenter", stop);
    el.addEventListener("mouseleave", start);
    window.addEventListener("resize", start);
    start();
    return () => {
      stop();
      el.removeEventListener("mouseenter", stop);
      el.removeEventListener("mouseleave", start);
      window.removeEventListener("resize", start);
    };
  }, [portfolio]);

  const prev = useCallback(() => {
    api.current?.move(-1);
    api.current?.start();
  }, []);
  const next = useCallback(() => {
    api.current?.move(1);
    api.current?.start();
  }, []);

  return { ref, prev, next };
}
