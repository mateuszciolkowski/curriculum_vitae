import type { ReactElement, ReactNode } from "react";

type TagProps = {
  children: ReactNode;
  /** devicon class, e.g. "devicon-python-plain" */
  icon?: string;
  /** image icon, used instead of `icon` */
  imageSrc?: string;
  /** accent: plain accent text (technologies of a position); soft: tinted chip (stack) */
  tone?: "accent" | "soft";
  size?: "sm" | "md";
};

export function Tag({ children, icon, imageSrc, tone = "soft", size = "sm" }: TagProps): ReactElement {
  const sizeClass = size === "md" ? "gap-2 text-sm" : "gap-1.5 text-xs";
  const toneClass = tone === "accent" ? "text-accent" : "bg-accent-soft text-fg px-2 py-1";
  return (
    <span className={`inline-flex items-center font-medium ${sizeClass} ${toneClass}`}>
      {imageSrc ? (
        <img src={imageSrc} alt="" className="h-[1em] w-[1em]" />
      ) : (
        icon && <i className={`${icon} ${tone === "accent" ? "" : "text-muted"}`} aria-hidden />
      )}
      {children}
    </span>
  );
}
