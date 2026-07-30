import type { Metadata } from "next";
import { SystemsView } from "../views/systems-view";

export const metadata: Metadata = {
  title: "Systems",
  description:
    "AI-native products, agentic operations, cloud foundations, and business architecture built to reach production.",
  alternates: { canonical: "/systems" },
};

export default function SystemsPage() {
  return <SystemsView />;
}
