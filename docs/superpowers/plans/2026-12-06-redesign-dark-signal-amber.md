# Redesign „Ciemny z sygnałem” (bursztyn) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Nowy wygląd strony CV (grafit + bursztyn, grotesk, wiersze z liniami, jasny motyw jako lustro ciemnego) na semantycznych tokenach kolorów, z `CvPage.tsx` rozbitym na moduły.

**Architecture:** Tokeny kolorów jako zmienne CSS w `:root`/`:root.dark`, zmapowane przez Tailwind v4 `@theme inline` na utility (`bg-canvas`, `text-muted`…). Prymitywy w `components/ui/` (bez danych), layout w `components/layout/`, sekcje CV w `components/cv/`, strony w `components/pages/`. Komponenty nie używają `dark:` ani surowych kolorów.

**Tech Stack:** React 19, TypeScript 5.9, Vite 7, Tailwind CSS 4.1, react-icons, devicon (CDN), Google Fonts.

**Spec:** `docs/superpowers/specs/2026-12-06-redesign-dark-signal-amber-design.md`

## Global Constraints

- Bez nowych zależności npm (brak frameworka testów — weryfikacja: `npm run build`, `npm run lint`, `scripts/check-design.mjs`).
- Font: Familjen Grotesk 400/500/700 (Google Fonts); jedyny krój strony.
- Tokeny i wartości dokładnie z tabeli w specu (sekcja „Tokeny”); korekty tylko w `src/styles/tokens.css`.
- Kontrast WCAG AA (≥ 4.5:1) dla `fg`, `body`, `muted`, `accent` na `canvas` w obu motywach.
- W `src/components/**` po migracji: zero `dark:`, `stone-`, `orange-`, `slate-`, `amber-`, `#hex` w klasach.
- Bez cieni, gradientów, `backdrop-blur`, zaokrągleń > `rounded` (4 px); żadnego kolorowego paska z lewej strony elementu.
- Akcent tylko: kropka po nazwisku, aktywna pozycja nawigacji, data bieżącej pozycji, tagi technologii, główny CTA, hover/focus linków.
- Treść, i18n (PL/EN), analityka (`trackEvent`), PDF viewer, nawigacja między widokami — zachowanie bez zmian.
- Commity bez linii atrybucji AI. Bez `git push` bez pytania użytkownika.
- Praca na gałęzi `redesign/dark-signal-amber` (od `main`).

## Review Focus

1. Pierwsza wizyta z systemem w trybie jasnym/ciemnym → strona startuje w motywie systemu, bez mignięcia drugiego motywu (Task 1, krok weryfikacji ręcznej + skrypt inline).
2. Zapisany wybór w `localStorage` nadpisuje system także po przeładowaniu (Task 1).
3. Bursztyn na jasnym tle jako tekst (daty, tagi, linki) — czytelny (Task 1, `check-design.mjs` liczy kontrast).
4. Modale (CV, certyfikat, hobby) zamykają się Escape i kliknięciem w tło, blokują scroll tła, działają w obu motywach (Task 2 `Modal`, Task 4).
5. Wąski ekran (≤ 375 px): nawigacja przewija się poziomo, wiersze listy nie rozjeżdżają daty i tytułu (Task 2 `ListRow`, Task 6 przegląd).

---

### Task 1: Gałąź, tokeny, font, domyślny motyw, skrypt kontroli

**Files:**
- Create: `src/styles/tokens.css`, `scripts/check-design.mjs`
- Modify: `src/index.css` (import tokens, usunąć stare kolory `:root`, font), `index.html` (font link, skrypt inline motywu), `src/contexts/ThemeContext.tsx:13-14`

**Interfaces:**
- Produces: utility Tailwinda `bg-canvas`, `bg-surface`, `text-fg`, `text-body`, `text-muted`, `border-line`, `text-accent`, `bg-accent`, `text-on-accent`, `bg-accent-soft`, `border-accent`, `ring-accent`, `font-sans` = Familjen Grotesk.
- Produces: `node scripts/check-design.mjs` → exit 0 / 1; sprawdza (a) kontrast tokenów tekstowych na `canvas` w obu motywach, parsując `tokens.css`, (b) brak zakazanych wzorców w `src/components/**/*.tsx`.

