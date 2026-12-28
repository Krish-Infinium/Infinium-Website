import type { Tone } from "./Section";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  /** Must match the `labelledBy` of the surrounding Section. */
  id: string;
  description?: string;
  tone?: Tone;
  /** Place the description beside the title on large screens. */
  split?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  id,
  description,
  tone = "dark",
  split = false,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div
      className={
        split ? "grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14" : "max-w-3xl"
      }
    >
      <div>
        {eyebrow && (
          <p
            className={`text-xs font-bold tracking-[0.16em] uppercase ${
              light ? "text-brand-teal" : "text-brand-cyan"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className="mt-3 text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl lg:text-[44px]"
        >
          {title}
        </h2>
      </div>
      {description && (
        <p className={`text-base leading-7 ${light ? "text-[#4a5b6b]" : "text-[#aab7c5]"} ${split ? "" : "mt-4"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
