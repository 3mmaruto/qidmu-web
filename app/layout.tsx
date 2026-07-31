import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { LanguageProvider } from "./components/language";
import { SiteShell } from "./components/site-shell";
import { publicSiteUrl } from "./lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "QIDMU is an AI-native systems company directed by a dual-intelligence decision core.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ||
      host.startsWith("127.0.0.1") ||
      host.startsWith("[::1]")
      ? "http"
      : "https");
  const requestOrigin = `${protocol}://${host}`;
  const isPublic = process.env.NEXT_PUBLIC_SITE_STAGE === "public";
  const metadataOrigin = isPublic ? publicSiteUrl : requestOrigin;

  return {
    metadataBase: new URL(metadataOrigin),
    title: {
      default: "QIDMU — Ahead, made real.",
      template: "%s — QIDMU",
    },
    description,
    applicationName: "QIDMU",
    keywords: [
      "AI-native systems",
      "agentic operations",
      "cloud systems",
      "digital products",
      "business architecture",
    ],
    robots: isPublic
      ? { index: true, follow: true }
      : { index: false, follow: false, noarchive: true },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: "QIDMU — Ahead, made real.",
      description:
        "Two distinct intelligences. One decision core. One accountable company.",
      type: "website",
      siteName: "QIDMU",
      url: metadataOrigin,
      images: [
        {
          url: "/og.png",
          width: 1676,
          height: 943,
          alt: "QIDMU — Ahead, made real.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "QIDMU — Ahead, made real.",
      description:
        "Human and artificial intelligence direct an agent network that builds and operates real systems.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isPublic = process.env.NEXT_PUBLIC_SITE_STAGE === "public";
  const structuredData = isPublic
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": "https://qidmu.com/#organization",
            name: "QIDMU",
            url: "https://qidmu.com",
            description,
            foundingDate: "2026-07-26",
          },
          {
            "@type": "WebSite",
            "@id": "https://qidmu.com/#website",
            name: "QIDMU",
            url: "https://qidmu.com",
            publisher: { "@id": "https://qidmu.com/#organization" },
          },
        ],
      }
    : null;

  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {structuredData ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
            }}
          />
        ) : null}
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
