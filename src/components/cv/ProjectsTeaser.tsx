import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { HACKATHONS } from "../../data/hackathons";
import { PROJECTS } from "../../data/projects";
import { ListRow } from "../ui/ListRow";
import { Section, SubHeading } from "../ui/Section";

type Tech = { name: string; icon?: string };

function TechIcons({ items }: { items: readonly Tech[] }) {
  return (
    <span className="hidden items-center gap-2 text-sm text-muted sm:flex" aria-hidden>
      {items.slice(0, 4).map((tech) => (
        <i key={tech.name} className={tech.icon} title={tech.name} />
      ))}
    </span>
  );
}

function SeeAll({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button type="button" onClick={onClick} className="text-xs font-medium text-accent hover:underline">
      {children} →
    </button>
  );
}

type ProjectsTeaserProps = {
  highlighted: boolean;
  onProjectsClick: (id?: string) => void;
  onHackathonsClick: (id?: string) => void;
};

export function ProjectsTeaser({ highlighted, onProjectsClick, onHackathonsClick }: ProjectsTeaserProps): ReactElement {
  const { language, t } = useLanguage();
  const pl = language === "pl";

  return (
    <Section id="projects" label={pl ? "Projekty" : "Projects"} highlighted={highlighted}>
      <SubHeading action={<SeeAll onClick={() => onProjectsClick()}>{pl ? "Wszystkie szczegóły" : "View all details"}</SeeAll>}>
        {pl ? "Projekty" : "Projects"}
      </SubHeading>
      <div className="mt-4">
        {PROJECTS.map((project) => (
          <ListRow
            key={project.id}
            title={project.name}
            meta={project.status?.[language]}
            subtitle={project.role[language]}
            onClick={() => onProjectsClick(project.id)}
            trailing={project.technologies && <TechIcons items={project.technologies} />}
          >
            <p className="line-clamp-2 text-sm leading-relaxed text-body">{project.description[language]}</p>
          </ListRow>
        ))}
      </div>

      {HACKATHONS.length > 0 && (
        <div className="mt-12">
          <SubHeading
            action={<SeeAll onClick={() => onHackathonsClick()}>{pl ? "Wszystkie hackathony" : "View all hackathons"}</SeeAll>}
          >
            {t(translations.hackathons)}
          </SubHeading>
          <div className="mt-4">
            {HACKATHONS.map((hack) => (
              <ListRow
                key={hack.id}
                title={hack.name}
                meta={hack.inProgress ? (pl ? "W trakcie" : "In progress") : undefined}
                metaAccent={hack.inProgress}
                subtitle={hack.role[language]}
                onClick={() => onHackathonsClick(hack.id)}
                trailing={hack.technologies && <TechIcons items={hack.technologies} />}
              >
                <p className="line-clamp-2 text-sm leading-relaxed text-body">{hack.description[language]}</p>
              </ListRow>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
