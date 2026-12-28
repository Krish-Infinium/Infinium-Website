import Link from "next/link";

/** "Home › (parents) › Current page" trail, matching the About page's breadcrumb. */
export default function Breadcrumb({
  current,
  parents = [],
}: {
  current: string;
  parents?: { label: string; href: string }[];
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-[#1c2a37] bg-[#080d14] py-4 text-[13px] text-[#9fb4c7]"
    >
      <div className="inf-container flex items-center gap-3">
        <Link
          href="/"
          className="text-[#b7c8d8] hover:text-brand-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
        >
          Home
        </Link>
        {parents.map((parent) => (
          <span key={parent.href} className="flex items-center gap-3">
            <span aria-hidden="true">›</span>
            <Link
              href={parent.href}
              className="text-[#b7c8d8] hover:text-brand-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
            >
              {parent.label}
            </Link>
          </span>
        ))}
        <span aria-hidden="true">›</span>
        <span aria-current="page">{current}</span>
      </div>
    </nav>
  );
}
