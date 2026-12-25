import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { SiteHeader } from "@/components/SiteHeader";
import { LiveChatSystemCaseStudy } from "@/components/case-studies/LiveChatSystemCaseStudy";

export const metadata: Metadata = {
  title: "In-House Live Chat System",
  description:
    "Replacing Intercom with a scalable internal solution: routing, agent dashboard, and operational control.",
};

export default function LiveChatSystemPage() {
  return (
    <>
      <SiteHeader />
      <LiveChatSystemCaseStudy />
      <ContactSection />
    </>
  );
}
