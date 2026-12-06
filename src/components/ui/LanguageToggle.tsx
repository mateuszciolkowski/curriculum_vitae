import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { trackEvent } from "../../utils/analytics";
import { buttonClass } from "./buttonClass";

export function LanguageToggle(): ReactElement {
  const { language, setLanguage } = useLanguage();
  const next = language === "pl" ? "en" : "pl";
  return (
    <button
      type="button"
      onClick={() => {
        setLanguage(next);
        trackEvent("language_switch", { to: next });
      }}
      className={buttonClass("ghost", "sm", "h-8")}
      aria-label={next === "en" ? "Switch to English" : "Przełącz na polski"}
    >
      {next.toUpperCase()}
    </button>
  );
}