- [ ] **Step 1:** `git checkout -b redesign/dark-signal-amber`
- [ ] **Step 2: Napisz `scripts/check-design.mjs`** (Node, bez zależności): funkcja `contrast(hexA, hexB): number` (WCAG relative luminance); czyta `src/styles/tokens.css`, dla obu bloków (`:root`, `:root.dark`) sprawdza `fg|body|muted|accent` vs `canvas` ≥ 4.5; grep regexem `/\bdark:|\b(stone|orange|slate|amber)-\d|#[0-9a-fA-F]{3,8}\b|shadow-(sm|md|lg|xl|2xl)|backdrop-blur|rounded-(md|lg|xl|2xl|3xl)/` po `src/components/**/*.tsx` (`rounded-full` dozwolone — kropki, okrągłe przyciski ikon); wypisuje naruszenia `plik:linia`. Na końcu wbudowany self-check: `assert(Math.abs(contrast('#000000','#ffffff') - 21) < 0.01)`.
- [ ] **Step 3:** Uruchom `node scripts/check-design.mjs` — Expected: FAIL (brak `tokens.css` / naruszenia w obecnych komponentach). Potwierdza, że skrypt łapie problem.
- [ ] **Step 4: Utwórz `tokens.css`** z wartościami z tabeli speca (`--color-canvas` … `--color-accent-soft`) dla `:root` i `:root.dark`, `@theme inline { --color-canvas: var(--canvas); … --font-sans: "Familjen Grotesk", system-ui, sans-serif; }`. W `index.css` zaimportuj go po `@import "tailwindcss"`, ustaw `body { @apply bg-canvas text-fg font-sans; }`, usuń stare `color`/`background-color`/Instrument Sans. `index.html`: link Google Fonts Familjen Grotesk zamiast Instrument Sans/Serif.
- [ ] **Step 5: Domyślny motyw.** `ThemeContext`: init = `localStorage.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')`. `index.html` `<head>`: inline skrypt ustawiający klasę `dark` na `<html>` tą samą regułą przed załadowaniem bundla.
- [ ] **Step 6:** `node scripts/check-design.mjs` — Expected: część kontrastu PASS (wszystkie 8 par); część grep nadal FAIL (komponenty jeszcze niezmigrowane — to oczekiwane do Task 6). `npm run build` — PASS.
- [ ] **Step 7:** Ręcznie: wyczyść `localStorage`, przeładuj przy systemie dark i light — strona startuje w motywie systemu, bez mignięcia.
- [ ] **Step 8:** Commit `feat(design): add color tokens, Familjen Grotesk and system theme default`.

### Task 2: Prymitywy UI

**Files:**
- Create: `src/components/ui/Button.tsx`, `Tag.tsx`, `Section.tsx`, `ListRow.tsx`, `Modal.tsx`, `ThemeToggle.tsx`, `LanguageToggle.tsx`

**Interfaces (Produces):**
- `Button({ variant?: "primary" | "ghost"; size?: "md" | "sm"; as?: "button" | "a"; ...rest }): ReactElement` — `primary` = `bg-accent text-on-accent`, `ghost` = `border border-line text-fg hover:border-accent hover:text-accent`; `rounded` (4 px), bez cienia. Przekazuje `href/target/rel/onClick/children` dalej.
- `Tag({ children, icon?: string; tone?: "accent" | "soft" })` — `accent`: tekst w `text-accent` bez tła (tagi przy pozycjach); `soft`: `bg-accent-soft text-fg` (chipy stacku). `icon` = klasa devicon.
- `Section({ id, label, highlighted?: boolean, children })` — obecny układ `grid lg:grid-cols-12`, etykieta `lg:col-span-3` małymi wersalikami `tracking-[.12em] text-muted` (`text-accent` gdy `highlighted`), treść `lg:col-span-9`, klasy `reveal scroll-mt-20 py-14`, `border-t border-line` zamiast osobnych `<hr>`.
- `ListRow({ title: ReactNode; meta?: ReactNode; metaAccent?: boolean; subtitle?: ReactNode; onClick?: () => void; children? })` — `border-t border-line py-4`; tytuł i `meta` w jednym rzędzie (`flex justify-between gap-4`, na wąskim ekranie `flex-wrap`), `meta` w `text-muted` lub `text-accent` gdy `metaAccent`; gdy `onClick` — renderuje `<button>` z `hover:text-accent` i focus ring.
- `Modal({ open: boolean; onClose: () => void; labelledBy: string; children; size?: "md" | "lg" })` — `role="dialog" aria-modal`, tło `bg-canvas/80`, panel `bg-surface border border-line`, Escape i klik w tło zamykają, blokada scrolla `body` gdy otwarty, focus na panelu po otwarciu.
- `ThemeToggle()`, `LanguageToggle()` — logika 1:1 z `CvPage.tsx:184-203` (w tym `trackEvent`), wygląd `Button variant="ghost" size="sm"`.

