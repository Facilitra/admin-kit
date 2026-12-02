# @facilitra/admin-kit

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Docs and live examples: https://facilitra.github.io/admin-kit/

The admin UI shared by Facilitra's Next.js apps: page header, tables, list
controls that keep their state in the URL, confirm dialogs, bulk actions, status
pills, stat tiles, a sidebar, and the panels of a System page: health check, cache
health, cache purge and pod logs. One set of components, so an admin page looks and
behaves the same in every app.

Each app keeps its **own colours**. The kit never names a palette: it styles
itself with `ak-*` colour tokens (`bg-ak-surface`, `text-ak-heading`,
`outline-ak-accent`) that the app maps onto its own, once, in its globals. The
page title's weight and letter-spacing are the app's too.

Requires Next.js 16, React 19, Tailwind CSS 4 and `lucide-react` 1 in the host
app. Ships compiled ESM in `dist/` (committed: installs from a git tag run no
build).

## Install

```json
"@facilitra/admin-kit": "github:Facilitra/admin-kit#v0.4.0"
```

```bash
pnpm install
```

The repo is public, so installs need no git credentials.

Peer dependencies: `react` ^19, `react-dom` ^19, `next` ^16, `lucide-react` ^1.

## Setup

Three things, once per app.

### 1. Define the colour tokens

In `globals.css`, give each token of the [contract](#colour-contract) a value,
and the two title variables.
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
  --color-ak-border-input: var(--color-border-input);
  --color-ak-accent: var(--color-brand-500);
  --color-ak-accent-hover: var(--color-brand-600);
  /* The text colour at 8% over whatever is behind: pale in light, deep in dark,
     and no `.dark` override needed. */
  --color-ak-accent-text: var(--color-brand);
  --color-ak-accent-subtle: color-mix(in srgb, var(--color-brand) 8%, transparent);
  --color-ak-on-accent: #fff;
  --color-ak-danger: var(--color-danger);
  --color-ak-danger-text: var(--color-danger-text);
  /* Ignitae's titles are extra bold and slightly tight. */
  --font-weight-ak-title: 800;
  --tracking-ak-title: -0.02em;
}
```

Ignitae had no field-edge or danger colours of its own, so it adds them next to
the others, light in `@theme` and the dark values under `.dark`:

```css
@theme {
  --color-border-input: #7b8aa0;
  --color-danger: #c81e1e;
  --color-danger-text: #c81e1e;
}

.dark {
  --color-border-input: #6b7280;
  --color-danger-text: #f87171;
}
```

[`theme.css`](./theme.css) is the same list as a blank template, with what each
token is used for and the contrast the values must keep.

The status tones (`StatusBadge`, `Stats`) are not part of the contract: they use
Tailwind's default `green`, `amber`, `red`, `blue`, `purple` and `gray` with
`dark:` variants. They are statuses, not destructive actions: a `danger` pill is
the palette's red in every app, while the danger button, the danger section and
the error icon follow `ak-danger`. The app needs the default palette and
Tailwind 4's class-based dark variant:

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
| `@facilitra/admin-kit/system` | `SystemHealthPanel`, `CacheHealthPanel`, `PurgeCacheButton`, `type HealthReport`, `type HealthCheck`, `type CacheHealth` | client |
| `@facilitra/admin-kit/log-viewer` | `LogViewer`, `logLevelFilter`, `logRangeFilter`, `type LogFilter`, `type LogEntry`, `type LogResponse` | client |
| `@facilitra/admin-kit/page-header` | `PageHeader` | server or client |
| `@facilitra/admin-kit/section` | `Section`, `SettingsList`, `Setting` | server or client |
| `@facilitra/admin-kit/table` | `Table`, `TableHead`, `TableBody`, `Th`, `EmptyState` | server or client |
| `@facilitra/admin-kit/stats` | `Stats`, `type Stat` | server or client |
| `@facilitra/admin-kit/status-badge` | `StatusBadge`, `statusLabel` | server or client |
| `@facilitra/admin-kit/tone` | `Tone`, `toneFill`, `toneText` | server or client |
| `@facilitra/admin-kit/format` | `formatDate`, `formatDateTime`, `formatNumber`, `formatCurrency` | server or client |
| `@facilitra/admin-kit/list-url` | `listHref`, `nextSort`, `parseListParams`, `type SortOrder` | server or client |
| `@facilitra/admin-kit/busy` | `busyProps` | server or client |
| `@facilitra/admin-kit/focus` | `nextFocusTarget` | browser only |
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

### Busy buttons

A `disabled` button leaves the tab order, so a keyboard user who just pressed it
lands on `<body>`. Spread `busyProps(pending)` instead: the button stays
focusable, is announced as unavailable and ignores the click.

```tsx
import { busyProps } from "@facilitra/admin-kit/busy";

