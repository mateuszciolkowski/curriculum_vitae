import type { ReactElement } from "react";
import { HiMoon, HiSun } from "react-icons/hi2";
import { useTheme } from "../../contexts/ThemeContext";
import { trackEvent } from "../../utils/analytics";
import { buttonClass } from "./buttonClass";

export function ThemeToggle(): ReactElement {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";
  return (
    <button
      type="button"
      onClick={() => {
        toggleTheme();
        trackEvent("theme_toggle", { to: next });
      }}
      className={buttonClass("ghost", "sm", "h-8 w-8 !px-0")}
      aria-label={next === "dark" ? "Włącz ciemny motyw" : "Włącz jasny motyw"}
    >
      {theme === "light" ? <HiMoon className="text-sm" /> : <HiSun className="text-sm" />}
    </button>
  );
}
