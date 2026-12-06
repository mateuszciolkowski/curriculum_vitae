import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { HOBBIES, type Hobby } from "../../constants/hobbies";
import { buttonClass } from "../ui/buttonClass";
import { Section } from "../ui/Section";

type HobbiesProps = {
  highlighted: boolean;
  onHobbyClick: (hobby: Hobby) => void;
};

export function Hobbies({ highlighted, onHobbyClick }: HobbiesProps): ReactElement {
  const { t } = useLanguage();
  return (
    <Section id="hobbies" label={t(translations.hobbies)} highlighted={highlighted}>
      <div className="flex flex-wrap gap-3">
        {HOBBIES.map((hobby) => (
          <button key={hobby.label.en} type="button" onClick={() => onHobbyClick(hobby)} className={buttonClass("ghost", "md")}>
            <hobby.icon className="text-base" aria-hidden />
            {t(hobby.label)}
          </button>
        ))}
      </div>
    </Section>
  );
}
