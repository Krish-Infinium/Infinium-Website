import type { Metadata } from "next";
import ButtonLink from "./components/ui/ButtonLink";
import { contactHref } from "./components/site-nav";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center bg-brand-ink py-24 text-white">
      <div className="inf-container">
        <p className="text-xs font-bold tracking-[0.16em] text-brand-cyan uppercase">Error 404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          We couldn’t find that page.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-8 text-[#aab7c5]">
          The page may have moved, or it may not be part of the new Infinium website yet. These
          pages are ready to explore:
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to Homepage</ButtonLink>
          <ButtonLink href="/about" variant="secondary">
            About Us
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary">
            Our Projects
          </ButtonLink>
          <ButtonLink href="/case-studies" variant="secondary">
            Case Studies
          </ButtonLink>
          <ButtonLink href={contactHref} variant="secondary">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
