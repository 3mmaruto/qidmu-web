import type { Metadata } from "next";
import { DocsView } from "../views/docs-view";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "The living reference for QIDMU’s operating model, terminology, delivery gates, and release state.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  const referenceData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "QIDMU company reference",
    description:
      "Definitions, operating model, delivery gates, and release states for QIDMU.",
    datePublished: "2026-07-26",
    dateModified: "2026-07-30",
    version: "0.2",
    author: { "@type": "Organization", name: "QIDMU" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(referenceData).replace(/</g, "\\u003c"),
        }}
      />
      <DocsView />
    </>
  );
}
