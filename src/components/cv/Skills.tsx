import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { TECH_CATEGORIES } from "../../constants/technologies";
import { ListRow } from "../ui/ListRow";
import { Section, SubHeading } from "../ui/Section";
import { Tag } from "../ui/Tag";

export function Skills({ highlighted }: { highlighted: boolean }): ReactElement {
  const { language, t } = useLanguage();
  const pl = language === "pl";

  return (
    <Section id="skills" label={t(translations.skills)} highlighted={highlighted}>
      <SubHeading>{pl ? "Stack technologiczny" : "Tech stack"}</SubHeading>
      <dl className="mt-4">
        {TECH_CATEGORIES.map((group) => (
          <div
            key={group.key}
            className="grid grid-cols-1 gap-3 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-12 sm:gap-6"
          >
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted sm:col-span-4 sm:pt-1">
              {group.label[language]}
            </dt>
            <dd className="flex flex-wrap gap-1.5 sm:col-span-8">
              {group.items.map((tech) => (
                <Tag key={tech.name} icon={tech.className || undefined} imageSrc={tech.imageSrc}>
                  {tech.name}
                </Tag>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12">
        <SubHeading>{t(translations.languages)}</SubHeading>
        <div className="mt-4">
          <ListRow title={t(translations.langPolish)} meta={t(translations.langNative)} />
          <ListRow
            title={t(translations.langEnglish)}
            meta="B2 / Professional"
            subtitle={pl ? "Swobodna komunikacja techniczna i dokumentacja" : "Professional technical working proficiency"}
          />
        </div>
      </div>
    </Section>
  );
}