- [ ] **Step 1:** Zaimplementuj powyższe pliki; żaden nie importuje z `src/data` ani `src/constants/technologies`.
- [ ] **Step 2:** `npm run build && npm run lint` — Expected: PASS. `node scripts/check-design.mjs` — Expected: brak naruszeń w `src/components/ui/**`.
- [ ] **Step 3:** Commit `feat(ui): add design-system primitives`.

### Task 3: Layout

**Files:**
- Create: `src/components/layout/Navbar.tsx`, `Footer.tsx`, `BackToTop.tsx`, `src/hooks/useSectionNav.ts`

**Interfaces:**
- Consumes: `ThemeToggle`, `LanguageToggle`, `Button` (Task 2).
- Produces: `useSectionNav(): { highlighted: string | null; scrollToSection(id: string): void }` — logika z `CvPage.tsx:114-120`.
- Produces: `Navbar({ sections: { id: string; label: string }[]; highlighted: string | null; onNavigate(id: string): void })` — sticky, `bg-canvas border-b border-line` (bez blur/przezroczystości), pozycje jako tekst `text-muted hover:text-fg`, aktywna `text-accent`; poziome przewijanie na mobile jak dziś.
- Produces: `Footer()` — tekst `© {rok} Mateusz Ciołkowski — Software Developer`, `text-muted`. `BackToTop()` — logika z `CvPage.tsx:50-60` i bloku `FLOATING BACK TO TOP`, `Button variant="ghost" size="sm"`.

- [ ] **Step 1:** Zaimplementuj pliki.
- [ ] **Step 2:** `npm run build && npm run lint` — PASS; `check-design.mjs` — brak naruszeń w `layout/**`.
- [ ] **Step 3:** Commit `feat(layout): extract navbar, footer and back-to-top`.

### Task 4: Sekcje CV i modale, nowe `CvPage`

**Files:**
- Create: `src/components/cv/Hero.tsx`, `About.tsx`, `Experience.tsx`, `Education.tsx`, `Skills.tsx`, `Achievements.tsx`, `ProjectsTeaser.tsx`, `Hobbies.tsx`, `CvPreviewModal.tsx`, `CertificateModal.tsx`, `HobbyModal.tsx`, `src/components/cv/CvPage.tsx`
- Modify: `src/data/experience.ts` (dodaj `current?: boolean` do typu, `current: true` dla `hrk`), `src/App.tsx` (import z `components/cv/CvPage`)
- Delete: `src/components/CvPage.tsx`

**Interfaces:**
- Consumes: wszystko z Task 2–3.
- Produces: `CvPage({ onHackathonsClick(id?: string): void; onProjectsClick(id?: string): void })` — sygnatura bez zmian; tylko kompozycja: `Navbar`, sekcje, modale, `Footer`, `BackToTop`, `useSectionNav`, observer `.reveal`, stan otwartych modali.
- Każda sekcja: `({ highlighted: boolean, ...callbacki })`, czyta swoje dane z `src/data`/`src/constants`, opakowana w `Section`.

