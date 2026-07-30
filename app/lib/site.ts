export const siteRoutes = [
  "",
  "/company",
  "/systems",
  "/origin",
  "/identity",
  "/docs",
] as const;

export const publicSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://qidmu.com";
