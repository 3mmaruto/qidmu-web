import type { MetadataRoute } from "next";
import { publicSiteUrl, siteRoutes } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.NEXT_PUBLIC_SITE_STAGE !== "public") {
    return [];
  }

  const modified = new Date("2026-07-30T00:00:00+03:00");

  return siteRoutes.map((route) => ({
    url: `${publicSiteUrl}${route}`,
    lastModified: modified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/company" ? 0.9 : 0.8,
  }));
}
