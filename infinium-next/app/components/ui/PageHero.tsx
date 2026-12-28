import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  /** Optional line shown between the title and the description. */
  subtitle?: string;
  /** Optional short labels shown as chips under the buttons. */
  highlights?: string[];
  /** Buttons shown under the description. */
  children?: ReactNode;
};

/** Standard page header for inner pages. Renders the page's single h1. */
export default function PageHero({
  eyebrow,
  title,
  description,
  subtitle,
  highlights,
  children,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_85%_35%,rgba(21,155,211,0.18),transparent_30%),linear-gradient(120deg,#070b11,#0b1728)] py-20 text-white sm:py-28"
    >
      <div className="inf-container">
        <p className="text-xs font-bold tracking-[0.16em] text-brand-cyan uppercase">{eyebrow}</p>
        <h1
          id="page-title"
          className="mt-5 max-w-4xl bg-gradient-to-r from-white via-[#55cbe5] to-brand-blue bg-clip-text text-4xl leading-[1.06] font-semibold tracking-tight text-transparent sm:text-6xl lg:text-7xl"
        >
          {title}
        </h1>
        {subtitle && <p className="mt-5 max-w-3xl text-xl font-medium text-white sm:text-2xl">{subtitle}</p>}
        <p className="mt-6 max-w-2xl text-base leading-8 text-[#aab7c5] sm:text-lg">{description}</p>
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        {highlights && highlights.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Highlights">
            {highlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-[#dbe5ee]"
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
