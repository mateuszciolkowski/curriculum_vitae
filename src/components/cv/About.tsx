import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { Section } from "../ui/Section";

export function About({ highlighted }: { highlighted: boolean }): ReactElement {
  const { language, t } = useLanguage();
  return (
    <Section id="about" label={t(translations.aboutMe)} highlighted={highlighted}>
      <p className="max-w-3xl text-base leading-relaxed text-body sm:text-lg">
        {language === "pl"
          ? "Zawodowo tworzę i rozwijam aplikacje webowe: od projektu bazy danych i API, przez automatyzację procesów, po interfejs, który jest wygodny w codziennej pracy. Buduję systemy, które rozwiązują realne problemy biznesowe i skracają codzienną pracę. W wolnym czasie lubię wziąć udział w hackathonach, gdzie w kilkadziesiąt godzin przechodzę od pomysłu do działającego prototypu. Równolegle studiuję informatykę stosowaną na Politechnice Łódzkiej."
          : "I build and develop web applications professionally: from database design and APIs, through process automation, to interfaces that are comfortable to use every day. I build systems that solve real business problems and save people time in their daily work. In my free time I like to take part in hackathons, going from an idea to a working prototype within a couple of days. Alongside, I study Applied Computer Science at Lodz University of Technology."}
      </p>
    </Section>
  );
}
