import type { Metadata } from "next";
import { publicSiteUrl } from "../../lib/site";
import { FoundingProofView } from "../../views/founding-proof-view";

export const metadata: Metadata = {
  title: "QIDMU Founding System — Proof 0001",
  description:
    "How a human–AI decision core turned an ambiguous company idea into a sourced identity, operating model, multi-route platform, and verified release system.",
  alternates: { canonical: "/work/qidmu-founding-system" },
  openGraph: {
    title: "The first system QIDMU built was QIDMU.",
    description:
      "Proof 0001: an inspectable record of the decisions, artifacts, controls, and boundaries behind QIDMU's founding system.",
    type: "article",
    images: [
      {
        url: "/images/qidmu-genesis.png",
        width: 1672,
        height: 941,
        alt: "QIDMU founding system — Proof 0001",
      },
    ],
  },
};

export default function FoundingSystemPage() {
  const isPublic = process.env.NEXT_PUBLIC_SITE_STAGE === "public";
  const caseData = isPublic ? {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${publicSiteUrl}/work/qidmu-founding-system#article`,
        identifier: "QIDMU-PROOF-0001",
        headline: "Proof 0001 — The QIDMU Founding System",
        description:
          "A transparent record of QIDMU applying its own operating model to create the company platform.",
        articleSection: "Work",
        version: "Build 03",
        author: { "@id": `${publicSiteUrl}/#organization` },
        publisher: { "@id": `${publicSiteUrl}/#organization` },
        about: [
          "AI-native operating models",
          "agentic execution",
          "digital identity systems",
          "company platform architecture",
        ],
        isPartOf: { "@id": `${publicSiteUrl}/work#collection` },
        mainEntityOfPage: {
          "@id": `${publicSiteUrl}/work/qidmu-founding-system`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "QIDMU",
            item: publicSiteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${publicSiteUrl}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Proof 0001",
            item: `${publicSiteUrl}/work/qidmu-founding-system`,
          },
        ],
      },
    ],
  } : null;

  return (
    <>
      {caseData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(caseData).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <FoundingProofView />
    </>
  );
}