<button onClick={handleDelete} {...busyProps(isPending)}>Delete</button>
```

`BulkActionBar` does this itself. For the app's own buttons, add the look once
to globals.css (the kit ships no global CSS):

```css
button[aria-disabled="true"] {
  opacity: 0.5;
  cursor: not-allowed;
}
```

Keep `disabled` on submit buttons (Enter in a field submits a form unless its
submit button is really disabled) and on selects (`aria-disabled` does not stop
a change: ignore the change in the handler while busy).

### Focus after a row leaves

When an action removes the row that held the focused button, focus falls to
`<body>` too. `nextFocusTarget` finds where it should go instead: the next item,
else the previous one, else a fallback such as the list itself.

```tsx
import { nextFocusTarget } from "@facilitra/admin-kit/focus";

const next = nextFocusTarget(buttonRef.current, "[data-row]", listRef.current);
const result = await deleteRow(id);
if (result.success) next?.focus();
```

Give the items and the fallback `tabIndex={-1}` and an `aria-label`, so a screen
reader says where focus landed.

### System page

`/system` holds the three panels of an admin's System page and `/log-viewer` the
pod log viewer. Each draws its result and owns its button. The app keeps the
endpoint or the server action behind it, and the `Section` and card around it.

```tsx
// app/(admin)/admin/system/page.tsx, a Server Component
import { ErrorState } from "@facilitra/admin-kit/error-state";
import { LogViewer } from "@facilitra/admin-kit/log-viewer";
import { Section } from "@facilitra/admin-kit/section";
import { CacheHealthPanel, PurgeCacheButton, SystemHealthPanel } from "@facilitra/admin-kit/system";
import { getCacheHealth, purgeCache } from "@/actions/admin";

const cacheHealth = await getCacheHealth();

<Section title="Health status">
  <Card><SystemHealthPanel /></Card>
</Section>
<Section title="Cache health">
  {cacheHealth.success ? (
    <Card><CacheHealthPanel initial={cacheHealth.data} refresh={getCacheHealth} /></Card>
  ) : (
    <ErrorState />
  )}
</Section>
<Section title="Cache management">
  <Card><PurgeCacheButton purge={purgeCache} /></Card>
</Section>
<Section title="Pod logs">
  <Card><LogViewer /></Card>
</Section>
```

A Server Component can pass a server action to a Client Component, so the page
needs no client wrapper (unlike the icon props above).

| Component | Props | What the app provides |
|---|---|---|
| `SystemHealthPanel` | `endpoint`, default `/api/health` | `GET` answers a `HealthReport`: `status` (`ok` or `degraded`), `checks` (one `{ status, latencyMs?, error? }` per dependency) and `timestamp`. A degraded app may answer 503 with the same body: the panel still shows which check failed. |
| `CacheHealthPanel` | `initial`, `refresh` | A server action returning `{ success, data?: CacheHealth, error? }`. `CacheHealth` is the `use cache` store's health read: `connected`, `version`, `prefix`, `keyCount`, `latencyMs`, `error?`. |
| `PurgeCacheButton` | `purge` | A server action returning `{ success, data?: { purged: string[] }, error? }`. The button asks with `useConfirm` first, then shows what was purged. |
| `LogViewer` | `endpoint`, default `/api/admin/logs`; `filters` | `GET ?level=…&since=…&search=…&limit=200` answers a `LogResponse`: `{ success, data: { entries: [{ timestamp, pod, line }], query, total } }`. |

The log viewer fetches when it mounts and whenever a filter or the search
changes, then every 30 seconds while the tab is visible. An answer to a query
that is no longer on screen is dropped. When the endpoint fails, it shows one
plain sentence instead of the raw error.

`filters` defaults to `[logLevelFilter, logRangeFilter]`. Each filter is a row of
toggle buttons whose value goes to the endpoint as its `param`, so an endpoint
that takes more params gets more filters:

```tsx
import { LogViewer, logLevelFilter, logRangeFilter } from "@facilitra/admin-kit/log-viewer";

