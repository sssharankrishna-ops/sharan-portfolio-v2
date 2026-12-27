import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/about/AboutSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { AchievementsSection } from "@/components/achievements/AchievementsSection";
import { CodingSection } from "@/components/coding/CodingSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { CertificationsSection } from "@/components/certifications/CertificationsSection";
import { EducationCommunitySection } from "@/components/education/EducationCommunitySection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <AchievementsSection />
        <CodingSection />
        <SkillsSection />
        <CertificationsSection />
        <EducationCommunitySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
