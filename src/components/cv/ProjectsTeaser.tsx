import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { HACKATHONS } from "../../data/hackathons";
import { PROJECTS } from "../../data/projects";
import { ListRow } from "../ui/ListRow";
import { Section, SubHeading } from "../ui/Section";

type TeaserItem = { id: string; name: string; role: string; description: string; meta?: string; metaAccent?: boolean };

function SeeAll({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button type="button" data-link onClick={onClick} className="text-xs font-semibold text-accent hover:underline">
      {children} →
    </button>
  );
}

/** Two-column list of compact rows: name, role, one short line of description. */
function TeaserGrid({ items, onOpen }: { items: TeaserItem[]; onOpen: (id: string) => void }) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.id} className="border-t border-line pt-5 pb-1">
          <ListRow
            title={item.name}
            meta={item.meta}
            metaAccent={item.metaAccent}
            subtitle={item.role}
            onClick={() => onOpen(item.id)}
          >
            <p className="line-clamp-2 text-sm leading-relaxed text-body">{item.description}</p>
          </ListRow>
        </div>
      ))}
    </div>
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

  const projects: TeaserItem[] = PROJECTS.map((p) => ({
    id: p.id,
    name: p.name,
    role: p.role[language],
    description: p.description[language],
    meta: p.status?.[language],
  }));
  const hackathons: TeaserItem[] = HACKATHONS.map((h) => ({
    id: h.id,
    name: h.name,
    role: h.role[language],
    description: h.description[language],
    meta: h.inProgress ? (pl ? "W trakcie" : "In progress") : undefined,
    metaAccent: h.inProgress,
  }));

  return (
    <Section id="projects" label={pl ? "Projekty" : "Projects"} highlighted={highlighted}>
      <SubHeading action={<SeeAll onClick={() => onProjectsClick()}>{pl ? "Wszystkie szczegóły" : "View all details"}</SeeAll>}>
        {pl ? "Projekty" : "Projects"}
      </SubHeading>
      <TeaserGrid items={projects} onOpen={onProjectsClick} />

      {hackathons.length > 0 && (
        <div className="mt-12">
          <SubHeading
            action={<SeeAll onClick={() => onHackathonsClick()}>{pl ? "Wszystkie hackathony" : "View all hackathons"}</SeeAll>}
          >
            {t(translations.hackathons)}
          </SubHeading>
          <TeaserGrid items={hackathons} onOpen={onHackathonsClick} />
        </div>
      )}
    </Section>
  );
}
