import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { EXPERIENCE } from "../../data/experience";
import { BulletList } from "../ui/BulletList";
import { ListRow } from "../ui/ListRow";
import { Section } from "../ui/Section";
import { Tag } from "../ui/Tag";

export function Experience({ highlighted }: { highlighted: boolean }): ReactElement {
  const { language, t } = useLanguage();
  return (
    <Section id="experience" label={t(translations.experience)} highlighted={highlighted}>
      {EXPERIENCE.map((exp) => (
        <ListRow
          key={exp.id}
          title={exp.role[language]}
          meta={exp.date[language]}
          metaAccent={exp.current}
          subtitle={exp.company}
        >
          <p className="text-sm leading-relaxed text-body">{exp.description[language]}</p>
          {exp.details && (
            <div className="mt-4">
              <BulletList items={exp.details[language].bullets} />
            </div>
          )}
          {exp.technologies && exp.technologies.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
              {exp.technologies.map((tech) => (
                <Tag key={tech.name} tone="accent" size="md" icon={tech.icon}>
                  {tech.name}
                </Tag>
              ))}
            </div>
          )}
        </ListRow>
      ))}
    </Section>
  );
}
