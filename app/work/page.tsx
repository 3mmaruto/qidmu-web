import type { Metadata } from "next";
import { publicSiteUrl } from "../lib/site";
import { WorkView } from "../views/work-view";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Evidence-led records of systems QIDMU has framed, built, verified, and brought to an accountable result.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const isPublic = process.env.NEXT_PUBLIC_SITE_STAGE === "public";
  const collectionData = isPublic ? {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${publicSiteUrl}/work#collection`,
    url: `${publicSiteUrl}/work`,
    name: "QIDMU work",
    description:
      "Evidence-led records of systems built through QIDMU's operating model.",
    hasPart: {
      "@type": "Article",
      name: "Proof 0001 — The QIDMU founding system",
      url: `${publicSiteUrl}/work/qidmu-founding-system`,
    },
  } : null;

  return (
    <>
      {collectionData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(collectionData).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <WorkView />
    </>
  );
}
