import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "secondary-light";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "inf-btn-primary bg-[linear-gradient(110deg,#104d78,#0b93a8)] border border-[#0b93a8] text-white hover:bg-[linear-gradient(110deg,#0b93a8,#104d78)] focus-visible:outline-white",
  secondary:
    "inf-btn-secondary border border-white/30 text-white hover:border-brand-cyan hover:text-brand-cyan focus-visible:outline-brand-cyan",
  "secondary-light":
    "inf-btn-secondary border border-[#cbdde5] bg-white/80 text-[#104d78] hover:border-[#104d78] hover:bg-[#104d78] hover:text-white focus-visible:outline-brand-teal",
};

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

/** A call-to-action link. Internal paths use next/link; mailto/tel/http links use a plain anchor. */
export default function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const isWeb = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {isWeb && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
