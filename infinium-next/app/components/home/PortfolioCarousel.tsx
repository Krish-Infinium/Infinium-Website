"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CaseStudy } from "../../data/work";

const visualStyles: Record<string, { bg: string; accent: string; line1: string; line2: string }> = {
  "sitorah-lifecare": {
    bg: "bg-[radial-gradient(circle_at_78%_22%,rgba(105,77,255,0.16),transparent_34%),linear-gradient(135deg,#e9eef7,#dce5f0)]",
    accent: "text-[#104d78]",
    line1: "Sitorah",
    line2: "Lifecare",
  },
  "premium-healthcare-mauritius": {
    bg: "bg-[radial-gradient(circle_at_76%_24%,rgba(39,180,255,0.18),transparent_32%),linear-gradient(135deg,#e5f4fa,#dce8ef)]",
    accent: "text-[#0b93a8]",
    line1: "Premium",
    line2: "Healthcare",
  },
  plusgold: {
    bg: "bg-[radial-gradient(circle_at_78%_22%,rgba(212,168,75,0.24),transparent_32%),linear-gradient(135deg,#f7f0df,#e9e1ce)]",
    accent: "text-[#b0831f]",
    line1: "Plus",
    line2: "Gold",
  },
  jomso: {
    bg: "bg-[radial-gradient(circle_at_78%_22%,rgba(105,77,255,0.16),transparent_34%),linear-gradient(135deg,#e9eef7,#dce5f0)]",
    accent: "text-[#0b93a8]",
    line1: "Jomso",
    line2: "Fashion",
  },
  "bless-flowers": {
    bg: "bg-[radial-gradient(circle_at_76%_24%,rgba(232,113,145,0.18),transparent_32%),linear-gradient(135deg,#f8e9ee,#efe1e6)]",
    accent: "text-[#c95778]",
    line1: "Bless",
    line2: "Flowers",
  },
  "data-nectar": {
    bg: "bg-[radial-gradient(circle_at_76%_24%,rgba(21,155,211,0.18),transparent_32%),linear-gradient(135deg,#e8f1f8,#dce6ef)]",
    accent: "text-[#0b93a8]",
    line1: "Data",
    line2: "Nectar",
  },
};

