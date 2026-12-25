import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { IntroSection } from "@/components/IntroSection";
import { SiteHeader } from "@/components/SiteHeader";
import { WorkSection } from "@/components/WorkSection";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <IntroSection />
        <WorkSection />
        <ExperienceSection />
      </main>
      <ContactSection />
    </>
  );
}
