"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";

/**
 * Horizontal card slider used on the SEO and SMO package pages.
 * Port of the original page script: drag/swipe scrolling, optional prev/next buttons, and
 * autoplay on phone-width screens only (paused on hover/drag, off when the user prefers reduced motion).
 */
export default function PackageSlider({
  trackClass,
  controls,
  children,
}: {
  trackClass: string;
  controls?: { prev: string; next: string };
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const api = useRef<{ start: () => void; stop: () => void } | null>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const step = useCallback((): number => {
    const track = trackRef.current;
    if (!track) return 0;
    const card = track.children[0] as HTMLElement | undefined;
    if (!card) return track.clientWidth;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
    return card.getBoundingClientRect().width + gap;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let timer: ReturnType<typeof setInterval> | null = null;

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    const start = () => {
      stop();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!window.matchMedia("(max-width:680px)").matches) return;
      timer = setInterval(() => {
        track.scrollBy({ left: step(), behavior: "smooth" });
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) {
          track.scrollTo({ left: 0, behavior: "smooth" });
        }
      }, 4200);
    };
    api.current = { start, stop };

    let down = false;
    let startX = 0;
    let startScroll = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      down = true;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.setPointerCapture?.(e.pointerId);
      stop();
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      track.scrollLeft = startScroll - (e.clientX - startX);
    };
    const onEnd = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      track.releasePointerCapture?.(e.pointerId);
      start();
    };
    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onEnd);
    track.addEventListener("pointercancel", onEnd);
    track.addEventListener("mouseenter", stop);
    track.addEventListener("mouseleave", start);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) start();
        else stop();
      },
      { threshold: 0.2 },
    );
    io.observe(track);
    start();

    return () => {
      stop();
      io.disconnect();
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onEnd);
      track.removeEventListener("pointercancel", onEnd);
      track.removeEventListener("mouseenter", stop);
      track.removeEventListener("mouseleave", start);
    };
  }, [step]);

  const nudge = (dir: number) => {
    const track = trackRef.current;
    if (!track) return;
    api.current?.stop();
    track.scrollBy({ left: dir * step(), behavior: "smooth" });
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => api.current?.start(), 6500);
  };

  return (
    <>
      {controls && (
        <div className="pks-slider-controls">
          <button type="button" aria-label={controls.prev} onClick={() => nudge(-1)}>
            ←
          </button>
          <button type="button" aria-label={controls.next} onClick={() => nudge(1)}>
            →
          </button>
        </div>
      )}
      <div ref={trackRef} className={trackClass}>
        {children}
      </div>
    </>
  );
}
