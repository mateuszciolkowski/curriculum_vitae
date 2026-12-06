import { type ReactElement, useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";
import { useLanguage } from "../../contexts/LanguageContext";
import { buttonClass } from "../ui/buttonClass";

const SHOW_AFTER_PX = 400;

export function BackToTop(): ReactElement {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const label = language === "pl" ? "Przewiń na górę" : "Scroll to top";
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={buttonClass(
        "ghost",
        "sm",
        `fixed bottom-6 right-6 z-40 h-10 w-10 !px-0 bg-canvas transition-opacity duration-300 ${
          visible ? "opacity-100" : "pointer-events-none opacity-0"
        }`,
      )}
      aria-label={label}
      title={label}
    >
      <FaArrowUp className="text-sm" />
    </button>
  );
}
