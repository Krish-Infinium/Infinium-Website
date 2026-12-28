import type { Metadata } from "next";
import ProductLayout from "../components/work/ProductLayout";
import { productPages } from "../data/products";

const page = productPages["hiring-recruitment-solutions"];

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: `/${page.slug}` },
  openGraph: {
    title: `${page.metaTitle} | Infinium Solution`,
    description: page.metaDescription,
    url: `/${page.slug}`,
    type: "website",
  },
};

export default function Page() {
  return <ProductLayout page={page} />;
}