<LogViewer
  filters={[
    logLevelFilter,
    {
      param: "component",
      label: "Component",
      options: [
        { value: "app", label: "App" },
        { value: "worker", label: "Worker" },
        { value: "all", label: "All" },
      ],
    },
    { ...logRangeFilter, options: [...logRangeFilter.options, { value: "3d", label: "3d" }] },
  ]}
/>
```

A filter starts on its first option unless it sets `defaultValue`. Lines that
mention an error or a warning take the `danger` and `warning` status colours.

## Colour contract

Every token is a Tailwind 4 theme variable (`--color-ak-<name>`) and so a
utility family (`bg-ak-<name>`, `text-ak-<name>`, `border-ak-<name>`, ...).

| Token | Used for |
|---|---|
| `ak-page` | Page background behind everything. The reference backdrop for the contrast rules. |
| `ak-surface` | Cards, tables, dialogs, the sidebar, inputs, bulk bar, stat tiles. |
| `ak-surface-muted` | Table header row, secondary button, hover on nav items and filter tabs, the log list. |
| `ak-surface-hover` | Secondary button on hover. |
| `ak-heading` | Titles, names, numbers, emphasis. |
| `ak-body` | Paragraphs, inactive nav links, dialog text. |
| `ak-label` | Secondary text: column headers, descriptions, ghost controls. |
| `ak-muted` | Stat icons and hints, placeholder text in the confirm dialog inputs. |
| `ak-faint` | The quietest text. No component uses it: map it so pages can, and so adding one later needs no app change. |
| `ak-border` | Hairlines: table row dividers, dialog border, secondary button border. |
| `ak-border-hover` | The visible border: cards, stat tiles, the sidebar edge, settings lists. |
| `ak-border-input` | The edge of a form field: the confirm dialog's inputs, the search box, the log search. Darker than `ak-border-hover`: a field boundary needs 3:1. |
| `ak-accent` | Fills and rings: primary button, focus outline and focus ring, checkboxes, the nav badge. |
| `ak-accent-hover` | Primary button on hover. |
| `ak-accent-subtle` | Tinted background: active nav item, active filter tab, selected log filter, the `brand` status pill. |
| `ak-accent-text` | Accent-coloured text and icons: active nav item, active sort arrow, search spinner, the `brand` tone. |
| `ak-on-accent` | Text on an accent fill: primary button label, nav badge count. |
| `ak-danger` | Destructive fill: the danger button (confirm dialog, bulk bar), always with white text. Borders and tints are this colour with opacity (`border-ak-danger/30`), and the hover is `bg-ak-danger/90`: there is no token for them. |
| `ak-danger-text` | Destructive text and icons: the danger section's title, the error icon, the danger button's focus ring. |

Two more theme variables set the page title (`PageHeader`). They are not colours,
so they are not `ak-*` colour utilities: `font-ak-title` and `tracking-ak-title`.

| Variable | Used for | Ignitae |
|---|---|---|
| `--font-weight-ak-title` | Weight of the `PageHeader` title: `700` or `800`. | `800` |
| `--tracking-ak-title` | Letter-spacing of the `PageHeader` title: `normal` or `-0.02em`. | `-0.02em` |

Contrast the values must keep, in light and in dark:

- `ak-heading`, `ak-body`, `ak-label`, `ak-muted`, `ak-faint`, `ak-accent-text`:
  4.5:1 on `ak-page`, `ak-surface` and `ak-surface-muted`.
- `ak-accent-text` also 4.5:1 on `ak-accent-subtle` laid over `ak-page` and
  `ak-surface`, where the kit puts it.
- `ak-on-accent`: 4.5:1 on `ak-accent` and `ak-accent-hover`.
- `ak-accent`: 3:1 on `ak-page` and `ak-surface` (focus ring, checkbox).
- `ak-border-input`: 3:1 on `ak-surface` and `ak-page` (WCAG 1.4.11, the edge of
  a form field).
- `ak-danger`: white 4.5:1 on `ak-danger`, and on `ak-danger` at 90% laid over
  `ak-surface` and `ak-page` (the button's hover state).
- `ak-danger-text`: 4.5:1 on `ak-page` and `ak-surface`.

The Ignitae mapping above passes all of these. Lowest against 4.5:1: `ak-accent-text`
on `ak-accent-subtle` over `ak-page`, 4.54:1 light. Lowest against 3:1:
`ak-border-input` on `ak-page`, 3.39:1 light. The danger button's white label is
5.74:1, and 5.05:1 on hover over the light surface.

## Upgrading from 0.1

0.2.0 puts three more things under the app's control, and the kit now uses them:
the edge of a form field, the danger colours and the page title's weight. They are
required. An `ak-*` utility the app does not define generates no CSS, so an app
that bumps the tag and adds nothing renders the confirm dialog's and the search
box's inputs with no border, the danger button with no fill (white on white), and
the page title at the browser's default weight. Each app:

1. Pin `#v0.2.0`.
2. Add these five lines to the `@theme inline` block that maps the contract, with
   the app's own values:

   ```css
   --color-ak-border-input: <field edge: 3:1 on ak-surface and ak-page>;
   --color-ak-danger: <destructive fill: white text 4.5:1, also at 90% over surface and page>;
   --color-ak-danger-text: <destructive text and icons: 4.5:1 on ak-surface and ak-page>;
   --font-weight-ak-title: <700 or 800>;
   --tracking-ak-title: <normal or -0.02em>;
   ```

   For **Ignitae**, the five lines and the three variables behind them are in the
   [Setup](#1-define-the-colour-tokens) example: `--color-border-input`,
   `--color-danger` and `--color-danger-text` in `@theme`, with
   `--color-border-input` and `--color-danger-text` redefined under `.dark`; title
   `800` and `-0.02em`.
3. If a test counts or checks the tokens (the old count is 16, the new one is 19),
   update it and add the three new contrast rules from the list above. A test that
   reads `theme.css` for the token list fails until the new tokens are mapped,
   which is the point. Also assert that `--font-weight-ak-title` and
   `--tracking-ak-title` are defined: they are not colours, so a colour-token check
   does not see them.

Nothing else changes: no export, prop or class name is added or removed. What does
change on screen: the danger button's hover is 90% of its fill (it was the next
darker red), and it has no separate pressed shade; the danger section's border and
dividers are `ak-danger` at 30% and 20%; field borders are darker.

