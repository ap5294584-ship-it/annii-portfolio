import { Header } from "@/components/navigation/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StoryProofSection } from "@/components/sections/StoryProofSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ContactSection } from "@/components/sections/ContactSection";

/**
 * Main portfolio route composed as a Server Component shell.
 * Interactive islands (Lenis, GSAP/SplitType reveals, Framer Motion drawers,
 * Three.js/GLSL chrome sculptures & shader plates) hydrate selectively.
 */
export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <StoryProofSection />
        <EducationSection />
        <ReviewsSection />
      </main>
      <ContactSection />
    </>
  );
}
