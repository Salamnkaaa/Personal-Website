import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { SiteHeader } from "@/components/SiteHeader";
import TalqaOperationsCaseStudy from "@/components/case-studies/TalqaOperationsCaseStudy";

export const metadata: Metadata = {
  title: "Talqa Operations",
  description:
    "Delivery operations optimization case study across Saudi Arabia with a structured, data-driven model.",
};

export default function TalqaOperationsPage() {
  return (
    <>
      <SiteHeader />
      <TalqaOperationsCaseStudy />
      <ContactSection />
    </>
  );
}
