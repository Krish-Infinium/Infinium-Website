import type { Metadata } from "next";
import type { ServicePage } from "../../data/services/types";

/** Page metadata for a service page. Title and description come from the original page. */
export function serviceMetadata(page: ServicePage): Metadata {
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
