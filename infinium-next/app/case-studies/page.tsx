import type { Metadata } from "next";
import Breadcrumb from "../components/ui/Breadcrumb";
import ButtonLink from "../components/ui/ButtonLink";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import CaseStudyCard, { ShopifyProjectCard } from "../components/work/CaseStudyCard";
import CategoryFilter from "../components/work/CategoryFilter";
import { contactHref } from "../components/site-nav";
import { additionalShopifyProjects, categories, libraryEntries } from "../data/work";

const description =
  "Explore real projects featured in Infinium Solution's portfolio, spanning fintech, e-commerce, web development and mobile app development.";

export const metadata: Metadata = {
  title: "Case Studies",
  description,
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies | Infinium Solution",
    description,
    url: "/case-studies",
    type: "website",
  },
};

export default function CaseStudiesPage() {
  const entries = libraryEntries.map((entry) => ({
    id: entry.id,
    categories: entry.categories,
    node: <CaseStudyCard entry={entry} />,
  }));

  return (
    <main>
      <Breadcrumb current="Case Studies" />
      <PageHero
        eyebrow="Our Work / Case Studies"
        title="Digital ideas. Meaningful impact."
        description="Explore real projects featured in our portfolio, spanning fintech, e-commerce, web development and mobile app development."
        highlights={["Web", "Commerce", "Mobile", "Marketing"]}
      >
        <ButtonLink href="#case-library">
          Explore Projects <span aria-hidden="true">↓</span>
        </ButtonLink>
      </PageHero>

      <Section id="case-library" labelledBy="case-library-title" tone="light">
        <SectionHeading
          eyebrow="Project Library"
          title="Find work by category."
          id="case-library-title"
          description="Browse client work by service. Projects whose category has not been confirmed are listed under Other Projects."
          tone="light"
          split
        />
        <div className="mt-10">
          <CategoryFilter categories={categories} entries={entries} label="Filter projects by category" />
        </div>
      </Section>

      <Section id="shopify-projects" labelledBy="shopify-title" tone="dark">
        <SectionHeading
          eyebrow="Shopify Portfolio"
          title="Additional Shopify Projects"
          id="shopify-title"
          description="More Shopify stores from Infinium Solution’s B2B portfolio, as listed on our Shopify development page."
          split
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {additionalShopifyProjects.map((project) => (
            <li key={project.name}>
              <ShopifyProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="case-cta-title" tone="navy">
        <div className="max-w-2xl">
          <h2
            id="case-cta-title"
            className="text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl"
          >
            Let’s Build Your Next Digital Product.
          </h2>
          <p className="mt-4 text-base leading-7 text-[#aab7c5]">
            Tell us about your project and we’ll get back to you with a focused approach for
            design, engineering and growth.
          </p>
          <div className="mt-8">
            <ButtonLink href={contactHref}>
              Start a Project <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
        </div>
      </Section>
    </main>
  );
}
