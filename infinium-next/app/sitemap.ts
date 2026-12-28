import type { MetadataRoute } from "next";
import { implementedPaths } from "./components/site-nav";

const SITE_URL = "https://infinium-solution.com";

const highPriorityPaths = new Set([
  "/",
  "/services",
  "/ai-development",
  "/solutions",
  "/projects",
  "/case-studies",
  "/clients",
  "/about",
  "/career",
  "/contact",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const uniquePublicPaths = Array.from(new Set(implementedPaths)).filter(
    (path) => path.startsWith("/") && !path.startsWith("/api/"),
  );

  return uniquePublicPaths.map((path) => {
    const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    const priority = path === "/" ? 1.0 : highPriorityPaths.has(path) ? 0.8 : 0.7;
    const changeFrequency = path === "/" || path === "/career" ? "weekly" : "monthly";

    return {
      url,
      changeFrequency,
      priority,
    };
  });
}
