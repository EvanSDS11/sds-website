# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Dev server at http://localhost:3000 (auto-opens browser)
npm run build      # Production build → dist/
npm run preview    # Preview production build at http://localhost:4173
npm run lint       # ESLint
```

No test suite exists. Verify changes visually via the dev server.

## Architecture

**Stack:** React 18 + React Router v6 + Vite. No state management library. All styling is inline JSX styles + a single global design-system CSS file.

### Routing
All content lives under `/us/*`. The root `/` and any unknown locale codes (e.g. `/de/`, `/fr/`) redirect to `https://sdsmanager.com/<locale>` or fall back to `/us/`. Routes are defined in `src/App.jsx` — each page gets both a trailing-slash and non-trailing-slash route.

### Design System
`src/styles/global.css` is the single source of truth for all CSS tokens and utility classes. It defines:
- **Color tokens** via CSS custom properties (`--navy-800`, `--blue-600`, `--teal-600`, etc.)
- **Typography tokens** (`--font-display` = Plus Jakarta Sans, `--font-body` = Inter, `--font-mono` = JetBrains Mono)
- **Layout tokens** (`--container-max: 1440px`, `--gutter: 3rem`, `--nav-h: 72px`)
- **Utility classes** — `.container`, `.section`, `.btn`, `.btn-primary/.btn-secondary/.btn-accent`, `.card`, `.grid-2/.grid-3/.grid-4`, `.pricing-card`, `.accordion`, `.page-hero`, `.ds-overline`

Always use CSS tokens for colors and spacing rather than hardcoding values. The `html` and `body` both have `min-width: 1024px` — this is intentional to prevent layout collapse when zooming out.

### Shared Components (`src/components/`)
- **`Layout.jsx`** — root shell; hides Navbar/Footer on `/signup`
- **`Navbar.jsx`** — sticky nav with mega-menu dropdowns (Solutions, Free Tools, About, Resources)
- **`UI.jsx`** — design system components: `Accordion`, `Tabs`, `SectionHeader`, `StatBar`, `TestimonialCard`, `PricingCard`, `CTASection`, `FeatureCard`
- **`ImageCard.jsx`** — card with full-bleed photo header and icon badge; used across all feature pages
- **`CustomerLogos.jsx`** — auto-scrolling logo carousel
- **`BarcodeSVG.jsx`** — animated barcode scan illustration used in the How It Works section
- **`Footer.jsx`** — site-wide footer

### Localization
`src/i18n.js` exports `LOCALES` (36 locales) and a `t(key, code)` translation function. `src/LocaleContext.jsx` provides `useLocale()` hook returning `{ code, locale, t, setCode, LOCALES }`. The active locale is persisted to `localStorage` under key `sds_locale`. The site currently only renders content for `us` — other locales redirect to the live sdsmanager.com domain.

### Page Conventions
- Pages use `<Helmet>` from `react-helmet-async` for `<title>` and meta description.
- Hero sections use inline styles with the `.page-hero` / `.inner-hero` CSS classes or custom `radial-gradient` backgrounds.
- **No pricing section on `Home.jsx`** — pricing lives exclusively on `src/pages/Pricing.jsx`.
- **No emojis** anywhere in the UI — use inline SVGs (stroke-based, feather-icon style) instead.
- Inline `<style>` blocks inside components are acceptable for responsive grid breakpoints (e.g. `@media(max-width:900px)`).

### Signup Page
`src/pages/Signup.jsx` is a full-viewport two-column layout (`420px` fixed left dark panel + flexible right form panel) that bypasses the normal Navbar/Footer shell. It renders a 2-step form entirely in local state with no backend integration — the submit handler simulates a delay then shows a success screen.
