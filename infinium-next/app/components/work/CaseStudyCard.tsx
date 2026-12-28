import Image from "next/image";
import DetailLink from "../ui/DetailLink";
import type { LibraryEntry, ShopifyProject } from "../../data/work";

const extLink =
  "text-sm font-bold text-brand-teal underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

/** Client logo if one exists, otherwise a neutral text tile. No project imagery is used. */
function Mark({ name, logo }: { name: string; logo?: { src: string; alt: string } }) {
  if (logo) {
    return (
      <div className="flex h-20 items-center justify-center rounded-xl border border-[#e1e9ee] bg-white p-3">
        <div className="relative h-full w-full">
          <Image src={logo.src} alt={logo.alt} fill sizes="240px" className="object-contain" />
        </div>
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className="flex h-20 items-center justify-center rounded-xl bg-brand-navy text-2xl font-semibold tracking-wider text-brand-cyan"
    >
      {initials(name)}
    </div>
  );
}

/** Card for the case-study library. Links appear only where the destination exists. */
export default function CaseStudyCard({ entry }: { entry: LibraryEntry }) {
  const headingId = `entry-${entry.id}`;
  const detailLabel = entry.detailHref?.startsWith("/case-studies/")
    ? "Read case study"
    : "Explore project";

  return (
    <article
      id={entry.id}
      aria-labelledby={headingId}
      className="inf-card-light flex h-full scroll-mt-24 flex-col rounded-2xl border border-[#dbe5eb] bg-white p-6"
    >
      <Mark name={entry.name} logo={entry.logo} />
      <p className="mt-5 text-xs font-bold tracking-[0.12em] text-brand-teal uppercase">
        {entry.sector}
      </p>
      <h3 id={headingId} className="inf-card-title mt-2 text-2xl font-semibold tracking-tight">
        {entry.name}
      </h3>
      {entry.title && <p className="mt-1 text-base font-semibold text-[#1d3345]">{entry.title}</p>}
      <p className="mt-3 flex-1 text-sm leading-7 text-[#4a5b6b]">{entry.summary}</p>
      {entry.tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${entry.name} technologies and services`}>
          {entry.tags.slice(0, 5).map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-[#cfdce5] px-3 py-1 text-xs font-semibold text-[#3a4d5e]"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-5 flex flex-col items-start gap-3">
        {entry.detailHref && <DetailLink href={entry.detailHref} label={detailLabel} tone="light" />}
        {entry.website && (
          <a href={entry.website} target="_blank" rel="noopener noreferrer" className={extLink}>
            Visit {entry.name} website <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {entry.extraLink && (
          <a href={entry.extraLink.href} target="_blank" rel="noopener noreferrer" className={extLink}>
            {entry.extraLink.label} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

/** Simple text card for the additional Shopify projects (name, sector and link only). */
export function ShopifyProjectCard({ project }: { project: ShopifyProject }) {
  const headingId = `shopify-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <article
      aria-labelledby={headingId}
      className="inf-card-dark flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6"
    >
      <p className="text-xs font-bold tracking-[0.12em] text-brand-cyan uppercase">{project.sector}</p>
      <h3 id={headingId} className="inf-card-title mt-2 text-xl font-semibold tracking-tight">
        {project.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-[#aab7c5]">{project.note}</p>
      <a
        href={project.website}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 text-sm font-bold text-brand-cyan underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
      >
        Visit {project.name} website <span aria-hidden="true">↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </article>
  );
}