export default function PortfolioCarousel({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [openSlugs, setOpenSlugs] = useState<Record<string, boolean>>({});
  const indexRef = useRef(0);
  const pausedRef = useRef(false);

  const toggleExpand = (slug: string) => {
    setOpenSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el || caseStudies.length < 2) return;

    const getCards = () => Array.from(el.children).filter((x): x is HTMLElement => x instanceof HTMLElement);
    const getVisible = () => (window.matchMedia("(max-width: 767px)").matches ? 1 : Math.min(3, caseStudies.length));
    const getMax = () => Math.max(0, caseStudies.length - getVisible());

    let timer: ReturnType<typeof setInterval> | null = null;

    const scrollToIdx = (animate = true) => {
      const cards = getCards();
      indexRef.current = Math.min(Math.max(indexRef.current, 0), getMax());
      const target = cards[indexRef.current];
      if (!target) return;
      el.scrollTo({
        left: Math.max(0, target.offsetLeft - el.offsetLeft),
        behavior: animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto",
      });
    };

    const go = (dir: number) => {
      const max = getMax();
      if (max === 0) return;
      indexRef.current += dir;
      if (indexRef.current > max) indexRef.current = 0;
      if (indexRef.current < 0) indexRef.current = max;
      scrollToIdx(true);
    };

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const start = () => {
      stop();
      if (pausedRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (getMax() === 0) return;
      timer = setInterval(() => go(1), 4200);
    };

    const onResize = () => {
      indexRef.current = Math.min(indexRef.current, getMax());
      scrollToIdx(false);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) start();
        else stop();
      },
      { threshold: 0.2 },
    );
    io.observe(el);

    const onEnter = () => stop();
    const onLeave = () => {
      if (!pausedRef.current) start();
    };
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [caseStudies.length]);

  const stepCarousel = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.children).filter((x): x is HTMLElement => x instanceof HTMLElement);
    const visible = window.matchMedia("(max-width: 767px)").matches ? 1 : Math.min(3, cards.length);
    const max = Math.max(0, cards.length - visible);
    if (max === 0) return;
    indexRef.current += dir;
    if (indexRef.current > max) indexRef.current = 0;
    if (indexRef.current < 0) indexRef.current = max;
    const target = cards[indexRef.current];
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: Math.max(0, target.offsetLeft - el.offsetLeft),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div>
      <div className="mb-4 flex justify-end gap-2" aria-label="Portfolio slider controls">
        <button
          type="button"
          onClick={() => stepCarousel(-1)}
          aria-label="Previous portfolio case"
          className="inline-grid h-[42px] w-[42px] cursor-pointer place-items-center rounded-full border border-[#dce8ee] bg-white text-base text-[#104d78] transition hover:-translate-y-0.5 hover:border-[#0b93a8] hover:text-[#0b93a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => stepCarousel(1)}
          aria-label="Next portfolio case"
          className="inline-grid h-[42px] w-[42px] cursor-pointer place-items-center rounded-full border border-[#dce8ee] bg-white text-base text-[#104d78] transition hover:-translate-y-0.5 hover:border-[#0b93a8] hover:text-[#0b93a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
        >
          →
        </button>
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {caseStudies.map((study) => {
          const v = visualStyles[study.slug] ?? {
            bg: "bg-[radial-gradient(circle_at_78%_22%,rgba(105,77,255,0.16),transparent_34%),linear-gradient(135deg,#e9eef7,#dce5f0)]",
            accent: "text-[#0b93a8]",
            line1: study.client,
            line2: "",
          };
          const isOpen = Boolean(openSlugs[study.slug]);

          return (
            <article
              key={study.slug}
              className="inf-card-light inf-case-card flex min-w-0 flex-[0_0_88%] snap-start flex-col overflow-hidden rounded-xl border border-[#dce8ee] bg-white shadow-[0_8px_30px_rgba(16,24,40,0.035)] md:flex-[0_0_calc((100%-32px)/3)]"
            >
              <div
                className={`inf-case-visual relative flex h-[220px] items-end justify-start overflow-hidden p-6 ${v.bg}`}
              >
                <span className="absolute top-5 right-6 text-[10px] font-bold tracking-[0.18em] text-[#64748b]">
                  {study.number}
                </span>
                <p
                  aria-hidden="true"
                  className="relative z-[2] text-[30px] leading-[0.94] font-bold tracking-[-0.05em] text-[#101828]"
                >
                  {v.line1}
                  {v.line2 && (
                    <>
                      <br />
                      <span className={`font-normal ${v.accent}`}>{v.line2}</span>
                    </>
                  )}
                </p>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-9 -bottom-14 h-[180px] w-[180px] rounded-full border border-[#4a70b4]/25 shadow-[0_0_80px_rgba(73,112,255,0.12),inset_0_0_45px_rgba(73,112,255,0.08)]"
                />
              </div>

              <div className="relative z-[1] flex flex-1 flex-col p-6">
                <p className="text-[10px] font-bold tracking-[0.14em] text-[#0b93a8] uppercase">
                  {study.sector}
                </p>
                <h3 className="inf-card-title mt-2.5 text-xl font-semibold tracking-tight text-[#104d78]">
                  {study.title}
                </h3>
                <p className="mt-2.5 flex-1 text-xs leading-relaxed font-medium text-[#526779]">
                  {study.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${study.client} technologies and services`}>
                  {study.tags.slice(0, 6).map((tag) => (
                    <li
                      key={tag}
                      className="border border-[#d9e0e7] bg-[#f8fafc] px-2 py-1 text-[9px] font-semibold tracking-[0.06em] text-[#526071] uppercase"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleExpand(study.slug)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] text-[#8a6a19] uppercase transition hover:text-[#104d78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
                  >
                    Explore case study{" "}
                    <span
                      aria-hidden="true"
                      className={`inline-block text-xs transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                    >
                      ＋
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-3 border-t border-[#e5e7eb] pt-3">
                      <p className="mb-2 text-[10px] font-bold tracking-[0.12em] text-[#8a6a19] uppercase">
                        {study.scopeTitle}
                      </p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {study.scope.map((item) => (
                          <div key={item.title} className="border border-[#e5e7eb] bg-[#fafbfc] p-2.5">
                            <strong className="block text-[11px] text-[#1f2937]">{item.title}</strong>
                            <span className="mt-0.5 block text-[10px] leading-snug text-[#667085]">
                              {item.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e7ebef] pt-4 text-[11px] font-semibold text-[#64748b]">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="font-bold text-[#0b93a8] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
                  >
                    Read case study →
                  </Link>
                  {study.website ? (
                    <a
                      href={study.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#344054] hover:text-[#0b93a8] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
                    >
                      Visit Website ↗<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span>Portfolio {study.number} →</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