## Upgrading from 0.2

0.3.0 adds two modules and changes one behaviour. No token is added.

1. Pin `#v0.3.0`.
2. `BulkActionBar` actions are `aria-disabled` while `pending`, not `disabled`.
   Nothing to change, unless a test or a style of yours looks for `disabled` on
   them.
3. Optional: replace `disabled={pending}` on the app's own action buttons with
   `{...busyProps(pending)}` and add the CSS rule from
   [Busy buttons](#busy-buttons).

## Upgrading from 0.3.0

0.3.1 fixes three things and changes no API. Pin `#v0.3.1`; nothing else to do.
Filter tabs and search keep the scroll position, the search box follows the URL
when a link or the Back button changes it, and tables reach their card's edges
at every width.

## Upgrading from 0.3.1

0.4.0 adds two modules, `/system` and `/log-viewer`, and changes nothing that
exists. No token is added. Pin `#v0.4.0`; nothing else to do.

To adopt them, replace the app's own System page panels as in
[System page](#system-page). Two behaviours may differ from the app's copy: the
purge button always asks first, and its message lists only what the action
returns in `purged`.

## Releasing

`dist/` is committed and installs run no build, so a release is:

1. Bump `version` in `package.json` and add a `CHANGELOG.md` entry.
2. `pnpm install && pnpm typecheck && pnpm test`, then `pnpm build`
   (it empties `dist/` first, so a deleted module does not linger).
3. Check that the client files in `dist/` still start with `"use client";`.
4. Commit with `dist/`, tag `vX.Y.Z`, push the commit and the tag.

While the major is 0, apps pin an exact tag (`#v0.2.0`): a minor release may
change the API or the contract. From 1.0 there will be a moving `vN` alias, as
in `@facilitra/next-cache-handler`.
