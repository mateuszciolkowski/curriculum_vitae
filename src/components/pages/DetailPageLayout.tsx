import { type ReactElement, type ReactNode, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { Navbar } from "../layout/Navbar";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export type IndexItem = { id: string; name: string; badge?: string };

type DetailPageLayoutProps = {
  indexLabel: string;
  items: readonly IndexItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onBack: () => void;
  title: string;
  /** links / CTAs next to the title */
  actions?: ReactNode;
  children: ReactNode;
};

/** Shared layout of the Projects and Hackathons pages: numbered index on the left, detail on the right. */
export function DetailPageLayout({
  indexLabel,
  items,
  activeId,
  onSelect,
  onBack,
  title,
  actions,
  children,
}: DetailPageLayoutProps): ReactElement {
  const { t } = useLanguage();

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.05 },
    );
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [activeId]);

  return (
    <div className="min-h-screen bg-canvas text-fg">
      <Navbar
        width="wide"
        leading={
          <Button size="sm" onClick={onBack}>
            <FaArrowLeft className="text-[10px]" />
            {t(translations.backToCv)}
          </Button>
        }
      />

      <Container width="wide" className="flex flex-col gap-8 py-10 lg:flex-row lg:gap-16 lg:py-14">
        <aside className="w-full shrink-0 lg:sticky lg:top-20 lg:w-64 lg:self-start">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{indexLabel}</p>
          <ol className="border-b border-line">
            {items.map((item, idx) => {
              const active = item.id === activeId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(item.id)}
                    aria-current={active ? "true" : undefined}
                    className="group flex w-full items-baseline gap-3 border-t border-line py-3 text-left"
                  >
                    <span className={`text-xs tabular-nums ${active ? "text-accent" : "text-muted"}`}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`text-sm font-bold leading-tight ${
                          active ? "text-fg" : "text-body group-hover:text-fg"
                        }`}
                      >
                        {item.name}
                      </span>
                      {item.badge && <span className="ml-2 text-xs text-accent">{item.badge}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        <main className="min-w-0 w-full flex-1">
          <header className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="text-4xl font-bold leading-none tracking-[-0.02em] sm:text-5xl lg:text-6xl">{title}</h1>
            {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
          </header>
          {children}
        </main>
      </Container>
    </div>
  );
}

/** A labelled block of the detail view (Stack, O projekcie, Galeria…). */
export function DetailSection({ id, label, children }: { id?: string; label: string; children: ReactNode }): ReactElement {
  return (
    <section
      id={id}
      className="reveal grid grid-cols-1 gap-4 border-b border-line py-10 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-8"
    >
      <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted sm:pt-1">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
