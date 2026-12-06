import { type ReactElement, type TouchEvent, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { Modal } from "./Modal";

const MIN_SWIPE_PX = 50;

type GalleryProps = {
  images: readonly string[];
  emptyLabel: string;
  closeLabel: string;
};

/** Image slider with swipe, dots and a full-screen view. Key it by owner to reset the slide. */
export function Gallery({ images, emptyLabel, closeLabel }: GalleryProps): ReactElement {
  const [slide, setSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const count = images.length;

  if (count === 0) {
    return (
      <div className="flex items-center justify-center rounded border border-dashed border-line py-20">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{emptyLabel}</p>
      </div>
    );
  }

  const go = (delta: number) => setSlide((s) => (s + delta + count) % count);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchStart === null) return;
    const d = touchStart - e.changedTouches[0].clientX;
    if (d > MIN_SWIPE_PX) go(1);
    else if (d < -MIN_SWIPE_PX) go(-1);
    setTouchStart(null);
  };
  const arrow =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded border border-line text-fg hover:border-accent hover:text-accent";

  return (
    <div className="flex w-full flex-col gap-4">
      <div
        className="overflow-hidden rounded border border-line bg-surface"
        onTouchStart={(e) => setTouchStart(e.targetTouches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <button type="button" onClick={() => setFullscreen(true)} className="block w-full cursor-zoom-in">
          <img src={images[slide]} alt="" className="mx-auto max-h-130 w-full select-none object-contain" />
        </button>
      </div>
      {count > 1 && (
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => go(-1)} className={arrow} aria-label="Poprzednie zdjęcie">
            <FaChevronLeft className="text-xs" />
          </button>
          <div className="flex flex-1 items-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSlide(i)}
                aria-label={`${i + 1} / ${count}`}
                className={`h-1.5 transition-all ${i === slide ? "w-8 bg-accent" : "w-1.5 bg-line hover:bg-muted"}`}
              />
            ))}
          </div>
          <span className="text-xs font-medium tabular-nums text-muted">
            {slide + 1} / {count}
          </span>
          <button type="button" onClick={() => go(1)} className={arrow} aria-label="Następne zdjęcie">
            <FaChevronRight className="text-xs" />
          </button>
        </div>
      )}

      <Modal
        open={fullscreen}
        onClose={() => setFullscreen(false)}
        label={`${slide + 1} / ${count}`}
        closeLabel={closeLabel}
        size="lg"
        panelClassName="max-h-[95dvh] overflow-auto p-2"
      >
        <img src={images[slide]} alt="" className="mx-auto max-h-[90dvh] object-contain" />
      </Modal>
    </div>
  );
}
