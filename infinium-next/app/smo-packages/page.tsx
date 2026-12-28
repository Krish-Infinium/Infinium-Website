import type { Metadata } from "next";
import PackagesLayout from "../components/packages/PackagesLayout";
import { packagesMetadata } from "../components/packages/metadata";
import { page } from "../data/packages/smo-packages";

export const metadata: Metadata = packagesMetadata(page);

export default function Page() {
  return <PackagesLayout page={page} />;
}
