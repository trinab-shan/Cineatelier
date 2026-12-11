import type { Metadata } from "next";
import NavigationPreviewClient from "@/components/navigation/NavigationPreviewClient";

export const metadata: Metadata = {
  title: "Navigation Preview — Deviradhamani Institute of Film Technology",
  description:
    "Phase 2 floating glass navigation preview for desktop, tablet, and mobile.",
};

export default function NavigationPreviewPage() {
  return <NavigationPreviewClient />;
}
