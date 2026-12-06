import { type ReactElement, useEffect, useId, useRef, useState } from "react";
import { FaUniversalAccess } from "react-icons/fa6";
import {
  type A11ySettings,
  type TextScale,
  DEFAULT_A11Y,
  applyA11y,
  loadA11y,
  saveA11y,
} from "../../accessibility";
import { useLanguage } from "../../contexts/LanguageContext";
import { trackEvent } from "../../utils/analytics";
import { buttonClass } from "./buttonClass";

const COPY = {
  pl: {
    open: "Ustawienia dostępności",
    title: "Dostępność",
    text: "Rozmiar tekstu",
    contrast: "Wysoki kontrast",
    underline: "Podkreślone linki",
    spacing: "Większe odstępy w tekście",
    noMotion: "Bez animacji",
    reset: "Przywróć domyślne",
  },
  en: {
    open: "Accessibility settings",
    title: "Accessibility",
    text: "Text size",
    contrast: "High contrast",
    underline: "Underlined links",
    spacing: "Wider text spacing",
    noMotion: "No animations",
    reset: "Reset to default",
  },
} as const;

const SCALES: { value: TextScale; label: string; size: string }[] = [
  { value: 0, label: "100%", size: "text-xs" },
  { value: 1, label: "115%", size: "text-sm" },
  { value: 2, label: "130%", size: "text-base" },
];

type ToggleKey = "contrast" | "underline" | "spacing" | "noMotion";
const TOGGLES: ToggleKey[] = ["contrast", "underline", "spacing", "noMotion"];

function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 py-2.5 text-left text-sm font-medium text-fg"
    >
      {label}
      <span
        aria-hidden
        className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors ${
          checked ? "border-marker bg-marker" : "border-line bg-transparent"
        }`}
      >
        <span
          className={`absolute top-0.5 h-3.5 w-3.5 rounded-full transition-all ${
            checked ? "left-[1.1rem] bg-on-marker" : "left-0.5 bg-muted"
          }`}
        />
      </span>
    </button>
  );
}

/** Navbar button with a small panel of accessibility preferences. */
export function AccessibilityMenu(): ReactElement {
  const { language } = useLanguage();
  const copy = COPY[language];
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<A11ySettings>(loadA11y);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    applyA11y(settings);
  }, [settings]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const update = (patch: Partial<A11ySettings>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    saveA11y(next);
    trackEvent("a11y_change", Object.fromEntries(Object.entries(patch).map(([k, v]) => [k, String(v)])));
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={copy.open}
        title={copy.open}
        className={buttonClass("ghost", "sm", "h-8 w-8 !px-0")}
      >
        <FaUniversalAccess className="text-sm" />
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={copy.title}
          className="absolute right-0 top-full z-50 mt-2 w-72 rounded border border-line bg-canvas p-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{copy.title}</p>

          <p className="mt-4 text-sm font-medium text-fg">{copy.text}</p>
          <div className="mt-2 grid grid-cols-3 gap-1.5" role="group" aria-label={copy.text}>
            {SCALES.map(({ value, label, size }) => (
              <button
                key={value}
                type="button"
                aria-pressed={settings.textScale === value}
                onClick={() => update({ textScale: value })}
                className={`rounded border py-1.5 font-semibold ${size} ${
                  settings.textScale === value
                    ? "border-marker bg-marker text-on-marker"
                    : "border-line text-fg hover:border-accent"
                }`}
              >
                A <span className="sr-only">{label}</span>
              </button>
            ))}
          </div>

          <div className="mt-3 divide-y divide-line border-t border-line">
            {TOGGLES.map((key) => (
              <Switch key={key} label={copy[key]} checked={settings[key]} onChange={(v) => update({ [key]: v })} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => update(DEFAULT_A11Y)}
            className="mt-3 text-xs font-semibold text-accent hover:underline"
          >
            {copy.reset}
          </button>
        </div>
      )}
    </div>
  );
}
