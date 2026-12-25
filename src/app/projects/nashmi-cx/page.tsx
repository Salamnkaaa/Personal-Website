import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { SiteHeader } from "@/components/SiteHeader";
import { NashmiCxCaseStudy } from "@/components/case-studies/NashmiCxCaseStudy";

export const metadata: Metadata = {
  title: "Nashmi CX",
  description:
    "Building a BPO arm from zero to monetize operational capacity through customer experience, sales, and scalable execution.",
};

export default function NashmiCxPage() {
  return (
    <>
      <SiteHeader />
      <NashmiCxCaseStudy />
      <ContactSection />
    </>
  );
}
