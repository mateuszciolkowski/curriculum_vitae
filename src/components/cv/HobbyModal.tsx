import { type ReactElement, type TouchEvent, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { useLanguage } from "../../contexts/LanguageContext";
import type { Hobby } from "../../constants/hobbies";
import { Modal } from "../ui/Modal";

const MIN_SWIPE_PX = 50;

type HobbyModalProps = { hobby: Hobby | null; onClose: () => void };

/** Keyed by hobby in the parent, so the slide index resets when another hobby opens. */
export function HobbyModal({ hobby, onClose }: HobbyModalProps): ReactElement {
  const { language, t } = useLanguage();
  const [slide, setSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const count = hobby?.images.length ?? 0;
  const go = (delta: number) => setSlide((s) => (s + delta + count) % count);

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStart === null) return;
    const d = touchStart - e.changedTouches[0].clientX;
    if (d > MIN_SWIPE_PX) go(1);
    else if (d < -MIN_SWIPE_PX) go(-1);
    setTouchStart(null);
  };

  const arrow =
    "absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded border border-line bg-surface text-fg hover:border-accent hover:text-accent";

  return (
    <Modal open={!!hobby} onClose={onClose} labelledBy="hobby-title" size="lg" closeLabel={language === "pl" ? "Zamknij" : "Close"}>
      {hobby && (
        <div className="flex flex-col items-center gap-8 p-6 sm:p-8 lg:flex-row">
          {count > 0 ? (
            <div
              className="relative h-72 w-72 shrink-0 sm:h-80 sm:w-80 lg:h-96 lg:w-96"
              onTouchStart={(e) => setTouchStart(e.targetTouches[0].clientX)}
              onTouchEnd={onTouchEnd}
            >
              <img
                src={hobby.images[slide]}
                alt={t(hobby.label)}
                className="h-full w-full select-none rounded border border-line object-cover"
              />
              {count > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className={`${arrow} left-2`} aria-label="Poprzednie zdjęcie">
                    <FaChevronLeft className="text-xs" />
                  </button>
                  <button type="button" onClick={() => go(1)} className={`${arrow} right-2`} aria-label="Następne zdjęcie">
                    <FaChevronRight className="text-xs" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {hobby.images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSlide(i)}
                        aria-label={`${i + 1} / ${count}`}
                        className={`h-1.5 transition-all ${i === slide ? "w-6 bg-accent" : "w-1.5 bg-fg/40"}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex h-72 w-72 shrink-0 items-center justify-center rounded border border-line sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              <hobby.icon className="text-7xl text-muted" aria-hidden />
            </div>
          )}
          <div className="text-center lg:text-left">
            <h3 id="hobby-title" className="text-2xl font-semibold text-fg">
              <hobby.icon className="mr-2 inline align-[-0.1em] text-accent" aria-hidden />
              {t(hobby.label)}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-body">{hobby.description[language]}</p>
          </div>
        </div>
      )}
    </Modal>
  );
}
