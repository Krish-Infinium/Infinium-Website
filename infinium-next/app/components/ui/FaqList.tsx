type FaqItem = { q: string; a: string };

/** Accordion built on native <details>/<summary>: keyboard accessible and works without JavaScript. */
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.q}
          className="group rounded-2xl border border-[#dbe5eb] bg-white transition-colors hover:border-[#0b93a8]"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-4 text-base font-semibold text-[#104d78] transition-colors hover:text-[#0b93a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              aria-hidden="true"
              className="text-2xl leading-none text-brand-teal transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="px-6 pb-5 text-sm leading-7 text-[#4a5b6b]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
