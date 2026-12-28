import Link from "next/link";
import FaqList from "../ui/FaqList";
import { ContentButton, ContentTextLink } from "./ContentLink";
import { isLive } from "../site-nav";
import type { Block, ServiceSection } from "../../data/services/types";

type Tone = ServiceSection["tone"];

const card = (tone: Tone) =>
  tone === "light"
    ? "inf-card-light rounded-2xl border border-[#dbe5eb] bg-white p-6"
    : "inf-card-dark rounded-2xl border border-white/10 bg-white/[0.04] p-6";
const body = (tone: Tone) => (tone === "light" ? "text-[#4a5b6b]" : "text-[#aab7c5]");
const accent = (tone: Tone) => (tone === "light" ? "text-brand-teal" : "text-brand-cyan");

function gridCols(count: number): string {
  if (count >= 5) return "sm:grid-cols-2 lg:grid-cols-5";
  if (count === 4) return "sm:grid-cols-2 lg:grid-cols-4";
  if (count === 2) return "sm:grid-cols-2";
  return "sm:grid-cols-2 lg:grid-cols-3";
}

/** Renders one content block. Every text value comes from the page data. */
export default function ServiceBlock({
  block,
  tone,
  prefix,
}: {
  block: Block;
  tone: Tone;
  prefix: string;
}) {
  switch (block.t) {
    case "cards": {
      if (block.v === "numbered") {
        return (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {block.items.map((item) => (
              <li key={item.title} className={card(tone)}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold tracking-widest ${accent(tone)}`}>{item.num}</span>
                  <span aria-hidden="true" className={`inf-card-icon text-lg ${accent(tone)}`}>
                    {item.icon}
                  </span>
                </div>
                <h3 className="inf-card-title mt-3 text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className={`mt-2 text-sm leading-7 ${body(tone)}`}>{item.text}</p>
              </li>
            ))}
          </ul>
        );
      }
      if (block.v === "projects") {
        return (
          <ul className="space-y-5">
            {block.items.map((item) => (
              <li key={item.title} className={`${card(tone)} sm:p-8`}>
                <p className={`text-xs font-bold tracking-widest uppercase ${accent(tone)}`}>{item.label}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className={`mt-2 max-w-3xl text-sm leading-7 ${body(tone)}`}>{item.text}</p>
                {item.links && (
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {item.links.length === 1 && !item.links[0].primary ? (
                      <ContentTextLink link={item.links[0]} tone={tone} />
                    ) : (
                      item.links.map((link) => <ContentButton key={link.href} link={link} />)
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        );
      }
      const cols = block.cols === 2 ? "sm:grid-cols-2" : gridCols(block.items.length);
      return (
        <ul className={`grid gap-5 ${cols}`}>
          {block.items.map((item) => (
            <li key={item.title} className={card(tone)}>
              {item.label && (
                <span className={`text-xs font-bold tracking-widest uppercase ${accent(tone)}`}>
                  {item.label}
                </span>
              )}
              <h3 className="inf-card-title mt-3 text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className={`mt-2 text-sm leading-7 ${body(tone)}`}>{item.text}</p>
            </li>
          ))}
        </ul>
      );
    }

    case "steps":
      return (
        <ol className={`grid gap-5 ${gridCols(block.items.length)}`}>
          {block.items.map((item) => (
            <li key={item.title} className={card(tone)}>
              {item.num && (
                <span className={`text-xs font-bold tracking-widest ${accent(tone)}`}>{item.num}</span>
              )}
              <h3 className="inf-card-title mt-3 text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className={`mt-2 text-sm leading-7 ${body(tone)}`}>{item.text}</p>
            </li>
          ))}
        </ol>
      );

    case "faqs":
      return (
        <div className="max-w-3xl">
          <FaqList items={block.items} />
        </div>
      );

    case "tags":
      return (
        <ul className="flex flex-wrap gap-3">
          {block.items.map((tag) => (
            <li
              key={tag}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                tone === "light" ? "border-[#cbd9e2] bg-white" : "border-white/20 bg-white/[0.04]"
              }`}
            >
              {tag}
            </li>
          ))}
        </ul>
      );

    case "text":
      return (
        <div className={`max-w-3xl space-y-4 text-base leading-8 ${body(tone)}`}>
          {block.paras.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      );

    case "note":
      return <p className={`max-w-3xl text-sm leading-7 ${body(tone)}`}>{block.text}</p>;

    case "links":
      return (
        <div className="flex flex-wrap items-center gap-3">
          {block.items.map((link) =>
            link.primary || block.items.length > 1 ? (
              <ContentButton
                key={link.href + link.label}
                link={link}
                variant={link.primary ? "primary" : tone === "light" ? "secondary-light" : "secondary"}
              />
            ) : (
              <ContentTextLink key={link.href + link.label} link={link} tone={tone} />
            ),
          )}
        </div>
      );

    case "heading":
      return <h3 className="mt-4 text-xl font-semibold tracking-tight">{block.text}</h3>;

    case "linkcards":
      return (
        <ul className={`grid gap-5 ${gridCols(block.items.length)}`}>
          {block.items.map((item) => (
            <li key={item.href} className={`${card(tone)} flex flex-col`}>
              <h3 className="inf-card-title text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className={`mt-2 flex-1 text-sm leading-7 ${body(tone)}`}>{item.text}</p>
              <div className="mt-4">
                {isLive(item.href) ? (
                  <Link
                    href={item.href}
                    className={`inline-block text-sm font-bold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      tone === "light"
                        ? "text-brand-teal focus-visible:outline-brand-teal"
                        : "text-brand-cyan focus-visible:outline-brand-cyan"
                    }`}
                  >
                    {item.cta}
                    <span className="sr-only">: {item.title}</span>
                  </Link>
                ) : (
                  <span className={`text-sm ${body(tone)}`}>{item.cta} (coming soon)</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      );

    case "related":
      return (
        <div className="mt-4">
          <h3 className="text-xl font-semibold tracking-tight">{block.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {block.items.map((link) => (
              <li key={link.href}>
                <ContentButton link={link} variant={tone === "light" ? "secondary-light" : "secondary"} />
              </li>
            ))}
          </ul>
        </div>
      );

    case "plans":
      return (
        <ul className={`grid gap-5 ${gridCols(block.items.length)}`}>
          {block.items.map((plan) => (
            <li key={plan.name} className={`${card(tone)} flex flex-col`}>
              <p className={`text-xs font-bold tracking-widest uppercase ${accent(tone)}`}>{plan.name}</p>
              <h3 className="inf-card-title mt-3 text-xl font-semibold tracking-tight">{plan.title}</h3>
              <p className="mt-2 text-sm font-semibold">{plan.sku}</p>
              <p className={`mt-2 flex-1 text-sm leading-7 ${body(tone)}`}>{plan.text}</p>
              <p className="mt-5 text-2xl font-semibold tracking-tight">{plan.price}</p>
              <p className={`text-sm ${body(tone)}`}>{plan.priceNote}</p>
              <div className="mt-5">
                <ContentButton link={plan.cta} />
              </div>
            </li>
          ))}
        </ul>
      );

    case "table": {
      const helpId = `${prefix}-table-help`;
      return (
        <div>
          <p id={helpId} className={`mb-3 text-sm ${body(tone)} lg:hidden`}>
            {block.help}
          </p>
          <div
            role="region"
            tabIndex={0}
            aria-label={block.label}
            aria-describedby={helpId}
            className={`overflow-x-auto rounded-2xl border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
              tone === "light"
                ? "border-[#dbe5eb] bg-white focus-visible:outline-brand-teal"
                : "border-white/10 bg-white/[0.04] focus-visible:outline-brand-cyan"
            }`}
          >
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">{block.caption}</caption>
              <thead>
                <tr className={tone === "light" ? "bg-[#eef4f7]" : "bg-white/[0.06]"}>
                  {block.columns.map((col) => (
                    <th key={col} scope="col" className={`px-4 py-3 font-semibold ${accent(tone)}`}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.label} className={tone === "light" ? "border-t border-[#dbe5eb]" : "border-t border-white/10"}>
                    <th scope="row" className="px-4 py-3 font-semibold">
                      {row.label}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td key={i} className={`px-4 py-3 ${body(tone)}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className={tone === "light" ? "border-t border-[#dbe5eb]" : "border-t border-white/10"}>
                  <th scope="row" className="px-4 py-4 font-semibold">
                    {block.footer.label}
                  </th>
                  {block.footer.links.map((link) => (
                    <td key={link.label} className="px-4 py-4">
                      <ContentButton link={link} />
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      );
    }

    case "split":
      return (
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
          <div className={`${card(tone)} sm:p-8`}>
            <span aria-hidden="true" className={`inf-card-icon inline-block text-2xl ${accent(tone)}`}>
              {block.feature.icon}
            </span>
            <h3 className="inf-card-title mt-3 text-xl font-semibold tracking-tight">{block.feature.title}</h3>
            <p className={`mt-2 text-sm leading-7 ${body(tone)}`}>{block.feature.text}</p>
            {block.feature.metrics && (
              <dl className="mt-6 grid grid-cols-2 gap-4">
                {block.feature.metrics.map((m) => (
                  <div key={m.key}>
                    <dt className={`text-2xl font-semibold ${accent(tone)}`}>{m.key}</dt>
                    <dd className={`text-sm ${body(tone)}`}>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className={`${card(tone)} sm:p-8`}>
            <h3 className="inf-card-title text-xl font-semibold tracking-tight">{block.copy.title}</h3>
            {block.copy.paras.map((p) => (
              <p key={p} className={`mt-3 text-sm leading-7 ${body(tone)}`}>
                {p}
              </p>
            ))}
            {block.copy.link && (
              <div className="mt-5">
                <ContentTextLink link={block.copy.link} tone={tone} />
              </div>
            )}
          </div>
        </div>
      );

    case "panel":
      return (
        <div className={`${card(tone)} sm:p-10`}>
          <p className={`text-xs font-bold tracking-[0.16em] uppercase ${accent(tone)}`}>{block.kicker}</p>
          <h3 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight">{block.title}</h3>
          <p className={`mt-3 max-w-2xl text-sm leading-7 ${body(tone)}`}>{block.text}</p>
          <div className="mt-6">
            <ContentButton link={{ ...block.link, primary: true }} />
          </div>
        </div>
      );

    case "stack":
      return (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {block.cells.map((cell) => (
            <li
              key={cell.title}
              className={`${card(tone)} ${tone === "light" ? "hover:!bg-[#edf8fa]" : ""}`}
            >
              <h3 className="inf-card-title text-base font-semibold tracking-tight">{cell.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cell.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[#cbd9e2] px-3 py-1 text-xs font-semibold text-[#2f4256]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      );

    case "partner":
      return (
        <div className="inf-card-light mt-12 grid gap-6 rounded-2xl border border-[#d3e7db] bg-[#f5faf6] p-6 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">
          <p className="text-3xl font-semibold tracking-tight text-[#153d28]">
            {block.mark}
            <span className="ml-2 text-base font-medium text-[#297548]">{block.markSub}</span>
          </p>
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#297548] uppercase">{block.eyebrow}</p>
            <h3 className="inf-card-title mt-2 text-xl font-semibold tracking-tight text-[#104d78]">{block.title}</h3>
            <p className="mt-2 text-sm leading-7 text-[#4a5b6b]">{block.text}</p>
            <div className="mt-4">
              <ContentTextLink link={block.link} tone="light" />
            </div>
          </div>
        </div>
      );

    case "reviews":
      return (
        <ul className="grid gap-5 lg:grid-cols-3">
          {block.items.map((review) => (
            <li key={review.name} className={`${card(tone)} flex flex-col`}>
              <blockquote className="flex-1">
                <p className={`text-sm leading-7 ${body(tone)}`}>
                  <span aria-hidden="true" className={`mr-1 text-2xl ${accent(tone)}`}>
                    “
                  </span>
                  {review.quote}
                </p>
              </blockquote>
              <p className="mt-5 text-base font-semibold">{review.name}</p>
              <p className={`text-sm ${body(tone)}`}>
                {review.location} <span aria-hidden="true">·</span>{" "}
                <ContentTextLink link={{ label: review.siteLabel, href: review.site }} tone={tone} />
              </p>
            </li>
          ))}
        </ul>
      );

    case "portfolio":
      return (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((item) => (
            <li key={item.name} className={`${card(tone)} flex flex-col`}>
              <p className={`text-xs font-bold tracking-widest uppercase ${accent(tone)}`}>{item.tag}</p>
              <h3 className="inf-card-title mt-3 text-xl font-semibold tracking-tight">{item.name}</h3>
              <p className={`mt-2 flex-1 text-sm leading-7 ${body(tone)}`}>{item.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Project category">
                {item.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[#cbd9e2] px-3 py-1 text-xs font-semibold text-[#2f4256]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <p className={`mt-4 flex flex-wrap items-center gap-x-3 text-sm ${body(tone)}`}>
                <span>{item.category}</span>
                <ContentTextLink link={{ label: item.siteLabel, href: item.site }} tone={tone} />
              </p>
            </li>
          ))}
        </ul>
      );

    case "sub": {
      const id = `${prefix}-${block.id || "sub"}-title`;
      return (
        <div id={block.id || undefined} className="mt-16 scroll-mt-28">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14">
            <div>
              <p className={`text-xs font-bold tracking-[0.16em] uppercase ${accent(tone)}`}>{block.eyebrow}</p>
              <h2 id={id} className="mt-3 text-2xl leading-[1.15] font-semibold tracking-tight sm:text-3xl">
                {block.title}
              </h2>
            </div>
            {block.intro && <p className={`text-base leading-7 ${body(tone)}`}>{block.intro}</p>}
          </div>
          <div className="mt-8 space-y-6">
            {block.blocks.map((b, i) => (
              <ServiceBlock key={i} block={b} tone={tone} prefix={`${prefix}-${i}`} />
            ))}
          </div>
        </div>
      );
    }
  }
}
