import type { Metadata } from "next";
import SolutionsPageView from "../components/work/SolutionsPageView";

const description =
  "Explore Infinium Digital Signage, Smart Meeting Room Booking App and Hiring & Recruitment Solutions.";

export const metadata: Metadata = {
  title: "Our Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Our Projects | Infinium Solution",
    description,
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return <SolutionsPageView mode="projects" />;
}
