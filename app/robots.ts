import type { MetadataRoute } from "next";
import { publicSiteUrl } from "./lib/site";

export default function robots(): MetadataRoute.Robots {
  const isPublic = process.env.NEXT_PUBLIC_SITE_STAGE === "public";

  if (!isPublic) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${publicSiteUrl}/sitemap.xml`,
    host: publicSiteUrl,
  };
}
