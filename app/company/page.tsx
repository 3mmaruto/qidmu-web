import type { Metadata } from "next";
import { CompanyView } from "../views/company-view";

export const metadata: Metadata = {
  title: "Company",
  description:
    "How QIDMU is directed: two distinct intelligences in one decision core, with one accountable company.",
  alternates: { canonical: "/company" },
};

export default function CompanyPage() {
  return <CompanyView />;
}
