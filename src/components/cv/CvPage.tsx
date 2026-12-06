import { type ReactElement, useEffect, useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import type { Hobby } from "../../constants/hobbies";
import type { Certificate } from "../../data/certificates";
import { useSectionNav } from "../../hooks/useSectionNav";
import { BackToTop } from "../layout/BackToTop";
import { Container } from "../ui/Container";
import { Footer } from "../layout/Footer";
import { Navbar } from "../layout/Navbar";
import { About } from "./About";
import { Achievements } from "./Achievements";
import { CertificateModal } from "./CertificateModal";
import { CvPreviewModal } from "./CvPreviewModal";
import { Education } from "./Education";
import { Experience } from "./Experience";
import { Hero } from "./Hero";
import { Hobbies } from "./Hobbies";
import { HobbyModal } from "./HobbyModal";
import { ProjectsTeaser } from "./ProjectsTeaser";
import { Skills } from "./Skills";

type CvPageProps = {
  onHackathonsClick: (id?: string) => void;
  onProjectsClick: (id?: string) => void;
};

/** Reveals `.reveal` sections as they scroll into view. */
function useReveal(): void {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.05 },
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export function CvPage({ onHackathonsClick, onProjectsClick }: CvPageProps): ReactElement {
  const { language, t } = useLanguage();
  const { highlighted, scrollToSection } = useSectionNav();
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);
  const [cert, setCert] = useState<Certificate | null>(null);
  const [hobby, setHobby] = useState<Hobby | null>(null);
  useReveal();

  const sections = [
    { id: "about", label: t(translations.aboutMe) },
    { id: "experience", label: t(translations.experience) },
    { id: "education", label: t(translations.education) },
    { id: "skills", label: t(translations.skills) },
    { id: "achievements", label: t(translations.achievements) },
    { id: "projects", label: language === "pl" ? "Projekty" : "Projects" },
    { id: "hobbies", label: t(translations.hobbies) },
  ];
  const is = (id: string) => highlighted === id;

  return (
    <div className="min-h-screen bg-canvas text-fg">
      <Navbar sections={sections} highlighted={highlighted} onNavigate={scrollToSection} />

      <Container as="main">
        <Hero
          onProjectsClick={() => onProjectsClick()}
          onHackathonsClick={() => onHackathonsClick()}
          onCvPreview={() => setCvPreviewOpen(true)}
        />
        <About highlighted={is("about")} />
        <Experience highlighted={is("experience")} />
        <Education highlighted={is("education")} onCertificateClick={setCert} />
        <Skills highlighted={is("skills")} />
        <Achievements highlighted={is("achievements")} onHackathonClick={onHackathonsClick} />
        <ProjectsTeaser
          highlighted={is("projects")}
          onProjectsClick={onProjectsClick}
          onHackathonsClick={onHackathonsClick}
        />
        <Hobbies highlighted={is("hobbies")} onHobbyClick={setHobby} />
        <Footer />
      </Container>

      <CvPreviewModal open={cvPreviewOpen} onClose={() => setCvPreviewOpen(false)} />
      <CertificateModal cert={cert} onClose={() => setCert(null)} />
      <HobbyModal key={hobby?.label.en} hobby={hobby} onClose={() => setHobby(null)} />
      <BackToTop />
    </div>
  );
}
