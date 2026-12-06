import type { ReactElement, ReactNode } from "react";

type TagProps = {
  children: ReactNode;
  /** devicon class, e.g. "devicon-python-plain" */
  icon?: string;
  /** image icon, used instead of `icon` */
  imageSrc?: string;
  /** accent: plain accent text (technologies of a position); soft: tinted chip (stack) */
  tone?: "accent" | "soft";
};

export function Tag({ children, icon, imageSrc, tone = "soft" }: TagProps): ReactElement {
  const toneClass = tone === "accent" ? "text-accent" : "bg-accent-soft text-fg px-2 py-1";
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${toneClass}`}>
      {imageSrc ? (
        <img src={imageSrc} alt="" className="h-3.5 w-3.5" />
      ) : (
        icon && <i className={`${icon} text-xs ${tone === "accent" ? "" : "text-muted"}`} aria-hidden />
      )}
      {children}
    </span>
  );
}
