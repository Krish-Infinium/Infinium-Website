"use client";

import { useState } from "react";

/**
 * Optional background video. Nothing is downloaded until the visitor presses
 * the button, so the hero loads fast on the poster image alone.
 */
export default function HeroVideoToggle({ src }: { src: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <>
      {playing && (
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        aria-pressed={playing}
        className="absolute right-4 bottom-4 z-[3] inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-brand-ink/80 px-4 py-2 text-xs font-bold text-white backdrop-blur hover:border-brand-cyan hover:text-brand-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan sm:right-6 sm:bottom-6"
      >
        <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
        {playing ? "Pause background video" : "Play background video"}
      </button>
    </>
  );
}
