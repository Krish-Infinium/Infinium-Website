"use client";

import Link from "next/link";
import { useState } from "react";
import { contactHref } from "../site-nav";

type FaqItem = { q: string; a: string };

/**
 * Homepage FAQ section ("10 CLEAR ANSWERS" in existing-website/index.html).
 * Light section with blue heading, Ask Our Team CTA, and 6 single-open FAQ accordions.
 */
export default function HomeFaqSection({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-title"
      className="scroll-mt-20 bg-[#f5f7fa] py-20 text-[#104d78] sm:py-24"
    >
      <div className="inf-container grid gap-12 lg:grid-cols-[0.9fr_1.7fr] lg:gap-20">
        <div className="inf-reveal">
          <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#0b93a8] uppercase">
            Clear Answers
          </p>
          <h2
            id="home-faq-title"
            className="mt-3 text-3xl leading-[1.06] font-semibold tracking-tight text-[#104d78] sm:text-5xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#526779]">
            Find answers to common questions about Infinium Solution, our services, delivery
            approach and technology.
          </p>
          <div className="mt-7">
            <Link
              href={contactHref}
              className="inf-btn-secondary inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#cbdde5] bg-white px-6 py-3 text-xs font-bold text-[#104d78] hover:border-[#104d78] hover:bg-[#104d78] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
            >
              Ask Our Team <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div>
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="border-b border-[#dce8ee]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-[15px] font-semibold text-[#104d78] transition hover:text-[#0b93a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
                >
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-xl leading-none font-normal text-[#0b93a8] transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm leading-7 text-[#526779]">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
