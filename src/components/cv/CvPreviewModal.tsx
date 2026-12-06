import type { MouseEvent, ReactElement } from "react";
import { FaDownload, FaXmark } from "react-icons/fa6";
import { useLanguage } from "../../contexts/LanguageContext";
import { trackEvent } from "../../utils/analytics";
import { PdfViewer } from "../PdfViewer";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";

const CV_PDF = { pl: "/cv/CV_MATEUSZ_CIOLKOWSKI_PL.pdf", en: "/cv/CV_MATEUSZ_CIOLKOWSKI_ENG.pdf" } as const;

type CvPreviewModalProps = { open: boolean; onClose: () => void };

export function CvPreviewModal({ open, onClose }: CvPreviewModalProps): ReactElement {
  const { language } = useLanguage();
  const pl = language === "pl";
  const cvPdf = CV_PDF[language];

  // Opens the PDF as a blob: bypasses the Vite dev server, which may answer a tab navigation with index.html.
  const openInNewTab = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const tab = window.open("", "_blank"); // opened synchronously so popup blockers allow it
    try {
      const blob = await (await fetch(cvPdf)).blob();
      const url = URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));
      if (tab) tab.location.href = url;
      else window.location.href = url;
    } catch {
      if (tab) tab.location.href = cvPdf;
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      label={pl ? "Podgląd CV" : "Resume preview"}
      size="lg"
      panelClassName="flex h-full max-h-[95dvh] flex-col overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-3">
        <Button
          variant="primary"
          size="sm"
          href={cvPdf}
          download={`CV_Mateusz_Ciolkowski_${pl ? "PL" : "EN"}.pdf`}
          onClick={() => trackEvent("cv_download", { language })}
        >
          <FaDownload className="text-[11px]" />
          {pl ? "Pobierz CV (PDF)" : "Download Resume (PDF)"}
        </Button>
        <div className="flex items-center gap-2">
          <Button size="sm" href={cvPdf} target="_blank" rel="noreferrer" onClick={openInNewTab}>
            {pl ? "Otwórz w nowej karcie" : "Open in new tab"}
          </Button>
          <Button size="sm" onClick={onClose} aria-label={pl ? "Zamknij" : "Close"} className="h-8 w-8 !px-0">
            <FaXmark />
          </Button>
        </div>
      </div>
      <PdfViewer
        key={cvPdf}
        url={cvPdf}
        errorLabel={pl ? "Nie udało się wczytać CV. Użyj „Otwórz w nowej karcie”." : "Could not load the resume. Use “Open in new tab”."}
      />
    </Modal>
  );
}
