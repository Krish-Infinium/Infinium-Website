import Link from "next/link";
import { isLive } from "../site-nav";

type DetailLinkProps = {
  href: string;
  label: string;
  tone?: "dark" | "light";
};

/**
 * Link to a detail page. If that page has not been migrated yet, it shows a
 * quiet "coming soon" note instead of a link that would 404.
 */
export default function DetailLink({ href, label, tone = "dark" }: DetailLinkProps) {
  const light = tone === "light";
  if (isLive(href)) {
    return (
      <Link
        href={href}
        className={`text-sm font-bold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
          light
            ? "text-brand-teal focus-visible:outline-brand-teal"
            : "text-brand-cyan focus-visible:outline-brand-cyan"
        }`}
      >
        {label} <span aria-hidden="true">→</span>
      </Link>
    );
  }
  return (
    <span className={`text-sm ${light ? "text-[#56697a]" : "text-[#9fb0c1]"}`}>
      Detail page coming soon
    </span>
  );
}
