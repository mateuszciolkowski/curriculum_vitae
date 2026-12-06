export type Experience = {
  id: string;
  company: string;
  /** the ongoing position — its date is highlighted */
  current?: boolean;
  role: { pl: string; en: string };
  date: { pl: string; en: string };
  description: { pl: string; en: string };
  technologies?: { name: string; icon?: string }[];
  details?: {
    pl: { bullets: string[] };
    en: { bullets: string[] };
  };
};

export const EXPERIENCE: Experience[] = [
  {
    id: "hrk",
    company: "HRK S.A.",
    current: true,
    role: {
      pl: "Software Developer",
      en: "Software Developer",
    },
    date: {
      pl: "09/2026 – Obecnie",
      en: "09/2026 – Present",
    },
    description: {
      pl: "Rozwój aplikacji webowych wspierających procesy biznesowe firmy, a także integracji z zewnętrznymi systemami i źródłami danych.",
      en: "Developing web applications that support the company's business processes, along with integrations with external systems and data sources.",
    },
    technologies: [
      { name: "Python", icon: "devicon-python-plain" },
      { name: "FastAPI", icon: "devicon-fastapi-plain" },
      { name: "SQLAlchemy", icon: "devicon-sqlalchemy-plain" },
      { name: "Alembic", icon: "devicon-sqlalchemy-plain" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { name: "Redis", icon: "devicon-redis-plain" },
      { name: "React", icon: "devicon-react-original" },
      { name: "TypeScript", icon: "devicon-typescript-plain" },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-original" },
      { name: "Pytest", icon: "devicon-pytest-plain" },
      { name: "Vitest", icon: "devicon-vitest-plain" },
      { name: "Docker", icon: "devicon-docker-plain" },
    ],
    details: {
      pl: {
        bullets: [
          "Tworzenie aplikacji webowych w React 19 i TypeScript (Tailwind CSS, TanStack Query, React Hook Form + Zod), z naciskiem na czytelny interfejs i walidację formularzy.",
          "Projektowanie i rozwój asynchronicznych API w FastAPI z SQLAlchemy i PostgreSQL, w tym modelowanie bazy danych i migracje Alembic.",
          "Automatyzacja procesów biznesowych za pomocą zadań w tle: cykliczne przetwarzanie danych, generowanie powiadomień i ograniczanie pracy ręcznej.",
          "Integracje z zewnętrznymi systemami i rejestrami danych przez API oraz obsługa przechowywania plików w S3.",
          "Implementacja kontroli dostępu opartej na rolach (RBAC) oraz pełnej historii zmian danych.",
          "Dbanie o jakość kodu: testy automatyczne (pytest, Vitest), statyczna analiza (Ruff, mypy, ESLint), skany bezpieczeństwa i wdrożenia w kontenerach Docker.",
        ],
      },
      en: {
        bullets: [
          "Building web applications in React 19 and TypeScript (Tailwind CSS, TanStack Query, React Hook Form + Zod), focusing on a clear interface and form validation.",
          "Designing and developing asynchronous FastAPI APIs with SQLAlchemy and PostgreSQL, including database modelling and Alembic migrations.",
          "Automating business processes with background jobs: scheduled data processing, notifications and reducing manual work.",
          "Integrating external systems and data registries via APIs, and handling S3 file storage.",
          "Implementing role-based access control (RBAC) and a full data change history.",
          "Maintaining code quality: automated tests (pytest, Vitest), static analysis (Ruff, mypy, ESLint), security scanning and Docker container deployments.",
        ],
      },
    },
  },
  {
    id: "shm",
    company: "SHM Sp. z o.o.",
    role: {
      pl: "Software Developer",
      en: "Software Developer",
    },
    date: {
      pl: "06/2026 – 08/2026",
      en: "06/2026 – 08/2026",
    },
    description: {
      pl: "Praca nad projektem GreenTransit – platformą do zarządzania transportem (TMS) oraz cyfrowym obiegiem dokumentów przewozowych.",
      en: "Worked on the GreenTransit project – a Transport Management System (TMS) platform for digital transport document workflows.",
    },
    technologies: [
      { name: "React", icon: "devicon-react-original" },
      { name: "TypeScript", icon: "devicon-typescript-plain" },
      { name: "Python", icon: "devicon-python-plain" },
      { name: "FastAPI", icon: "devicon-fastapi-plain" },
      { name: "SQLAlchemy", icon: "devicon-sqlalchemy-plain" },
      { name: "Alembic", icon: "devicon-sqlalchemy-plain" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { name: "Pytest", icon: "devicon-pytest-plain" },
      { name: "Vitest", icon: "devicon-vitest-plain" },
      { name: "Docker", icon: "devicon-docker-plain" },
    ],
    details: {
      pl: {
        bullets: [
          "Projektowanie i rozwój systemu TMS wraz z konfiguratorem cyfrowych dokumentów przewozowych, w tym generowanie dokumentów PDF na bazie szablonów Jinja2.",
          "Rozwój asynchronicznego API w FastAPI z bazą PostgreSQL, obejmującego logikę biznesową transportu.",
          "Wdrożenie aplikacji jako PWA działającej offline dzięki cache'owaniu danych po stronie klienta.",
          "Budowa responsywnego, wielojęzycznego interfejsu w React 19 i TypeScript (Tailwind CSS, shadcn/ui) na podstawie makiet UI/UX.",
          "Konfiguracja pipeline'u CI/CD: automatyczne testy (pytest, Vitest), budowanie obrazów Docker i automatyczny deploy.",
        ],
      },
      en: {
        bullets: [
          "Designing and developing a TMS system with a digital transport document configurator, including PDF generation using Jinja2 templates.",
          "Developing an asynchronous FastAPI API with a PostgreSQL database, covering transport business logic.",
          "Implementing the application as a PWA that works offline via client-side data caching.",
          "Building a responsive, multilingual interface in React 19 and TypeScript (Tailwind CSS, shadcn/ui) based on UI/UX mockups.",
          "Configuring the CI/CD pipeline: automated tests (pytest, Vitest), Docker image builds, and automatic deployment.",
        ],
      },
    },
  },
];
