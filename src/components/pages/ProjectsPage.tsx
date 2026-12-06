import { type ReactElement, useState } from "react";
import { FaGithub, FaGlobe } from "react-icons/fa6";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { PROJECTS } from "../../data/projects";
import { trackEvent } from "../../utils/analytics";
import { BulletList } from "../ui/BulletList";
import { Button } from "../ui/Button";
import { Gallery } from "../ui/Gallery";
import { Tag } from "../ui/Tag";
import { DetailPageLayout, DetailSection } from "./DetailPageLayout";

type ProjectsPageProps = {
  onBackToCv: () => void;
  initialProjectId?: string;
};

export function ProjectsPage({ onBackToCv, initialProjectId }: ProjectsPageProps): ReactElement {
  const { language, t } = useLanguage();
  const pl = language === "pl";
  const [activeId, setActiveId] = useState(initialProjectId ?? PROJECTS[0].id);
  const project = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
    <DetailPageLayout
      indexLabel={pl ? "Projekty" : "Projects"}
      items={PROJECTS.map((p) => ({ id: p.id, name: p.name, badge: p.status?.[language] }))}
      activeId={project.id}
      onSelect={(id) => {
        setActiveId(id);
        trackEvent("project_view", { project_id: id });
      }}
      onBack={onBackToCv}
      title={project.name}
      actions={
        <>
          {project.links?.live && (
            <Button
              variant="primary"
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("project_live_click", { project_id: project.id })}
            >
              <FaGlobe />
              {t(translations.viewApp)}
            </Button>
          )}
          {project.links?.github && (
            <Button
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              onClick={() => trackEvent("project_github_click", { project_id: project.id })}
            >
              <FaGithub />
              GitHub
            </Button>
          )}
        </>
      }
    >
      {project.technologies && (
        <DetailSection label="Stack">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <Tag key={tech.name} icon={tech.icon}>
                {tech.name}
              </Tag>
            ))}
          </div>
        </DetailSection>
      )}

      <DetailSection label={pl ? "O projekcie" : "About"}>
        <p className="max-w-3xl text-base leading-relaxed text-body sm:text-lg">{t(project.description)}</p>
        {project.features && (
          <div className="mt-6 max-w-3xl">
            <BulletList items={project.features[language]} />
          </div>
        )}
      </DetailSection>

      {project.techDescription && (
        <DetailSection label={pl ? "Opis techniczny" : "Technical overview"}>
          <p className="max-w-3xl text-sm leading-relaxed text-body sm:text-base">{t(project.techDescription)}</p>
        </DetailSection>
      )}

      <DetailSection label={t(translations.gallery)}>
        <Gallery
          key={project.id}
          images={project.images}
          emptyLabel={pl ? "Zdjęcia wkrótce" : "Photos coming soon"}
          closeLabel={pl ? "Zamknij" : "Close"}
        />
      </DetailSection>
    </DetailPageLayout>
  );
}
