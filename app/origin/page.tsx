import type { Metadata } from "next";
import { OriginView } from "../views/origin-view";

export const metadata: Metadata = {
  title: "Origin",
  description:
    "The documented Ugaritic origin of QIDMU: Q-D-M, east, and a contemporary decision about where to face next.",
  alternates: { canonical: "/origin" },
};

export default function OriginPage() {
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "The origin of QIDMU",
    description:
      "A sourced account of the Ugaritic signs Q-D-M, ancient Ugarit, and QIDMU's contemporary interpretation.",
    datePublished: "2026-07-26",
    dateModified: "2026-07-30",
    author: { "@type": "Organization", name: "QIDMU" },
    citation: [
      "https://archeologie.culture.gouv.fr/ougarit/fr/les-alphabets-ougarit",
      "https://archeologie.culture.gouv.fr/ougarit/fr/corpus-et-langue-la-documentation-textuelle-dougarit",
      "https://whc.unesco.org/en/tentativelists/1292/",
      "https://www.unicode.org/charts/PDF/U10380.pdf",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleData).replace(/</g, "\\u003c"),
        }}
      />
      <OriginView />
    </>
  );
}
