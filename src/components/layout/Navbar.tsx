import type { ReactElement, ReactNode } from "react";
import { AccessibilityMenu } from "../ui/AccessibilityMenu";
import { Container, type ContainerWidth } from "../ui/Container";
import { LanguageToggle } from "../ui/LanguageToggle";
import { ThemeToggle } from "../ui/ThemeToggle";

type NavbarProps = {
  sections?: { id: string; label: string }[];
  highlighted?: string | null;
  onNavigate?: (id: string) => void;
  /** replaces the section links (e.g. a "back" button on sub-pages) */
  leading?: ReactNode;
  width?: ContainerWidth;
};

export function Navbar({ sections = [], highlighted = null, onNavigate, leading, width = "page" }: NavbarProps): ReactElement {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-line bg-canvas">
      <Container width={width} className="flex h-14 items-center justify-between gap-3">
        <div className="no-scrollbar flex items-center gap-4 overflow-x-auto py-1 sm:gap-5">
          {leading ??
            sections.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate?.(id)}
                className={`shrink-0 text-xs font-medium transition-colors ${
                  highlighted === id ? "font-semibold text-accent" : "text-muted hover:text-fg"
                }`}
              >
                {label}
              </button>
            ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <AccessibilityMenu />
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </Container>
    </nav>
  );
}
