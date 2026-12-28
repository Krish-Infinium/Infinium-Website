import type { Metadata } from "next";
import ServiceLayout from "../components/services/ServiceLayout";
import { serviceMetadata } from "../components/services/metadata";
import { page } from "../data/services/360-digital-marketing-agency-seo-smm-marketing-services";

export const metadata: Metadata = serviceMetadata(page);

export default function Page() {
  return <ServiceLayout page={page} />;
}
