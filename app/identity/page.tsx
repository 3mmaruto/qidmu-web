import type { Metadata } from "next";
import { IdentityView } from "../views/identity-view";

export const metadata: Metadata = {
  title: "Identity",
  description:
    "The QIDMU identity system: wordmark, Ugaritic origin seal, monogram, color, type, imagery, and voice.",
  alternates: { canonical: "/identity" },
};

export default function IdentityPage() {
  return <IdentityView />;
}
