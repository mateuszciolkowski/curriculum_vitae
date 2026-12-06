import type { ReactElement } from "react";

/** Plain list with a muted dash — no accent dots. */
export function BulletList({ items }: { items: readonly string[] }): ReactElement {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-sm leading-relaxed text-body">
          <span className="shrink-0 text-muted" aria-hidden>
            –
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
