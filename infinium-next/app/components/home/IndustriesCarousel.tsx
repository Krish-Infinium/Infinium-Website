"use client";

import { useEffect, useRef } from "react";
import { Icon, industryIcons } from "./icons";

type IndustryItem = { name: string; text: string };

export default function IndustriesCarousel({ industries }: { industries: IndustryItem[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    const cards = Array.from(slider.children).filter((x): x is HTMLElement => x instanceof HTMLElement);
    const media = window.matchMedia("(max-width: 850px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | null = null;
    let visible = true;

    const perView = () => (window.matchMedia("(max-width: 550px)").matches ? 1 : 2);
    const go = (i: number) => {
      indexRef.current = Math.max(0, Math.min(i, cards.length - perView()));
      const target = cards[indexRef.current];
      if (!target) return;
      slider.scrollTo({
        left: target.offsetLeft - cards[0].offsetLeft,
        behavior: reduce.matches ? "auto" : "smooth",
      });
    };
    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    const start = () => {
      stop();
      if (!media.matches || reduce.matches || pausedRef.current || !visible || document.hidden) return;
      timer = setInterval(
        () => go(indexRef.current >= cards.length - perView() ? 0 : indexRef.current + 1),
        4200,
      );
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        start();
      },
      { threshold: 0.15 },
    );
    io.observe(slider);

    const onMediaChange = () => {
      indexRef.current = 0;
      if (media.matches) go(0);
      start();
    };
    media.addEventListener("change", onMediaChange);
    reduce.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    start();

    return () => {
      stop();
      io.disconnect();
      media.removeEventListener("change", onMediaChange);
      reduce.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, [industries.length]);

  const step = (dir: number) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const cards = Array.from(slider.children).filter((x): x is HTMLElement => x instanceof HTMLElement);
    const perView = window.matchMedia("(max-width: 550px)").matches ? 1 : 2;
    const max = Math.max(0, cards.length - perView);
    if (dir < 0) {
      indexRef.current = indexRef.current <= 0 ? max : indexRef.current - 1;
    } else {
      indexRef.current = indexRef.current >= max ? 0 : indexRef.current + 1;
    }
    const target = cards[indexRef.current];
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    slider.scrollTo({
      left: target.offsetLeft - cards[0].offsetLeft,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div>
      <div
        ref={sliderRef}
        id="industry-slider"
        aria-label="Industries we serve"
        onPointerEnter={() => {
          pausedRef.current = true;
        }}
        onPointerLeave={() => {
          pausedRef.current = false;
        }}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-2 [scrollbar-width:none] min-[851px]:grid min-[851px]:grid-cols-3 min-[851px]:gap-[18px] min-[851px]:overflow-visible min-[851px]:p-0 [&::-webkit-scrollbar]:hidden"
      >
        {industries.map((industry) => (
          <article
            key={industry.name}
            className="inf-card-light flex min-h-[190px] flex-[0_0_86%] snap-start flex-col rounded-[18px] border border-[#dce8ee] bg-white p-[26px] text-[#12334b] shadow-[0_8px_28px_rgba(16,77,120,0.05)] sm:flex-[0_0_calc((100%-16px)/2)] min-[851px]:min-h-[200px] min-[851px]:flex-auto"
          >
            <div className="inf-card-icon mb-5 grid h-[49px] w-[49px] place-items-center rounded-[13px] bg-[#e6f5f7] text-[#0b93a8]">
              <Icon className="h-[27px] w-[27px]">{industryIcons[industry.name]}</Icon>
            </div>
            <h3 className="inf-card-title text-[19px] font-semibold text-[#104d78]">{industry.name}</h3>
            <p className="mt-2.5 text-sm leading-[1.7] text-[#526779]">{industry.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-3 min-[851px]:hidden">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous industries"
          className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#bed6df] bg-white text-[22px] text-[#104d78] transition hover:border-[#0b93a8] hover:bg-[#0b93a8] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next industries"
          className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#bed6df] bg-white text-[22px] text-[#104d78] transition hover:border-[#0b93a8] hover:bg-[#0b93a8] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
        >
          →
        </button>
      </div>
    </div>
  );
}
