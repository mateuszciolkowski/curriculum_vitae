import type { ReactElement } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { CERTIFICATES, type Certificate } from "../../data/certificates";
import { ListRow } from "../ui/ListRow";
import { Section, SubHeading } from "../ui/Section";

const EDUCATION = [
  {
    school: translations.eduUniversity,
    faculty: translations.eduUniversityFaculty,
    field: translations.eduUniversityField,
    date: "10/2023 – 03/2027",
  },
  {
    school: translations.eduSchool,
    faculty: undefined,
    field: translations.eduSchoolField,
    date: "09/2019 – 06/2023",
  },
];

type EducationProps = {
  highlighted: boolean;
  onCertificateClick: (cert: Certificate) => void;
};

export function Education({ highlighted, onCertificateClick }: EducationProps): ReactElement {
  const { language, t } = useLanguage();
  const pl = language === "pl";

  return (
    <Section id="education" label={t(translations.education)} highlighted={highlighted}>
      <SubHeading>{pl ? "Edukacja" : "Education"}</SubHeading>
      <div className="mt-4">
        {EDUCATION.map((edu) => (
          <ListRow
            key={edu.date}
            title={t(edu.school)}
            meta={edu.date}
            subtitle={edu.faculty ? `${t(edu.faculty)} · ${t(edu.field)}` : t(edu.field)}
          />
        ))}
      </div>

      {CERTIFICATES.length > 0 && (
        <div className="mt-12">
          <SubHeading>{t(translations.certificates)}</SubHeading>
          <div className="mt-4">
            {CERTIFICATES.map((cert) => (
              <ListRow
                key={cert.id}
                title={cert.name[language]}
                meta={cert.date}
                subtitle={cert.issuer}
                onClick={cert.details ? () => onCertificateClick(cert) : undefined}
                trailing={
                  cert.image && (
                    <img
                      src={cert.image}
                      alt=""
                      className="hidden w-28 rounded border border-line object-cover sm:block"
                    />
                  )
                }
              >
                <p className="text-sm leading-relaxed text-body">{cert.description[language]}</p>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 mt-3 inline-block text-xs font-medium text-accent hover:underline"
                  >
                    {pl ? "Zweryfikuj certyfikat →" : "Verify certificate →"}
                  </a>
                )}
              </ListRow>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
