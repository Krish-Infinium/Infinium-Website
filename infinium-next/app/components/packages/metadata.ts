import type { Metadata } from "next";

/** Page metadata for a package page. Title and description come from the original page. */
export function packagesMetadata(page: { slug: string; metaTitle: string; metaDescription: string }): Metadata {
  const url = `/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${page.metaTitle} | Infinium Solution`,
      description: page.metaDescription,
      url,
      type: "website",
    },
  };
}
