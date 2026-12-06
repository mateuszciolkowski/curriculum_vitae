# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Rekruterzy IT & Hiring Managerowie:** Weryfikują profil techniczny na stanowiska Software Developer (Python/FastAPI + React/TypeScript), oceniając jakość kodu, zrealizowane projekty komercyjne oraz poziom inżynierski.
- **Klienci B2B & Zleceniodawcy:** Szukają zaufanego wykonawcy kompleksowych aplikacji webowych i systemów biznesowych (TMS, architektura asynchroniczna, systemy workflow).
- **Społeczność Tech & Organizatorzy Hackathonów:** Weryfikują osiągnięcia konkursowe, innowacyjność projektów i umiejętność szybkiego prototypowania.

## Product Purpose

Interaktywne portfolio oraz curriculum vitae online prezentujące doświadczenie zawodowe, portfolio projektowe i osiągnięcia hackathonowe. Zastępuje tradycyjne statyczne CV bogatym, interaktywnym doświadczeniem webowym z natychmiastowym dostępem do metryk, technologii i dowodów wykonania.

## Positioning

Software Developer łączący solidny backend (Python, FastAPI, relacyjne bazy PostgreSQL, asynchroniczność) z nowoczesnym frontendem (React 19, TypeScript, Tailwind CSS). Pozycję uwiarygadniają udokumentowane sukcesy w prestiżowych hackathonach oraz doświadczenie w architekturze systemów komercyjnych (np. TMS).

## Operating Context

- Prezentacja online (GitHub Pages / custom domain) na ekranach desktopowych i mobilnych.
- Odbiorca często dysponuje ograniczonym czasem (30–60 sekund na wstępny skan profilu) i potrzebuje szybkiego dotarcia do konkretnych projektów, repozytoriów, wdrożeń oraz danych kontaktowych.

## Capabilities and Constraints

- **Technologia:** Single Page Application w React 19 + TypeScript + Vite + Tailwind CSS.
- **Dwujęzyczność (i18n):** Pełne, płynne wsparcie dla języka polskiego (PL) i angielskiego (EN).
- **Motywy:** Przełącznik Dark Mode / Light Mode z płynnym przejściem i persystencją preferencji.
- **Widoki:** Strona główna CV (doświadczenie, edukacja, certyfikaty, umiejętności), dedykowana sekcja Hackathonów oraz szczegółowy katalog Projektów z podstronami/modalem detali.

## Brand Commitments

- **Nazwisko i rola:** Mateusz Ciołkowski — Software Developer.
- **Ton komunikacji:** Profesjonalny, precyzyjny, pozbawiony zbędnego lania wody, oparty na konkretnych technologiach i mierzalnych rezultatach.

## Evidence on Hand

- Doświadczenie komercyjne (m.in. SHM Sp. z o.o., GreenTransit TMS).
- Szczegółowe opisy zrealizowanych projektów i hackathonów w `src/data/`.
- Repozytoria i linki demonstracyjne zintegrowane w danych źródłowych.

## Product Principles

1. **Dowody ponad deklaracje:** Każda umiejętność i twierdzenie są poparte konkretnym projektem, repozytorium lub nagrodą z hackathonu.
2. **Szybkość skanowania i głęboka czytelność:** Architektura informacji umożliwia natychmiastowe zorientowanie się w profilu (nagłówek, technologie), jak i zgłębienie szczegółów technicznych projektu.
3. **Płynność i responsywność bez barier:** Natychmiastowe przełączanie języka (PL/EN) i motywu, brak zbędnych opóźnień, perfekcyjne dopasowanie na mobile i desktop.

## Visual Direction

Kierunek „Ciemny z sygnałem”: grafit, jeden akcent bursztynowy, krój Familjen Grotesk, cienkie linie zamiast kart. Jasny motyw jest lustrem ciemnego (te same tokeny i miejsca akcentu). Kolory wyłącznie przez tokeny z `src/styles/tokens.css`; zakazane: kolorowy pasek z lewej strony elementu, karty z cieniem i dużym zaokrągleniem, pigułki z kropką, gradienty, glassmorphism. Bramka: `node scripts/check-design.mjs`.

## Accessibility & Inclusion

- Semantyczna struktura HTML (nagłówki, etykiety).
- Wysoki kontrast w obu motywach (Dark i Light) oraz czytelna typografia.
