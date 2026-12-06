import { useCallback, useEffect, useRef, useState } from "react";

const HIGHLIGHT_MS = 1800;

/** Smooth-scrolls to a section and briefly marks it as highlighted. */
export function useSectionNav(): { highlighted: string | null; scrollToSection: (id: string) => void } {
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setHighlighted(id);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHighlighted(null), HIGHLIGHT_MS);
  }, []);

  return { highlighted, scrollToSection };
}
