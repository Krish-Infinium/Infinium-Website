import Link from "next/link";
import ButtonLink from "../ui/ButtonLink";
import { isLive } from "../site-nav";
import type { ContentLink as ContentLinkData } from "../../data/services/types";

/** Splits a trailing arrow glyph (↗ ↓ → ↘) off a label so assistive technology does not read it. */
export function LabelText({ label }: { label: string }) {
  const match = label.match(/^(.*?)\s*([↗↓→↘])$/u);
  if (!match) return <>{label}</>;
  return (
    <>
      {match[1]} <span aria-hidden="true">{match[2]}</span>
    </>
  );
}

const textLinkBase =
  "inline-block text-sm font-bold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Call-to-action button from page data. A link to a page that has not been
 * migrated yet is shown as a quiet "coming soon" label instead of a dead link.
 */
export function ContentButton({
  link,
  variant,
}: {
  link: ContentLinkData;
  variant?: "primary" | "secondary" | "secondary-light";
}) {
  const kind = variant ?? (link.primary ? "primary" : "secondary");
  if (!isLive(link.href)) {
    return (
      <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-dashed border-current px-6 py-3 text-sm font-semibold opacity-70">
        {link.label.replace(/\s*[↗↓→↘]$/u, "")}
        <span className="text-xs tracking-wide uppercase">Coming soon</span>
      </span>
    );
  }
  return (
    <ButtonLink href={link.href} variant={kind}>
      <LabelText label={link.label} />
    </ButtonLink>
  );
}

/** Inline text link from page data, with the same "coming soon" fallback. */
export function ContentTextLink({
  link,
  tone,
}: {
  link: ContentLinkData;
  tone: "dark" | "light";
}) {
  const light = tone === "light";
  if (!isLive(link.href)) {
    return (
      <span className={`text-sm ${light ? "text-[#56697a]" : "text-[#9fb0c1]"}`}>
        {link.label.replace(/\s*[↗↓→↘]$/u, "")} (coming soon)
      </span>
    );
  }
  const color = light
    ? "text-brand-teal focus-visible:outline-brand-teal"
    : "text-brand-cyan focus-visible:outline-brand-cyan";
  if (link.href.startsWith("http")) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${textLinkBase} ${color}`}>
        <LabelText label={link.label} />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={link.href} className={`${textLinkBase} ${color}`}>
      <LabelText label={link.label} />
    </Link>
  );
}
