export const siteRoutes = [
  "",
  "/company",
  "/systems",
  "/origin",
  "/message",
  "/work",
  "/work/qidmu-founding-system",
  "/identity",
  "/docs",
] as const;

export const publicSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://qidmu.com";
