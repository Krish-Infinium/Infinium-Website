import type { Metadata } from "next";
import ServiceLayout from "../components/services/ServiceLayout";
import { serviceMetadata } from "../components/services/metadata";
import { page } from "../data/services/hire-dedicated-developers-remote-development-team";

export const metadata: Metadata = serviceMetadata(page);

export default function Page() {
  return <ServiceLayout page={page} />;
}
