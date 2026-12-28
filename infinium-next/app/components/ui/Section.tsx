import type { ReactNode } from "react";

export type Tone = "dark" | "navy" | "light";

const tones: Record<Tone, string> = {
  dark: "bg-brand-ink text-white",
  navy: "bg-brand-navy text-white",
  light: "bg-brand-mist text-brand-text",
};

type SectionProps = {
  /** Anchor id for in-page links. */
  id?: string;
  /** id of the heading that names this section (for assistive technology). */
  labelledBy: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
};

/** Page section with the site's standard width, padding and background tone. */
export default function Section({
  id,
  labelledBy,
  tone = "dark",
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tones[tone]} py-16 sm:py-20 lg:py-24 ${className}`.trim()}
    >
      <div className="inf-container">{children}</div>
    </section>
  );
}
