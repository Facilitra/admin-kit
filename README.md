# @facilitra/admin-kit

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

The admin UI shared by Facilitra's Next.js apps: page header, tables, list
controls that keep their state in the URL, confirm dialogs, bulk actions, status
pills, stat tiles, a sidebar. One set of components, so an admin page looks and
behaves the same in every app.

Each app keeps its **own colours**. The kit never names a palette: it styles
itself with `ak-*` colour tokens (`bg-ak-surface`, `text-ak-heading`,
`outline-ak-accent`) that the app maps onto its own, once, in its globals.

Requires Next.js 16, React 19, Tailwind CSS 4 and `lucide-react` 1 in the host
app. Ships compiled ESM in `dist/` (committed: installs from a git tag run no
build).

## Install

```json
"@facilitra/admin-kit": "github:Facilitra/admin-kit#v0.1.0"
```

```bash
pnpm install
```

The repo is **private**, so the machine running the install (laptop, GitHub
runner, Docker build) needs git credentials that can read `Facilitra/admin-kit`.

Peer dependencies: `react` ^19, `react-dom` ^19, `next` ^16, `lucide-react` ^1.

## Setup

Three things, once per app.

### 1. Define the colour tokens

In `globals.css`, give each token of the [contract](#colour-contract) a value.
Use `@theme inline` and point each token at the app's existing variable: the
utility then reads that variable at run time and follows the app's dark switch.
The kit uses no `dark:` on these tokens, so dark mode is whatever your tokens do.

Ignitae, whose tokens are `page`, `surface`, `heading`, ... switching under
`.dark`, and a `brand` scale:

```css
@theme inline {
  --color-ak-page: var(--color-page);
  --color-ak-surface: var(--color-surface);
  --color-ak-surface-muted: var(--color-surface-muted);
  --color-ak-surface-hover: var(--color-surface-hover);
  --color-ak-heading: var(--color-heading);
  --color-ak-body: var(--color-body);
  --color-ak-label: var(--color-label);
  --color-ak-muted: var(--color-muted);
  --color-ak-faint: var(--color-faint);
  --color-ak-border: var(--color-border);
  --color-ak-border-hover: var(--color-border-hover);
  --color-ak-accent: var(--color-brand-500);
  --color-ak-accent-hover: var(--color-brand-600);
  /* The text colour at 8% over whatever is behind: pale in light, deep in dark,
     and no `.dark` override needed. */
  --color-ak-accent-text: var(--color-brand);
  --color-ak-accent-subtle: color-mix(in srgb, var(--color-brand) 8%, transparent);
  --color-ak-on-accent: #fff;
}
```

[`theme.css`](./theme.css) is the same list as a blank template, with what each
token is used for and the contrast the values must keep.

The status tones (`StatusBadge`, `Stats`) are not part of the contract: they use
Tailwind's default `green`, `amber`, `red`, `blue`, `purple` and `gray` with
`dark:` variants. The app needs the default palette and Tailwind 4's class-based
dark variant:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

### 2. Let Tailwind see the kit's classes

Tailwind 4 only generates the classes it finds in the sources it scans, and it
skips `node_modules`. Add the kit's `dist` as a source, with the path relative
to the `globals.css` that holds the line:

```css
@import "tailwindcss";
@source "../../node_modules/@facilitra/admin-kit/dist";
```

`dist` is compiled, so `transpilePackages` is not needed. It is only needed if
you ever import the TypeScript source instead (`src/`) of the published build.

### 3. Mount the provider

`AdminKitProvider` gives the kit's hooks your toasts and mounts `ConfirmProvider`
(for `useConfirm`). It takes `toast: { success(m: string): void; error(m: string): void }`,
which is what both apps' `useToast()` already returns.

Your `useToast()` is a hook and `AdminKitProvider` is a Client Component, so a
Server Component layout cannot pass one to the other. Bridge them in a small
client component:

```tsx
// admin-providers.tsx
"use client";

import { AdminKitProvider } from "@facilitra/admin-kit/provider";
import { useToast } from "@/components/ui/toast";

export function AdminProviders({ children }: { children: React.ReactNode }) {
  const toast = useToast();
  return <AdminKitProvider toast={toast}>{children}</AdminKitProvider>;
}
```

```tsx
// admin layout (Server Component)
<AdminProviders>{children}</AdminProviders>
```

Replace any `ConfirmProvider` you mounted yourself: the provider mounts it.
`ListUrlMemory` (from `/back-link`) is separate: render it once in the admin
layout, anywhere.

## Imports

One subpath per module, no root barrel. A barrel would mix the server-safe
modules with the client ones and pull client code into Server Components.

| Import | Exports | Runs on |
|---|---|---|
| `@facilitra/admin-kit/provider` | `AdminKitProvider`, `type AdminKitToast` | client |
| `@facilitra/admin-kit/actions` | `useAdminAction`, `useBulkAction`, `runBulk`, `bulkMessage`, `type BulkOutcome` | client |
| `@facilitra/admin-kit/confirm` | `ConfirmProvider`, `useConfirm`, `canConfirm`, `type ConfirmOptions`, `type ConfirmResult` | client |
| `@facilitra/admin-kit/list-controls` | `SortTh`, `SearchBox`, `FilterTabs`, `Pagination`, `SelectAllCheckbox`, `RowCheckbox`, `type FilterOption` | client |
| `@facilitra/admin-kit/bulk-action-bar` | `BulkActionBar`, `type BulkAction` | client |
| `@facilitra/admin-kit/sidebar` | `Sidebar`, `type NavItem`, `type NavGroup` | client |
| `@facilitra/admin-kit/back-link` | `BackLink`, `ListUrlMemory` | client |
| `@facilitra/admin-kit/error-state` | `ErrorState` | client |
| `@facilitra/admin-kit/page-header` | `PageHeader` | server or client |
| `@facilitra/admin-kit/section` | `Section`, `SettingsList`, `Setting` | server or client |
| `@facilitra/admin-kit/table` | `Table`, `TableHead`, `TableBody`, `Th`, `EmptyState` | server or client |
| `@facilitra/admin-kit/stats` | `Stats`, `type Stat` | server or client |
| `@facilitra/admin-kit/status-badge` | `StatusBadge`, `statusLabel` | server or client |
| `@facilitra/admin-kit/tone` | `Tone`, `toneFill`, `toneText` | server or client |
| `@facilitra/admin-kit/format` | `formatDate`, `formatDateTime`, `formatNumber`, `formatCurrency` | server or client |
| `@facilitra/admin-kit/list-url` | `listHref`, `nextSort`, `parseListParams`, `type SortOrder` | server or client |
| `@facilitra/admin-kit/theme.css` | the colour contract, as a template | CSS |

"Client" modules start with `"use client"`: import them from Server Components
as usual, but their hooks and the pure helpers in them (`runBulk`, `canConfirm`)
run in the browser only.

`Sidebar` and `BulkActionBar` take icon components (`icon: LucideIcon`), and a
Server Component cannot pass a component to a Client Component. Render them from
a Client Component, as you would any component that takes one.

### Bulk action bar placement

`BulkActionBar` floats over the bottom of the viewport. If the app renders an
element with id `bottom-stack` (a flex column that orders its children with CSS
`order`, like Ignitae's), the bar portals into it with `order: 5`, so it stacks
with the cookie banner and the install prompt. Without one, it floats in a fixed
container of its own.

## Colour contract

Every token is a Tailwind 4 theme variable (`--color-ak-<name>`) and so a
utility family (`bg-ak-<name>`, `text-ak-<name>`, `border-ak-<name>`, ...).

| Token | Used for |
|---|---|
| `ak-page` | Page background behind everything. The reference backdrop for the contrast rules. |
| `ak-surface` | Cards, tables, dialogs, the sidebar, inputs, bulk bar, stat tiles. |
| `ak-surface-muted` | Table header row, secondary button, hover on nav items and filter tabs. |
| `ak-surface-hover` | Secondary button on hover. |
| `ak-heading` | Titles, names, numbers, emphasis. |
| `ak-body` | Paragraphs, inactive nav links, dialog text. |
| `ak-label` | Secondary text: column headers, descriptions, ghost controls. |
| `ak-muted` | Stat icons and hints, placeholder text in the confirm dialog inputs. |
| `ak-faint` | The quietest text. No 0.1.0 component uses it: map it so pages can, and so adding one later needs no app change. |
| `ak-border` | Hairlines: table row dividers, dialog border, secondary button border. |
| `ak-border-hover` | The visible border: cards, inputs, stat tiles, the sidebar edge, settings lists. |
| `ak-accent` | Fills and rings: primary button, focus outline and focus ring, checkboxes, the nav badge. |
| `ak-accent-hover` | Primary button on hover. |
| `ak-accent-subtle` | Tinted background: active nav item, active filter tab, the `brand` status pill. |
| `ak-accent-text` | Accent-coloured text and icons: active nav item, active sort arrow, search spinner, the `brand` tone. |
| `ak-on-accent` | Text on an accent fill: primary button label, nav badge count. |

Contrast the values must keep, in light and in dark:

- `ak-heading`, `ak-body`, `ak-label`, `ak-muted`, `ak-faint`, `ak-accent-text`:
  4.5:1 on `ak-page`, `ak-surface` and `ak-surface-muted`.
- `ak-accent-text` also 4.5:1 on `ak-accent-subtle` laid over `ak-page` and
  `ak-surface`, where the kit puts it.
- `ak-on-accent`: 4.5:1 on `ak-accent` and `ak-accent-hover`.
- `ak-accent`: 3:1 on `ak-page` and `ak-surface` (focus ring, checkbox).

The Ignitae mapping above passes all of these (lowest: `ak-accent-text` on
`ak-accent-subtle` over `ak-page`, 4.54:1 light).

## Releasing

`dist/` is committed and installs run no build, so a release is:

1. Bump `version` in `package.json` and add a `CHANGELOG.md` entry.
2. `pnpm install && pnpm typecheck && pnpm test`, then `pnpm build`
   (it empties `dist/` first, so a deleted module does not linger).
3. Check that the client files in `dist/` still start with `"use client";`.
4. Commit with `dist/`, tag `vX.Y.Z`, push the commit and the tag.

While the major is 0, apps pin an exact tag (`#v0.1.0`): a minor release may
change the API or the contract. From 1.0 there will be a moving `vN` alias, as
in `@facilitra/next-cache-handler`.
