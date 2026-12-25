import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { SiteHeader } from "@/components/SiteHeader";
import { GrowTogetherCaseStudy } from "@/components/case-studies/GrowTogetherCaseStudy";

export const metadata: Metadata = {
  title: "Grow Together (Nangah Sawa)",
  description:
    "End-to-end growth execution: marketplace incentives, retention, and scalable order volume growth.",
};

export default function GrowTogetherPage() {
  return (
    <>
      <SiteHeader />
      <GrowTogetherCaseStudy />
      <ContactSection />
    </>
  );
}
