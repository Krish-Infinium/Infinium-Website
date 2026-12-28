import Image from "next/image";
import Link from "next/link";
import {
  companyEmail,
  companyLinks,
  footerAiLinks,
  footerServiceLinks,
  marketplaceLinks,
  offices,
  projectLinks,
  socialLinks,
  type NavLink,
} from "./site-nav";
import NavItem from "./NavItem";

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor">
      <path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5H17V3.9c-.3 0-1.2-.1-2.3-.1-2.4 0-4 1.4-4 4V10H8v3h2.7v8z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.7" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor">
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.3 18H5.7V9.5h2.6V18zM7 8.4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM18.3 18h-2.6v-4.2c0-1-.2-2-1.5-2s-1.8 1-1.8 2V18H9.8V9.5h2.5v1.2h.1a2.8 2.8 0 0 1 2.5-1.4c2.7 0 3.4 1.7 3.4 3.9V18z" />
    </svg>
  );
}

const headingClass =
  "text-[13px] font-bold tracking-[0.12em] text-[#46c4d1] uppercase after:mt-2.5 after:block after:w-11 after:border-b after:border-[#28858f]";

function FooterLinks({
  links,
  twoColumn = false,
  highlightLast = false,
}: {
  links: NavLink[];
  twoColumn?: boolean;
  highlightLast?: boolean;
}) {
  return (
    <ul
      className={
        twoColumn
          ? "mt-5 grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2"
          : "mt-5 grid grid-cols-1 gap-y-2"
      }
    >
      {links.map((item, idx) => {
        const isLastHighlight = highlightLast && idx === links.length - 1;
        return (
          <li key={item.href} className={isLastHighlight ? "mt-1.5" : undefined}>
            <NavItem
              item={item}
              className={
                isLastHighlight
                  ? "block text-sm leading-relaxed font-bold text-[#46c4d1] transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  : "block text-sm leading-relaxed text-[#8d9baa] transition hover:text-[#d7edf5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              }
              disabledClassName="flex items-center gap-2 text-sm leading-relaxed text-[#7c8c9c]"
              badgeClassName="rounded-full border border-white/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#a9b8c5] uppercase"
            />
          </li>
        );
      })}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#04070b] text-white">
      <div className="inf-container py-14">
        <section id="offices" aria-labelledby="office-heading" className="border-b border-white/10 pb-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#46c4d1] uppercase">
                Global Presence
              </p>
              <h2
                id="office-heading"
                className="mt-2.5 text-2xl leading-[1.08] font-semibold tracking-tight sm:text-4xl"
              >
                Technology &amp; digital expertise across multiple markets.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#8492a3]">
              Our international office presence helps us support clients across regions while
              delivering technology, design and digital solutions with a global perspective.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {offices.map((office) => (
              <article
                key={office.city}
                className="inf-presence-card rounded-lg border border-[#1b2938] bg-[linear-gradient(145deg,#09111b,#060a10)] p-6"
              >
                <div className="relative z-[1]">
                  <span
                    aria-hidden="true"
                    className="mb-4 inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#26394e] text-sm text-[#8bc5ff]"
                  >
                    ⌖
                  </span>
                  <p className="mb-3 text-[11px] tracking-[0.16em] text-[#8da4bd] uppercase">
                    {office.index} · {office.country}
                  </p>
                  <h3 className="text-[21px] font-semibold">{office.city}</h3>
                  <address className="mt-3 text-xs leading-[1.8] text-[#8392a4] not-italic">
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <div className="mt-5 space-y-1.5 text-xs text-[#8392a4]">
                    <p>
                      Email:{" "}
                      <a
                        href={`mailto:${companyEmail}`}
                        className="text-cyan-200 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                      >
                        {companyEmail}
                      </a>
                    </p>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>Phone:</span>
                      {office.phones.map((phone, phoneIdx) => (
                        <span key={phone.href} className="inline-flex items-center gap-2">
                          {phoneIdx > 0 && <span aria-hidden="true" className="text-[#4a5c70]">·</span>}
                          <a
                            href={phone.href}
                            className="whitespace-nowrap text-cyan-200 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                          >
                            {phone.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.1fr_2fr_1fr_0.8fr_1.05fr] xl:gap-7">
          <div className="lg:col-span-3 xl:col-span-1">
            <Image
              src="/infinium-logo-white.png"
              alt="Infinium Solution"
              width={180}
              height={62}
              className="h-auto w-[150px] object-contain"
            />
            <p className="mt-4 max-w-[260px] text-xs leading-relaxed text-[#788696]">
              Technology, innovation and digital products for ambitious businesses.
            </p>
            <ul className="mt-4 flex gap-2" aria-label="Social media">
              {socialLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="inline-grid h-9 w-9 place-items-center rounded-full border border-[#385063] text-[#d7edf5] transition hover:border-[#46c4d1] hover:bg-[#104d78] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    {item.label.includes("Facebook") ? (
                      <FacebookIcon />
                    ) : item.label.includes("Instagram") ? (
                      <InstagramIcon />
                    ) : (
                      <LinkedInIcon />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Services" className="sm:col-span-2 lg:col-span-2 xl:col-span-1">
            <h2 className={headingClass}>Services</h2>
            <FooterLinks links={footerServiceLinks} twoColumn />
            <h3 className={`mt-7 text-[12px] ${headingClass}`}>
              Marketplace &amp; Store Management
            </h3>
            <FooterLinks links={marketplaceLinks} twoColumn />
          </nav>

          <nav aria-label="AI Development">
            <h2 className={headingClass}>AI Development</h2>
            <FooterLinks links={footerAiLinks} highlightLast />
          </nav>

          <nav aria-label="Company">
            <h2 className={headingClass}>Company</h2>
            <FooterLinks links={companyLinks} />
          </nav>

          <nav aria-label="Projects">
            <h2 className={headingClass}>Projects</h2>
            <FooterLinks links={projectLinks} />
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-5 text-[11px] text-[#788595] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Infinium Solution. All Rights Reserved.</p>
          <p>
            <Link
              href="/privacy-policy"
              className="text-[#a9b7c6] underline-offset-2 transition hover:text-cyan-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              Privacy Policy
            </Link>{" "}
            · Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
