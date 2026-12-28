import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyLayout from "../../components/work/CaseStudyLayout";
import { caseStudies } from "../../data/work";

type PageParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): PageParams[] {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

/** Trim a summary to a search-snippet length at a word boundary. */
function shorten(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max).replace(/\s+\S*$/, "");
  return `${cut}…`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};

  const title = `${study.client}: ${study.title}`;
  const description = shorten(study.summary);
  return {
    title,
    description,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      title: `${title} | Infinium Solution`,
      description,
      url: `/case-studies/${study.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<PageParams> }) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://infinium-solution.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: "https://infinium-solution.com/case-studies",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: caseStudies[index].client,
        item: `https://infinium-solution.com/case-studies/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CaseStudyLayout
        study={caseStudies[index]}
        previous={caseStudies[index - 1]}
        next={caseStudies[index + 1]}
      />
    </>
  );
}
