import type { Metadata } from "next";
import WebPackagesLayout from "../components/packages/WebPackagesLayout";
import { packagesMetadata } from "../components/packages/metadata";
import { page } from "../data/packages/website-development-packages";

export const metadata: Metadata = packagesMetadata(page);

export default function Page() {
  return <WebPackagesLayout page={page} />;
}
