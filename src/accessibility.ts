// Accessibility preferences: stored in localStorage, applied as classes on <html>.
// The same rules run inline in index.html before first paint, so keep the class names in sync.
// Styles live in src/styles/accessibility.css.

export type TextScale = 0 | 1 | 2;

export type A11ySettings = {
  textScale: TextScale;
  contrast: boolean;
  underline: boolean;
  spacing: boolean;
  noMotion: boolean;
};

export const A11Y_STORAGE_KEY = "a11y";

export const DEFAULT_A11Y: A11ySettings = {
  textScale: 0,
  contrast: false,
  underline: false,
  spacing: false,
  noMotion: false,
};

export function loadA11y(): A11ySettings {
  try {
    const raw = localStorage.getItem(A11Y_STORAGE_KEY);
    return raw ? { ...DEFAULT_A11Y, ...(JSON.parse(raw) as Partial<A11ySettings>) } : DEFAULT_A11Y;
  } catch {
    return DEFAULT_A11Y;
  }
}

export function applyA11y(s: A11ySettings): void {
  const html = document.documentElement.classList;
  html.toggle("a11y-text-1", s.textScale === 1);
  html.toggle("a11y-text-2", s.textScale === 2);
  html.toggle("a11y-contrast", s.contrast);
  html.toggle("a11y-underline", s.underline);
  html.toggle("a11y-spacing", s.spacing);
  html.toggle("a11y-no-motion", s.noMotion);
}

export function saveA11y(s: A11ySettings): void {
  localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(s));
}
