// Stack pogrupowany kategoriami.
import anthropicIcon from "../assets/images/anthropic.png";

export type TechItem = {
  name: string;
  className: string;
  imageSrc?: string;
};

export type TechCategoryKey =
  | "frontend"
  | "backend"
  | "databases"
  | "devops"
  | "testing";

export type TechCategory = {
  key: TechCategoryKey;
  label: { pl: string; en: string };
  items: readonly TechItem[];
};

export const TECH_CATEGORIES: readonly TechCategory[] = [
  {
    key: "backend",
    label: { pl: "Backend & Architektura", en: "Backend & Architecture" },
    items: [
      { name: "Python", className: "devicon-python-plain" },
      { name: "FastAPI", className: "devicon-fastapi-plain" },
      { name: "Node.js", className: "devicon-nodejs-plain" },
      { name: "Django", className: "devicon-django-plain" },
      { name: "Java", className: "devicon-java-plain" },
      { name: "Spring", className: "devicon-spring-original" },
    ],
  },
  {
    key: "frontend",
    label: { pl: "Frontend & UI", en: "Frontend & UI" },
    items: [
      { name: "React 19", className: "devicon-react-original" },
      { name: "TypeScript", className: "devicon-typescript-plain" },
      { name: "Tailwind CSS", className: "devicon-tailwindcss-original" },
      { name: "HTML5", className: "devicon-html5-plain" },
      { name: "CSS3", className: "devicon-css3-plain" },
      { name: "PWA", className: "devicon-chrome-plain" },
    ],
  },
  {
    key: "databases",
    label: { pl: "Bazy danych & Storage", en: "Databases & Storage" },
    items: [
      { name: "PostgreSQL", className: "devicon-postgresql-plain" },
      { name: "SQL Server", className: "devicon-microsoftsqlserver-plain" },
      { name: "MongoDB", className: "devicon-mongodb-plain" },
      { name: "Redis", className: "devicon-redis-plain" },
      { name: "Alembic", className: "devicon-sqlalchemy-plain" },
      { name: "SQLAlchemy", className: "devicon-sqlalchemy-plain" },
    ],
  },
  {
    key: "devops",
    label: { pl: "DevOps & Cloud", en: "DevOps & Cloud" },
    items: [
      { name: "Docker", className: "devicon-docker-plain" },
      { name: "Git", className: "devicon-git-plain" },
      { name: "GitHub Actions", className: "devicon-githubactions-plain" },
      { name: "Azure", className: "devicon-azure-plain" },
      { name: "Vercel", className: "devicon-vercel-original" },
      { name: "Railway", className: "devicon-railway-original" },
      { name: "Supabase", className: "devicon-supabase-plain" },
    ],
  },
  {
    key: "testing",
    label: { pl: "Testowanie & Narzędzia", en: "Testing & Tools" },
    items: [
      { name: "Pytest", className: "devicon-pytest-plain" },
      { name: "Vitest", className: "devicon-vitest-plain" },
      { name: "Postman", className: "devicon-postman-plain" },
      { name: "Claude Code", className: "", imageSrc: anthropicIcon },
      { name: "GitHub Copilot", className: "devicon-github-original" },
    ],
  },
] as const;

export const TECHNOLOGIES = TECH_CATEGORIES.flatMap((c) => c.items);
export type Technology = (typeof TECHNOLOGIES)[number];
