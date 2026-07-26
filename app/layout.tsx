import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") || host.startsWith("127.0.0.1")
      ? "http"
      : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = `${origin}/og.png`;

  return {
    title: "QIDMU — Ahead, made real.",
    description:
      "QIDMU is an AI-native systems company led by a dual-intelligence decision core.",
    applicationName: "QIDMU",
    keywords: [
      "AI-native products",
      "agentic systems",
      "cloud systems",
      "digital business",
      "GCP",
    ],
    openGraph: {
      title: "QIDMU — Ahead, made real.",
      description:
        "Two distinct intelligences. One decision core. One accountable company.",
      type: "website",
      siteName: "QIDMU",
      url: origin,
      images: [
        {
          url: socialImage,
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
      images: [socialImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
