import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import type { Certificate } from "../../data/certificates";
import { BulletList } from "../ui/BulletList";
import { Modal } from "../ui/Modal";

type CertificateModalProps = { cert: Certificate | null; onClose: () => void };

export function CertificateModal({ cert, onClose }: CertificateModalProps): ReactElement {
  const { language } = useLanguage();
  return (
    <Modal open={!!cert?.details} onClose={onClose} labelledBy="cert-title" closeLabel={language === "pl" ? "Zamknij" : "Close"}>
      {cert?.details && (
        <>
          {cert.image && (
            <div className="border-b border-line p-4">
              <img src={cert.image} alt={cert.name[language]} className="w-full rounded border border-line object-cover" />
            </div>
          )}
          <div className="p-6 sm:p-8">
            <p className="text-xs text-muted">
              {cert.date} · {cert.issuer}
            </p>
            <h3 id="cert-title" className="mt-1 text-xl font-semibold leading-snug text-fg">
              {cert.name[language]}
            </h3>
            <div className="mt-5">
              <BulletList items={cert.details[language].bullets} />
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
