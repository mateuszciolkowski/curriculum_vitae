import type { ReactElement } from "react";
import type { IconType } from "react-icons";
import { FaGraduationCap, FaLinkedin, FaMedal, FaTrophy } from "react-icons/fa6";
import { useLanguage } from "../../contexts/LanguageContext";
import { translations } from "../../constants/translations";
import { ListRow } from "../ui/ListRow";
import { Section } from "../ui/Section";

type Achievement = {
  icon: IconType;
  label: { pl: string; en: string };
  text: { pl: string; en: string };
  href?: string;
  hackathonId?: string;
};

const ACHIEVEMENTS: Achievement[] = [
  {
    icon: FaTrophy,
    label: translations.firstPlace,
    text: translations.achievement5,
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7478060736074797056/",
    hackathonId: "blazity",
  },
  {
    icon: FaTrophy,
    label: translations.firstPlace,
    text: translations.achievement1,
    href: "https://www.linkedin.com/posts/lodzki-klaster-ict_lodzabrhack-activity-7402673072841039872-Arxh",
    hackathonId: "fintech",
  },
  {
    icon: FaMedal,
    label: translations.secondPlace,
    text: translations.achievement2,
    href: "https://www.linkedin.com/posts/p4_play-weplaybetter-hackandplay-activity-7389296147665874944-shiH",
    hackathonId: "pharmaradar",
  },
  {
    icon: FaMedal,
    label: translations.secondPlace,
    text: translations.achievement3,
    href: "https://www.linkedin.com/posts/wiktor-kopczy%C5%84ski-cs_ubihack-hackathon-agkaejdaho-ugcPost-7396910253503565825-KA2m",
    hackathonId: "synaptis",
  },
  {
    icon: FaGraduationCap,
    label: translations.scholarship,
    text: translations.achievement4,
  },
];

type AchievementsProps = {
  highlighted: boolean;
  onHackathonClick: (id: string) => void;
};

export function Achievements({ highlighted, onHackathonClick }: AchievementsProps): ReactElement {
  const { t } = useLanguage();
  return (
    <Section id="achievements" label={t(translations.achievements)} highlighted={highlighted}>
      {ACHIEVEMENTS.map(({ icon: Icon, label, text, href, hackathonId }) => (
        <ListRow
          key={t(text)}
          title={
            <span className="flex items-baseline gap-3">
              <Icon className="shrink-0 translate-y-0.5 text-sm text-accent" aria-hidden />
              <span>{t(text)}</span>
            </span>
          }
          subtitle={<span className="pl-7">{t(label)}</span>}
          onClick={hackathonId ? () => onHackathonClick(hackathonId) : undefined}
          trailing={
            href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded border border-line text-muted hover:border-accent hover:text-accent"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-xs" />
              </a>
            )
          }
        />
      ))}
    </Section>
  );
}
