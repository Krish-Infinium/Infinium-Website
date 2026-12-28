import type { Metadata } from "next";
import SolutionsPageView from "../components/work/SolutionsPageView";

const description =
  "Explore Infinium Digital Signage, Smart Meeting Room Booking App and Hiring & Recruitment Solutions.";

export const metadata: Metadata = {
  title: "Our Solutions",
  description,
  alternates: { canonical: "/solutions" },
  openGraph: {
    title: "Our Solutions | Infinium Solution",
    description,
    url: "/solutions",
    type: "website",
  },
};

export default function SolutionsPage() {
  return <SolutionsPageView mode="solutions" />;
}
