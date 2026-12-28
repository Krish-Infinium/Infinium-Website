import type { Metadata } from "next";
import ServiceLayout from "../components/services/ServiceLayout";
import { serviceMetadata } from "../components/services/metadata";
import { page } from "../data/services/artificial-intelligence-deployment";

export const metadata: Metadata = serviceMetadata(page);

export default function Page() {
  return <ServiceLayout page={page} />;
}
