import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";

export function Footer(): ReactElement {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-line py-12">
      <p className="text-xs text-muted">
        © {new Date().getFullYear()} Mateusz Ciołkowski · {t(translations.jobTitle)}
      </p>
    </footer>
  );
}
