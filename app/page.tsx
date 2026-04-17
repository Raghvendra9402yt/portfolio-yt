import { HeroSection } from "@/components/shared/hero";
import { AboutSection } from "@/components/shared/about-section";
import { ProjectsSection } from "@/components/shared/projects-section";
import { SkillsSection } from "@/components/shared/skills-section";

export default function PortfolioPage() {
  return (
    <main className="relative">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
    </main>
  );
}
