import { type ReactElement, type ReactNode, useEffect, useRef } from "react";
import { FaXmark } from "react-icons/fa6";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** id of the element that names the dialog */
  labelledBy?: string;
  /** accessible label when there is no visible title */
  label?: string;
  /** shows a close button in the top-right corner */
  closeLabel?: string;
  size?: "md" | "lg";
  /** classes for the panel (e.g. flex layout for a full-height viewer) */
  panelClassName?: string;
  children: ReactNode;
};

const SIZES = { md: "max-w-2xl", lg: "max-w-4xl" } as const;

/** Dialog shell: Escape and backdrop click close it, body scroll is locked while open. */
export function Modal({
  open,
  onClose,
  labelledBy,
  label,
  closeLabel,
  size = "md",
  panelClassName = "max-h-[90dvh] overflow-y-auto",
  children,
}: ModalProps): ReactElement | null {
  const panelRef = useRef<HTMLDivElement>(null);
  // Latest onClose without re-running the open effect (it would steal focus on every parent render).
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/85 p-2 sm:p-6"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={label}
        tabIndex={-1}
        className={`relative w-full ${SIZES[size]} rounded border border-line bg-surface outline-none ${panelClassName}`}
        onClick={(e) => e.stopPropagation()}
      >
        {closeLabel && (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded border border-line bg-surface text-muted hover:border-accent hover:text-accent"
          >
            <FaXmark />
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
