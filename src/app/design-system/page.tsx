import type { Metadata } from "next";
import DesignSystemShowcase from "@/components/design-system/DesignSystemShowcase";

export const metadata: Metadata = {
  title: "Design System — Deviradhamani Institute of Film Technology",
  description:
    "Phase 1 visual foundation: colour palette, local typography, layout, glassmorphism, and motion tokens.",
};

export default function DesignSystemPage() {
  return <DesignSystemShowcase />;
}
