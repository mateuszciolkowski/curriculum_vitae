import type { ReactElement, ReactNode } from "react";

type SectionProps = {
  id: string;
  label: ReactNode;
  highlighted?: boolean;
  children: ReactNode;
};

/** Page section: small uppercase label on the left (lg), content on the right, hairline on top. */
export function Section({ id, label, highlighted = false, children }: SectionProps): ReactElement {
  return (
    <section
      id={id}
      className="reveal grid grid-cols-1 gap-4 border-t border-line py-14 scroll-mt-20 lg:grid-cols-12 lg:gap-12"
    >
      <h2
        className={`text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 lg:col-span-3 ${
          highlighted ? "text-accent" : "text-muted"
        }`}
      >
        {label}
      </h2>
      <div className="lg:col-span-9">{children}</div>
    </section>
  );
}

/** Sub-heading inside a section (e.g. "Certyfikaty"). */
export function SubHeading({ children, action }: { children: ReactNode; action?: ReactNode }): ReactElement {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-4">
      <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-fg">{children}</h3>
      {action}
    </div>
  );
}
