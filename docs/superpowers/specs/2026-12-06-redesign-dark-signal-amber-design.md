# Redesign: kierunek „Ciemny z sygnałem” (bursztyn) + modularna architektura UI

Data: 2026-12-06

## Intencja

Obecny wygląd (kremowe tło `#f4ecdc`, pomarańczowe akcenty, szeryfowy nagłówek, zaokrąglone karty z cieniem, pigułka-badge) jest odbierany jako „AI slop”. Celem jest wygląd, który rekruter w 30–60 s odbierze jako dopracowany i własny, przy zachowaniu obecnego układu strony. Przy okazji kod UI ma zostać uporządkowany modularnie, żeby kolejne zmiany wyglądu nie wymagały przechodzenia ~2200 linii klas Tailwinda.

## Cele

- Kierunek „D — Ciemny z sygnałem”: grafit, jeden akcent bursztynowy, grotesk, cienkie linie.
- Jasny motyw jako lustrzane odbicie ciemnego: ten sam układ, akcenty w tych samych miejscach, zmienia się tylko jasność.
- Kolory zdefiniowane raz, jako tokeny semantyczne; komponenty nie znają surowych kolorów ani wariantu `dark:`.
- `CvPage.tsx` (~1000 linii) rozbity na sekcje i współdzielone prymitywy UI.

## Non-goals

- Zmiana układu stron (kolejność i struktura sekcji, nawigacja CV / Projekty / Hackathony zostają).
- Zmiana treści w `src/data/` i `src/constants/` (poza usunięciem martwego kodu stylów).
- Router, nowe biblioteki UI, zmiana PDF viewera, i18n czy analityki.
- Aktualizacja plików PDF z CV.

## Anty-cele (porażka, nawet jeśli „działa”)

- Wzorce kojarzone z AI: kolorowy pasek z lewej strony karty, karty z tłem + cieniem + dużym zaokrągleniem, pigułka z kropką, gradienty, glow, glassmorphism.
- Jasny motyw jako „doklejony” — inne proporcje, inne miejsca akcentu, słabszy kontrast.
- Surowe kolory (`stone-*`, `orange-*`, `slate-*`, `#hex`) lub `dark:` w komponentach po migracji.

## Ograniczenia

- React 19 + TypeScript + Vite + Tailwind CSS v4, deploy przez GitHub Actions na push do `main`.
- Bez nowych zależności npm. Font przez Google Fonts (jak obecnie Instrument Sans).
- Kontrast WCAG AA dla tekstu w obu motywach (akcent jako tekst też).
- PL/EN, przełącznik motywu i jego persystencja w `localStorage` działają jak dziś.

## Podejścia (rozważone)

1. **Tokeny semantyczne + przejście po komponentach** — wybrane. Gwarantuje lustro (te same klasy w obu motywach), jedno miejsce zmiany kolorów; koszt to przejście każdego komponentu, które i tak jest potrzebne (karty → wiersze).
2. Podmiana wartości w obecnych klasach (`orange`→`amber`, `stone`→grafit) — mniejszy diff, ale każdy kolor żyje w dwóch miejscach (`x` i `dark:x`), lustro trzeba pilnować ręcznie.
3. Nowe komponenty od zera obok starych — przepisywanie działającej logiki (PDF, modale, i18n), za duże ryzyko.

Użytkownik wybrał (1) i zażyczył sobie dobrej modularności i architektury.

## Decyzje użytkownika

- Układ zostaje, zmienia się klimat.
- Kierunek D, akcent bursztynowy.
- Jasny = lustro ciemnego.
- Doświadczenie (i analogiczne listy) jako wiersze rozdzielone cienką linią — bez tła, ramki, paska. Bieżącą pozycję wyróżnia tylko bursztynowa data.
- Stanowisko w nagłówku: „Software Developer” (już wdrożone).

Makieta referencyjna: `.superpowers/brainstorm/41254-1796547723/content/d-bursztyn-v2.html` (lokalnie, poza gitem).

## Design system

### Tokeny (Tailwind v4 `@theme` + zmienne CSS)

Zmienne w `:root` (jasny) i `:root.dark` (ciemny); `@theme inline` mapuje je na utility, np. `bg-canvas`, `text-fg`, `text-muted`, `border-line`, `text-accent`, `bg-accent`, `text-on-accent`, `bg-accent-soft`.

