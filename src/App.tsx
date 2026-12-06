import { useEffect, useRef, useState } from "react";
import { CvPage } from "./components/cv/CvPage";
import { HackathonsPage } from "./components/pages/HackathonsPage";
import { ProjectsPage } from "./components/pages/ProjectsPage";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";

type View = "cv" | "hackathons" | "projects";

// Instant, so switching views never animates through the page (html has scroll-behavior: smooth).
const jumpTo = (top: number) => window.scrollTo({ top, behavior: "instant" });

export default function App() {
  const [view, setView] = useState<View>("cv");
  const [initialProjectId, setInitialProjectId] = useState<string | undefined>();
  const [initialHackathonId, setInitialHackathonId] = useState<string | undefined>();
  const savedScrollY = useRef(0);

  const goToProjects = (id?: string) => {
    savedScrollY.current = window.scrollY;
    setInitialProjectId(id);
    setView("projects");
    jumpTo(0);
  };
  const goToHackathons = (id?: string) => {
    savedScrollY.current = window.scrollY;
    setInitialHackathonId(id);
    setView("hackathons");
    jumpTo(0);
  };
  const goBackToCv = () => setView("cv");

  useEffect(() => {
    if (view === "cv" && savedScrollY.current > 0) {
      const y = savedScrollY.current;
      savedScrollY.current = 0;
      requestAnimationFrame(() => requestAnimationFrame(() => jumpTo(y)));
    }
  }, [view]);

  return (
    <ThemeProvider>
      <LanguageProvider>
        {view === "hackathons" ? (
          <HackathonsPage onBackToCv={goBackToCv} initialHackathonId={initialHackathonId} />
        ) : view === "projects" ? (
          <ProjectsPage onBackToCv={goBackToCv} initialProjectId={initialProjectId} />
        ) : (
          <CvPage
            onHackathonsClick={goToHackathons}
            onProjectsClick={goToProjects}
          />
        )}
      </LanguageProvider>
    </ThemeProvider>
  );
}
