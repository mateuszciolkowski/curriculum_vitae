import type { ReactElement, ReactNode } from "react";
import { FaArrowRight, FaEye, FaLinkedin } from "react-icons/fa6";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { trackEvent } from "../../utils/analytics";
import { Button } from "../ui/Button";

type HeroProps = {
  onProjectsClick: () => void;
  onHackathonsClick: () => void;
  onCvPreview: () => void;
};

function ContactLink({ href, icon, children, type }: { href: string; icon: ReactNode; children: ReactNode; type: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={() => trackEvent("contact_link_click", { type })}
      className="group inline-flex items-center gap-2 text-body transition-colors hover:text-accent"
    >
      <span className="text-muted transition-colors group-hover:text-accent">{icon}</span>
      <span className="border-b border-line pb-0.5 group-hover:border-accent">{children}</span>
    </a>
  );
}

export function Hero({ onProjectsClick, onHackathonsClick, onCvPreview }: HeroProps): ReactElement {
  const { language, t } = useLanguage();
  const pl = language === "pl";

  return (
    <header className="pb-14 pt-14 lg:pb-20 lg:pt-20">
      <h1 className="text-6xl font-bold leading-none tracking-[-0.02em] text-fg sm:text-7xl md:text-8xl">
        Mateusz
        <br />
        Ciołkowski<span className="text-accent">.</span>
      </h1>
      <p className="mt-5 text-lg text-body sm:text-xl">
        {t(translations.jobTitle)} · Python, FastAPI, React
      </p>

      <p className="mt-8 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
        {pl
          ? "Projektuję i wdrażam skalowalne aplikacje webowe od architektury baz danych i asynchronicznego backendu (Python/FastAPI), po responsywne interfejsy użytkownika (React 19/TypeScript). Łączę precyzję inżynierską z dbałością o estetykę i doświadczenie użytkownika."
          : "I design and build end-to-end scalable web applications, from database architectures and asynchronous backends (Python/FastAPI) to polished user interfaces (React 19/TypeScript). I pair rigorous engineering with thoughtful craft and user experience."}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <ContactLink href="mailto:ciolkowski.m1@gmail.com" type="email" icon={<i className="devicon-google-plain" aria-hidden />}>
          ciolkowski.m1@gmail.com
        </ContactLink>
        <ContactLink href="https://github.com/mateuszciolkowski" type="github" icon={<i className="devicon-github-original" aria-hidden />}>
          GitHub
        </ContactLink>
        <ContactLink href="https://www.linkedin.com/in/mateuszciolkowski" type="linkedin" icon={<FaLinkedin />}>
          LinkedIn
        </ContactLink>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button
          variant="primary"
          onClick={() => {
            onCvPreview();
            trackEvent("cv_preview", { language });
          }}
        >
          <FaEye className="text-xs" />
          {pl ? "Zobacz CV" : "View Resume"}
        </Button>
        <Button
          onClick={() => {
            onProjectsClick();
            trackEvent("navigate_projects");
          }}
        >
          {pl ? "Projekty" : "Projects"}
          <FaArrowRight className="text-xs" />
        </Button>
        <Button
          onClick={() => {
            onHackathonsClick();
            trackEvent("navigate_hackathons");
          }}
        >
          {t(translations.hackathons)}
          <FaArrowRight className="text-xs" />
        </Button>
      </div>
    </header>
  );
}