| token | ciemny | jasny | użycie |
|---|---|---|---|
| `canvas` | `#15171a` | `#f3f2ee` | tło strony |
| `surface` | `#1b1e22` | `#ebe9e3` | rzadkie wypełnienia (modale, navbar) |
| `fg` | `#e7e5df` | `#16181b` | tekst główny, nagłówki |
| `body` | `#a9abad` | `#45474a` | tekst akapitów |
| `muted` | `#8b8d90` | `#6d6f72` | etykiety, daty, meta |
| `line` | `#2c2f34` | `#d6d4cd` | linie, ramki przycisków |
| `accent` | `#ff9f1c` | `#b45309` | akcent (tekst i wypełnienie) |
| `on-accent` | `#15171a` | `#ffffff` | tekst na `bg-accent` |
| `accent-soft` | `rgba(255,159,28,.10)` | `rgba(180,83,9,.08)` | tło chipów stacku |

Wartości mogą zostać skorygowane w trakcie, jeśli pomiar kontrastu AA wypadnie poniżej progu — korekta tylko w tokenach.

### Typografia

- Jeden krój: **Familjen Grotesk** (400/500/700) zamiast Instrument Sans i szeryfu nagłówka.
- Nazwisko: 700, ciasny tracking (`-0.02em`), interlinia ~1, z bursztynową kropką na końcu.
- Etykiety sekcji: małe wersaliki, `letter-spacing: .12em`, kolor `muted`.

### Zasady stylu

- Brak cieni, gradientów, blur/glass; zaokrąglenia maks. 2–4 px.
- Akcent tylko w: kropce po nazwisku, aktywnej zakładce nawigacji, dacie bieżącej pozycji, tagach technologii przy pozycjach, głównym przycisku (CTA), stanach hover/focus linków.
- Listy (doświadczenie, edukacja, certyfikaty, projekty, hackathony, osiągnięcia) jako wiersze z `border-top: line`.
- Focus widoczny: obrys w kolorze `accent`.

### Domyślny motyw

Pierwsza wizyta: `prefers-color-scheme` systemu; potem wybór z `localStorage` (jak dziś). Ustawienie klasy `dark` przed pierwszym renderem (skrypt inline w `index.html`), żeby nie było mignięcia złego motywu.

## Architektura kodu

```
src/
  styles/
    tokens.css            # zmienne kolorów (light/dark) + @theme inline + font
  components/
    ui/                   # prymitywy, bez wiedzy o danych
      Button.tsx          # warianty: primary | ghost (+ size sm); zastępuje buttonStyles.ts
      Tag.tsx             # tag technologii / chip stacku
      SectionHeading.tsx  # etykieta sekcji + układ 12-kolumnowy sekcji
      ListRow.tsx         # wiersz listy z linią: tytuł, meta/data, opis, slot
      Modal.tsx           # wspólny modal (CV, certyfikat, hobby)
      ThemeToggle.tsx, LanguageToggle.tsx
    layout/
      Navbar.tsx, Footer.tsx, BackToTop.tsx
    cv/                   # sekcje strony CV, każda czyta swoje dane z src/data
      Hero.tsx, About.tsx, Experience.tsx, Education.tsx,
      Skills.tsx, Achievements.tsx, ProjectsTeaser.tsx, Hobbies.tsx
      CvPage.tsx          # tylko kompozycja sekcji + stan modali
    pages/
      ProjectsPage.tsx, HackathonsPage.tsx   # przeniesione i przepięte na prymitywy ui/
    PdfViewer.tsx
```

Zasady:
- Komponenty w `ui/` przyjmują dane przez propsy, nie importują `src/data`.
- Sekcje w `cv/` składają `ui/` i czytają dane; nie definiują własnych kolorów.
- Wariantowość prymitywów przez prostą mapę `variant → klasy` (bez nowych bibliotek typu cva).
- Do usunięcia: `src/styles/buttonStyles.ts` (po migracji), martwy `src/components/ProjectDetailPage.tsx` (nigdzie nie importowany, własna paleta `slate`), nieużywany barrel `src/components/init.ts`, stałe `CANVAS_BG*`.

## Weryfikacja

- `npm run build` i `npm run lint` przechodzą.
- `grep` po `src/components` nie znajduje `dark:`, `stone-`, `orange-`, `slate-` ani `#[0-9a-f]{3,6}` w klasach.
- Przegląd wizualny obu motywów na desktopie i mobile (CV, Projekty, Hackathony, modale, PDF viewer) względem makiety.
- Kontrast AA tokenów tekstowych (`fg`, `body`, `muted`, `accent` na `canvas`) policzony skryptem.

## Pozostawione wykonawcy

- Dokładne odstępy i rozmiary w sekcjach (trzymać obecne, o ile nie kolidują z nowym stylem).
- Szczegóły mobilnej nawigacji (zachować obecne zachowanie).
- Jak oznaczyć zwycięstwa/medale w hackathonach (ikony zostają, kolor przez tokeny).
- Kolejność migracji (sugerowana: tokeny → prymitywy → layout → sekcje CV → Projekty/Hackathony → sprzątanie).