Wymagania wizualne (ze speca):
- `Hero`: bez pigułki — stanowisko jako zwykły tekst `text-body` pod nazwiskiem; `<h1>` Familjen Grotesk 700, `tracking-[-0.02em] leading-none`, nazwisko + `<span class="text-accent">.</span>`; linki kontaktu `text-body hover:text-accent` z podkreśleniem `border-line`; CTA: Projekty/Hackathony = `ghost`, „Zobacz CV” = `primary`.
- `Experience`: każda pozycja = `ListRow` (tytuł = rola, `meta` = data, `metaAccent` = `exp.current`, `subtitle` = firma), opis `text-body`, bullety z kreską `–` w `text-muted` (bez kropek w akcencie), technologie jako `Tag tone="accent"`.
- `Education`, certyfikaty, `Achievements`, `ProjectsTeaser` (projekty + hackathony), `Hobbies`: listy jako `ListRow`; klik certyfikatu/hobby otwiera modal, klik projektu/hackathonu woła `onProjectsClick(id)`/`onHackathonsClick(id)` jak dziś.
- `Skills`: kategorie z `TECH_CATEGORIES` — etykieta kategorii `text-muted` (bez kolorowych kropek/tła per kategoria; pola `badgeBg/badgeText/dotColor` przestają być używane), chipy `Tag tone="soft"`; języki jak dziś, w tokenach.
- Modale na `Modal`; `CvPreviewModal` zawiera istniejący `PdfViewer` i przyciski Pobierz/Otwórz (`openCvInNewTab` przeniesione 1:1).

- [ ] **Step 1:** Zaimplementuj sekcje i modale, przenosząc logikę 1:1 (teksty PL/EN, `trackEvent`, swipe w `HobbyModal`).
- [ ] **Step 2:** Usuń stary `src/components/CvPage.tsx`, przepnij `App.tsx`.
- [ ] **Step 3:** `npm run build && npm run lint` — PASS; `check-design.mjs` — brak naruszeń w `cv/**`.
- [ ] **Step 4:** Ręcznie (`npm run dev`), oba motywy: wszystkie sekcje widoczne, nawigacja przewija i podświetla, trzy modale otwierają/zamykają się (Escape, tło), PL↔EN, „Zobacz CV” pokazuje PDF.
- [ ] **Step 5:** Commit `refactor(cv): split CvPage into sections and restyle on tokens`.

### Task 5: Strony Projekty i Hackathony, PdfViewer

**Files:**
- Move+modify: `src/components/ProjectsPage.tsx` → `src/components/pages/ProjectsPage.tsx`, `src/components/HackathonsPage.tsx` → `src/components/pages/HackathonsPage.tsx`
- Modify: `src/components/PdfViewer.tsx` (2 klasy `dark:`), `src/App.tsx` (importy)

**Interfaces:**
- Consumes: `Button`, `Tag`, `ListRow`, `Modal`, `ThemeToggle`, `LanguageToggle` (Task 2).
- Produces: `ProjectsPage({ onBackToCv(): void; initialProjectId?: string })`, `HackathonsPage({ onBackToCv(): void; initialHackathonId?: string })` — sygnatury bez zmian.

- [ ] **Step 1:** Przenieś pliki (`git mv`), zamień `buttonStyles.*` na `Button`, karty na `ListRow`/układ z liniami, kolory na tokeny; ikony medali/pucharów w `text-accent`.
- [ ] **Step 2:** `npm run build && npm run lint` — PASS; `check-design.mjs` — brak naruszeń w `pages/**` i `PdfViewer.tsx`.
- [ ] **Step 3:** Ręcznie: wejście w projekt/hackathon z CV otwiera właściwą pozycję (`initial*Id`), powrót przywraca scroll CV, oba motywy.
- [ ] **Step 4:** Commit `refactor(pages): restyle projects and hackathons on design primitives`.

### Task 6: Sprzątanie i bramka końcowa

**Files:**
- Delete: `src/styles/buttonStyles.ts`, `src/components/ProjectDetailPage.tsx`, `src/components/init.ts`
- Modify: `src/constants/technologies.ts` (usuń nieużywane pola `badgeBg/badgeText/dotColor` z typu i danych), `src/index.css` (usuń nieużywane style, np. stare zmienne kolorów), `PRODUCT.md` (rola „Software Developer”, krótki opis nowego kierunku wizualnego)

- [ ] **Step 1:** Usuń pliki i pola; `grep -rn "buttonStyles\|ProjectDetailPage\|badgeBg\|dotColor" src` — Expected: brak wyników.
- [ ] **Step 2:** `node scripts/check-design.mjs` — Expected: PASS (exit 0), zero naruszeń. `npm run build && npm run lint` — PASS.
- [ ] **Step 3:** Przegląd wizualny względem makiety `d-bursztyn-v2.html`: desktop i 375 px, oba motywy, CV / Projekty / Hackathony / 3 modale / PDF. Lustro: te same miejsca akcentu w obu motywach.
- [ ] **Step 4:** Commit `chore: remove legacy styles and dead components`.
