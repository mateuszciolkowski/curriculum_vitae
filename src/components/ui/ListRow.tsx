import type { ReactElement, ReactNode } from "react";

type ListRowProps = {
  title: ReactNode;
  /** right-aligned meta, usually a date */
  meta?: ReactNode;
  /** highlight meta with the accent (e.g. the current position) */
  metaAccent?: boolean;
  /** small line under the title (company, issuer, role…) */
  subtitle?: ReactNode;
  /** makes the whole row clickable (stretched button on the title) */
  onClick?: () => void;
  /** right-side content kept clickable on its own (links, icons) */
  trailing?: ReactNode;
  children?: ReactNode;
};

/** A list item separated by a hairline, used instead of cards everywhere. */
export function ListRow({
  title,
  meta,
  metaAccent = false,
  subtitle,
  onClick,
  trailing,
  children,
}: ListRowProps): ReactElement {
  const titleClass = "text-base font-bold leading-snug text-fg";
  return (
    <div className="group relative flex gap-4 border-t border-line py-6 first:border-t-0 first:pt-0">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          {onClick ? (
            <button
              type="button"
              data-link
              onClick={onClick}
              className={`${titleClass} text-left transition-colors group-hover:text-accent after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent`}
            >
              {title}
            </button>
          ) : (
            <h3 className={titleClass}>{title}</h3>
          )}
          {meta && (
            <span className={`shrink-0 text-xs font-medium tabular-nums ${metaAccent ? "text-accent" : "text-muted"}`}>
              {meta}
            </span>
          )}
        </div>
        {subtitle && <p className="mt-1 text-sm font-medium text-body">{subtitle}</p>}
        {children && <div className="mt-3">{children}</div>}
      </div>
      {trailing && <div className="relative z-10 flex shrink-0 items-start gap-2">{trailing}</div>}
    </div>
  );
}
