# admin-kit docs site: design

## Intent

A public GitHub Pages site for `@facilitra/admin-kit` with the docs and live,
clickable examples of the components, in the visual language of
`facilitra-landing`. It gives more visual information than the README alone and
doubles as a portfolio piece.

## Goals

- Live demos of each component group, running on fake in-memory data.
- The README rendered as the docs page. It stays the single source.
- The landing's look: its tokens, fonts (DM Sans, Inter, JetBrains Mono), the
  dotted-square eyebrow, pill buttons, dotted hero backdrop and logo.
- A palette switch, Facilitra and Ignitae, that re-skins the live demos. This
  shows the colour contract, which is the kit's headline feature.
- Deployed to `facilitra.github.io/admin-kit` on every push to `main`.

## Non-goals

- A generated props/API reference, versioned docs, search, i18n or Storybook.
- A dark mode for the site. The landing has no dark palette. Add it later if
  wanted.

## Anti-goals

- A second copy of the docs that drifts away from the README.
- Anything that ends up in the published package.
- A showcase that fails the kit's own contrast rules.

## Constraints

- Eight kit modules use `next/link` and `next/navigation`, so the site is a
  real Next 16 app built as static files: `output: "export"`,
  `basePath: "/admin-kit"`, `images.unoptimized`.
- There must be only one copy of React. The site lives in `site/` but resolves
  from the root `node_modules`, and its extra deps go in the root
  `devDependencies`: `tailwindcss`, `@tailwindcss/postcss`, `react-markdown`
  and `remark-gfm`. The README has tables, which is why `remark-gfm` is needed.
  The package's `files` field already keeps all of this out of the package.
- There is no server. Actions are fake async functions with a short delay.
  Components that read `useSearchParams` sit inside `<Suspense>`, as a static
  export requires.
- The landing's `#ff6542` is 2.66:1 on its page colour, and `ak-accent` needs
  3:1. Its `#e54d2a` passes that, but white text on it is only 3.87:1, and
  `ak-on-accent` needs 4.5:1. So the site maps `ak-accent` to a darker orange
  (around `#c9401f`). A test checks every palette value against the README's
  contrast list.

## Approaches

1. **A Next static site in `site/`, deployed to Pages by an Action. (Picked.)**
   It copies the landing's tokens and a few pieces, imports the kit the way
   an app does (`@facilitra/admin-kit/*`, aliased to `../dist`, rebuilt before
   each site build so the demos always match the code), and renders the
   README. Cost:
   about 10 files, and the copied styles can drift from the landing.
2. **One hand-written HTML page with screenshots.** It needs no build, but
   nothing is live and the screenshots go stale each release.
3. **A page on the landing site.** The styles come for free, but every kit
   change means redeploying the landing, and it isn't GitHub Pages.

## Design

- `site/next.config.ts`, `site/postcss.config.mjs`, `site/tsconfig.json`.
- `site/app/globals.css` holds:
  - the landing's tokens and base styles;
  - `@source "../../dist"`, as the README tells apps to do;
  - the `ak-*` mapping onto `--ak-*` CSS variables.
- `site/lib/palettes.ts` holds the Facilitra and Ignitae values (Ignitae uses
  its `brand` blue scale). They're set as CSS variables on `<html>`, so
  portaled UI (dialog, bulk bar, toasts) gets them too. A test checks them
  against the README's contrast list.
- `site/app/layout.tsx`: the header (landing logo icon plus "admin-kit"), the
  footer, `AdminKitProvider`, and a minimal toast (a list in state that
  dismisses itself).
- `site/app/page.tsx`: a hero with the tagline, an install snippet and links
  to the docs and GitHub, the palette switch, then one section per group:
  - page header and stats;
  - a table with list controls: search, filter tabs, sort, pagination,
    selection and the bulk action bar;
  - the confirm dialog;
  - status badges and tones;
  - the sidebar;
  - sections and settings;
  - the error state;
  - busy buttons and focus hand-off.
- `site/app/docs/page.tsx` reads `../README.md` at build time and renders it
  with `react-markdown` and `remark-gfm`. Headings get the same ids GitHub
  gives them, so the README's `#colour-contract` links keep working.
- `site/components/` holds `Dots`, `Eyebrow` and `LogoIcon` copied from the
  landing, plus the demo components.
- Root scripts: `site:dev` and `site:build` (both run `pnpm build` first),
  and `site:typecheck`. The root `tsconfig.json` doesn't change. Vitest also
  picks up `site/**/*.test.ts`.
- `.github/workflows/pages.yml` runs on push to `main` and on manual dispatch.
  It runs pnpm install and `pnpm site:build`, uploads `site/out`, and deploys
  with `actions/deploy-pages`. Pages has to be switched to the "GitHub
  Actions" source once in the repo settings. That is outward-facing, so it
  gets confirmed before it's done.

## Left to the builder

The copy, the demo data, the spacing, the exact `ak-accent-text` and hover
shades (they must pass the contrast list in the README), and which of the
landing's details carry over beyond those listed above.
