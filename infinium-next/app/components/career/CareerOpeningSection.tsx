"use client";

import { useState } from "react";
import ButtonLink from "../ui/ButtonLink";
import { companyEmail, contactHref } from "../site-nav";
import { salesHeadOpening } from "../../data/career";
import CareerApplicationForm from "./CareerApplicationForm";

/**
 * Displays Current Opening as a compact clickable card that expands in-place
 * to show the full Sales Head role description on the left alongside the
 * application form on the right.
 */
export default function CareerOpeningSection() {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <button
          type="button"
          aria-expanded={false}
          aria-controls="sales-head-expanded-panel"
          onClick={() => setIsOpen(true)}
          className="inf-card-light group flex w-full cursor-pointer flex-col justify-between rounded-2xl border border-[#dce8ee] bg-white p-7 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
        >
          <div>
            <span className="inline-block rounded-full bg-[#e4f5f8] px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-[#0b8297] uppercase">
              Leadership Position
            </span>
            <h3 className="inf-card-title mt-4 text-2xl font-semibold tracking-tight text-[#104d78]">
              {salesHeadOpening.title}
            </h3>
            <dl className="mt-4 space-y-1.5 text-sm text-[#415364]">
              <div className="flex items-center justify-between gap-2 border-b border-[#eef4f7] pb-1.5">
                <dt className="text-xs font-semibold text-[#56697a]">Experience</dt>
                <dd className="font-semibold text-[#104d78]">{salesHeadOpening.experience}</dd>
              </div>
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <dt className="text-xs font-semibold text-[#56697a]">Education</dt>
                <dd className="text-right font-semibold text-[#104d78]">
                  {salesHeadOpening.education}
                </dd>
              </div>
            </dl>
          </div>

          <span className="mt-6 inline-flex items-center justify-between border-t border-[#e5eef3] pt-4 text-xs font-bold tracking-[0.08em] text-[#0b8297] uppercase transition group-hover:text-[#104d78]">
            <span>View Role &amp; Apply</span>
            <span aria-hidden="true" className="text-sm transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </button>
      </div>
    );
  }

  return (
    <article
      id="sales-head-expanded-panel"
      aria-labelledby="sales-head-heading"
      className="mt-8 rounded-2xl border border-[#dce8ee] bg-white p-6 shadow-xs sm:p-8"
    >
      {/* Top Role Bar */}
      <div className="flex flex-col justify-between gap-5 border-b border-[#e5eef3] pb-6 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
            Leadership Position
          </p>
          <h3
            id="sales-head-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-[#104d78] sm:text-3xl"
          >
            {salesHeadOpening.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <dl className="flex flex-wrap gap-3">
            <div className="rounded-xl border border-[#dce8ee] bg-[#f7fafc] px-4 py-2">
              <dt className="text-[11px] font-bold tracking-[0.14em] text-[#56697a] uppercase">
                Experience
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-[#104d78]">
                {salesHeadOpening.experience}
              </dd>
            </div>
            <div className="rounded-xl border border-[#dce8ee] bg-[#f7fafc] px-4 py-2">
              <dt className="text-[11px] font-bold tracking-[0.14em] text-[#56697a] uppercase">
                Education
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-[#104d78]">
                {salesHeadOpening.education}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            aria-expanded={true}
            aria-controls="sales-head-expanded-panel"
            onClick={() => setIsOpen(false)}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#cbdde5] bg-white px-4 py-2 text-xs font-bold text-[#104d78] transition hover:border-[#104d78] hover:bg-[#f3f7fa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
          >
            <span>Close Role</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>

      {/* Two-Column Split: Job Details Left | Application Form Beside It on Right */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        {/* Left Pane: Full Job Role Description */}
        <div className="space-y-6">
          <div>
            <h4 className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
              Desired Skills
            </h4>
            <p className="mt-2.5 text-sm leading-7 text-[#415364]">
              {salesHeadOpening.desiredSkills}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
              Job Summary
            </h4>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#415364]">
              {salesHeadOpening.jobSummary.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e5eef3] pt-5">
            <p className="text-xs leading-6 text-[#526779]">
              Questions about this opening? Email{" "}
              <a
                href={`mailto:${companyEmail}?subject=Application%20-%20Sales%20Head`}
                className="font-semibold text-[#0b8297] underline underline-offset-4 hover:text-[#104d78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
              >
                {companyEmail}
              </a>
              .
            </p>
            <ButtonLink href={contactHref} variant="secondary-light">
              Contact Our Team <span aria-hidden="true">→</span>
            </ButtonLink>
          </div>
        </div>

        {/* Right Pane: Embedded Application Form */}
        <div
          id="apply"
          className="rounded-2xl border border-[#dce8ee] bg-[#f7fafc] p-5 sm:p-7"
        >
          <p className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
            Sales Head Application
          </p>
          <h4 className="mt-1.5 text-xl font-semibold tracking-tight text-[#104d78]">
            Apply for this Position
          </h4>
          <p className="mt-1.5 mb-6 text-xs leading-6 text-[#526779]">
            Submit your personal, compensation, and experience details along with your CV to apply
            for the Sales Head role.
          </p>
          <CareerApplicationForm embedded />
        </div>
      </div>
    </article>
  );
}
