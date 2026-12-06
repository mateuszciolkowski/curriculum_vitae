import { type ReactElement, useState } from "react";
import { FaGithub, FaGlobe, FaLinkedin } from "react-icons/fa6";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { HACKATHONS } from "../../data/hackathons";
import { trackEvent } from "../../utils/analytics";
import { Button } from "../ui/Button";
import { Gallery } from "../ui/Gallery";
import { Tag } from "../ui/Tag";
import { DetailPageLayout, DetailSection } from "./DetailPageLayout";

type HackathonsPageProps = {
  onBackToCv: () => void;
  initialHackathonId?: string;
};

export function HackathonsPage({ onBackToCv, initialHackathonId }: HackathonsPageProps): ReactElement {
  const { language, t } = useLanguage();
  const pl = language === "pl";
  const [activeId, setActiveId] = useState(initialHackathonId ?? HACKATHONS[0].id);
  const hack = HACKATHONS.find((h) => h.id === activeId) ?? HACKATHONS[0];
  const linkedin = hack.links?.linkedin || hack.links?.article;

  const iconLink = (href: string, label: string, event: string, icon: ReactElement) => (
    <Button
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="h-10 w-10 !px-0"
      onClick={() => trackEvent(event, { hackathon_id: hack.id })}
    >
      {icon}
    </Button>
  );

  return (
    <DetailPageLayout
      indexLabel={t(translations.myProjects)}
      items={HACKATHONS.map((h) => ({
        id: h.id,
        name: h.name,
        badge: h.inProgress ? (pl ? "W trakcie" : "In progress") : undefined,
      }))}
      activeId={hack.id}
      onSelect={(id) => {
        setActiveId(id);
        trackEvent("hackathon_view", { hackathon_id: id });
      }}
      onBack={onBackToCv}
      title={hack.name}
      actions={
        <>
          {hack.links?.live && iconLink(hack.links.live, "Live", "hackathon_live_click", <FaGlobe />)}
          {hack.links?.github && iconLink(hack.links.github, "GitHub", "hackathon_github_click", <FaGithub />)}
          {linkedin && iconLink(linkedin, "LinkedIn", "hackathon_linkedin_click", <FaLinkedin />)}
        </>
      }
    >
      {hack.technologies && (
        <DetailSection label="Stack">
          <div className="flex flex-wrap gap-1.5">
            {hack.technologies.map((tech) => (
              <Tag key={tech.name} icon={tech.icon}>
                {tech.name}
              </Tag>
            ))}
          </div>
        </DetailSection>
      )}

      <DetailSection label={pl ? "O projekcie" : "About"}>
        <p className="max-w-3xl text-base leading-relaxed text-body sm:text-lg">{t(hack.description)}</p>
      </DetailSection>

      <DetailSection label={t(translations.gallery)}>
        <Gallery
          key={hack.id}
          images={hack.images}
          emptyLabel={pl ? "Zdjęcia wkrótce – projekt w trakcie" : "Photos coming soon – project in progress"}
          closeLabel={pl ? "Zamknij" : "Close"}
        />
      </DetailSection>
    </DetailPageLayout>
  );
}
