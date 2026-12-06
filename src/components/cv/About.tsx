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
          ? "Studiuję informatykę stosowaną na Politechnice Łódzkiej i specjalizuję się w tworzeniu nowoczesnych rozwiązań webowych. Moje podejście opiera się na budowaniu systemów, które rozwiązują realne problemy biznesowe — od ergonomii interfejsu po wydajną architekturę danych. Udział w hackathonach pozwala mi regularnie testować umiejętność błyskawicznego prototypowania i pracy pod presją czasu."
          : "I study Applied Computer Science at Lodz University of Technology, specializing in full-stack web engineering. My focus is on building systems that solve tangible business problems — from intuitive interfaces to resilient data architectures. Participating in high-stakes hackathons allows me to continuously refine rapid prototyping and end-to-end delivery."}
      </p>
    </Section>
  );
}
