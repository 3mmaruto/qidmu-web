import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QIDMU — Ahead, made real.",
  description:
    "QIDMU designs, builds, and operates AI-native products, cloud systems, and digital businesses.",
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
      "One founder. A field of intelligent agents. One accountable operating system.",
    type: "website",
    siteName: "QIDMU",
  },
  twitter: {
    card: "summary_large_image",
    title: "QIDMU — Ahead, made real.",
    description:
      "AI-native products, cloud systems, and digital businesses—from intent to operation.",
  },
};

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
