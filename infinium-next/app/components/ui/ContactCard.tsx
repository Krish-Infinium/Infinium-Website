import { companyEmail } from "../site-nav";
import { contactDetails } from "../../data/home";

const link =
  "text-brand-cyan underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan";

/** Verified contact details, as published on the original Infinium website. */
export default function ContactCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8">
      <p className="text-lg font-semibold">{contactDetails.person}</p>
      <p className="text-sm text-[#aab7c5]">{contactDetails.role}</p>
      <dl className="mt-6 space-y-4 text-sm">
        <div>
          <dt className="text-xs font-bold tracking-widest text-[#8493a4] uppercase">Email</dt>
          <dd className="mt-1">
            <a href={`mailto:${companyEmail}`} className={link}>
              {companyEmail}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold tracking-widest text-[#8493a4] uppercase">Phone</dt>
          <dd className="mt-1">
            <a href={contactDetails.phoneHref} className={link}>
              {contactDetails.phoneLabel}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold tracking-widest text-[#8493a4] uppercase">LinkedIn</dt>
          <dd className="mt-1">
            <a href={contactDetails.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
              Connect on LinkedIn <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
