// src/app/page.tsx
import AmbientCanvasLoader from "@/components/three/AmbientCanvasLoader";
import Navbar from "@/components/ui/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import FooterYear from "@/components/ui/FooterYear";
import HeroAboutStage from "@/components/sections/HeroAboutStage";
import ProjectsSection from "@/components/sections/ProjectsSection";
import MobileApplicationsSection from "@/components/sections/MobileApplicationsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import FounderJourneySection from "@/components/sections/FounderJourneySection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#050508]">
      <AmbientCanvasLoader />
      <CustomCursor />
      <Navbar />

      <main>
        <HeroAboutStage />
        <ProjectsSection />
        <MobileApplicationsSection />
        <SkillsSection />
        <FounderJourneySection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8 text-center text-xs text-zinc-500">
        <p>
          &copy; <FooterYear /> Hashir. Built with Next.js, Three.js &amp; GSAP.
        </p>
      </footer>
    </div>
  );
}
