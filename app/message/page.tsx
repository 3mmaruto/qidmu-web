import type { Metadata } from "next";
import { MessageView } from "../views/message-view";

const citations = [
  "https://archeologie.culture.gouv.fr/ougarit/fr/les-alphabets-ougarit",
  "https://archeologie.culture.gouv.fr/ougarit/fr/un-abecedaire-la-tablette-rs-12033",
  "https://collections.louvre.fr/en/ark:/53355/cl010144705",
  "https://unicode.org/versions/Unicode16.0.0/core-spec/chapter-11/",
  "https://doi.org/10.1163/ej.9789004153486.i-864",
  "https://www.jstor.org/stable/10.5325/j.ctv1bxh4zp",
];

export const metadata: Metadata = {
  title: "The Human Continuum",
  description:
    "QIDMU's contemporary message about giving thought a form that can travel, set beside a rigorously sourced Ugaritic literary moment.",
  alternates: { canonical: "/message" },
  openGraph: {
    title: "The Human Continuum — QIDMU",
    description:
      "The mark did not end silence. It opened a way for thought to travel.",
    type: "article",
    url: "/message",
    images: [
      {
        url: "/images/qidmu-message-chamber.png",
        width: 1536,
        height: 1024,
        alt: "A monumental stone seal divided by a vertical plane of chartreuse light in a dark architectural chamber.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Human Continuum — QIDMU",
    description:
      "The mark did not end silence. It opened a way for thought to travel.",
    images: ["/images/qidmu-message-chamber.png"],
  },
};

export default function MessagePage() {
  const isPublic = process.env.NEXT_PUBLIC_SITE_STAGE === "public";
  const structuredData = isPublic
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://qidmu.com/message#webpage",
            url: "https://qidmu.com/message",
            name: "The Human Continuum — QIDMU",
            description:
              "QIDMU's contemporary message about giving thought a form that can travel, set beside a sourced Ugaritic literary moment.",
            inLanguage: ["en", "ar", "zh-Hans", "ja", "fr", "de", "it", "es"],
            breadcrumb: { "@id": "https://qidmu.com/message#breadcrumb" },
            mainEntity: { "@id": "https://qidmu.com/message#article" },
          },
          {
            "@type": "Article",
            "@id": "https://qidmu.com/message#article",
            headline: "The Human Continuum",
            description:
              "The mark did not end silence. It opened a way for thought to travel.",
            datePublished: "2026-07-31",
            dateModified: "2026-07-31",
            author: { "@id": "https://qidmu.com/#organization" },
            publisher: { "@id": "https://qidmu.com/#organization" },
            citation: citations,
            inLanguage: ["en", "ar", "zh-Hans", "ja", "fr", "de", "it", "es"],
          },
          {
            "@type": "BreadcrumbList",
            "@id": "https://qidmu.com/message#breadcrumb",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "QIDMU",
                item: "https://qidmu.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Message",
                item: "https://qidmu.com/message",
              },
            ],
          },
        ],
      }
    : null;

  return (
    <>
      {structuredData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <MessageView />
    </>
  );
}
