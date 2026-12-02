# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Tags: `vX.Y.Z` are immutable releases. While the major is 0, a minor release may
change the API or the colour contract, so apps pin an exact tag.

## [0.4.0] - 2026-12-02

Both apps had the same System page panels, copied from one to the other. Only
their colour classes differed, and the kit's tokens already cover that, so the
panels now live here.

No token is added and nothing is required on upgrade.

### Added
- `@facilitra/admin-kit/system`: `SystemHealthPanel` runs the app's health
  check on demand. A degraded app's 503 still shows which dependency failed.
  `CacheHealthPanel` shows whether the pods share the Redis cache and how much
  is in it for this release; a failed refresh keeps the last reading and says
  so. `PurgeCacheButton` asks first, then purges and lists what went.
- `@facilitra/admin-kit/log-viewer`: `LogViewer`, pod logs from the app's Loki
  endpoint, newest first, with level and time range filters that an app can
  extend with its endpoint's own params. It refreshes every 30 seconds while
  the tab is visible and drops answers to a query that is no longer on screen.

## [0.3.1] - 2026-12-01

Found while building the docs site, where the list sits below other content.
Nothing is required on upgrade.

### Fixed
- `FilterTabs` and `SearchBox` keep the scroll position, as `SortTh` already
  did. Next scrolled to the top of the page on every filter or search when the
  page's top was off-screen. `Pagination` still scrolls, so a new page starts
  at its first row.
- `SearchBox` follows the URL's `q` when it changes from outside the box (a
  "clear filters" link, the Back button). It read `q` only when it mounted, so
  it kept showing a search that no longer applied.
- `Table` drops both of `Card`'s paddings. It overrode only `p-4`, so from `md`
  up the table sat 20px inside its card instead of reaching the edges.

## [0.3.0] - 2026-12-01

Both apps fixed the same keyboard problem on their own: a button that is
disabled while its action runs drops focus to `<body>`, and so does a row that
leaves the list. The fix now lives here.

No token is added and nothing is required on upgrade.

### Added
- `@facilitra/admin-kit/busy`: `busyProps(pending)`. Spread it on a button
  instead of `disabled={pending}`: the button stays focusable, is announced as
  unavailable (`aria-disabled`) and swallows the click.
- `@facilitra/admin-kit/focus`: `nextFocusTarget(from, itemSelector, fallback)`.
  The next list item, else the previous one, else the fallback, to focus after
  the item holding `from` is removed.

### Changed
- `BulkActionBar` actions use `busyProps` while `pending`. They were `disabled`,
  which dropped focus out of the bar in the middle of a bulk run.

## [0.2.0] - 2026-11-28

Adopting 0.1.0 in a second app showed three places where the kit still imposed
its own look or missed an accessibility floor. Each is now part of the contract,
so each app decides.

**Required on upgrade: three new colour tokens and two new theme variables.** The
kit now uses them, and an unmapped `ak-*` utility generates no CSS: an app that
bumps the tag and adds nothing gets field borders with no colour, a danger button
with no fill (white text on white) and a page title at the browser's default
weight. See "Upgrading from 0.1" in the README for the exact lines.

### Added
- `ak-border-input`: the edge of a form field, at least 3:1 on `ak-surface` and
  `ak-page` (WCAG 1.4.11). Used by the confirm dialog's inputs and the search
  box. Before, they used `ak-border-hover`, about 1.6:1 in a light theme.
- `ak-danger`: the destructive fill, with white text at least 4.5:1 on it and on
  it at 90% over `ak-surface` and `ak-page` (the hover). Borders and tints use it
  with opacity (`border-ak-danger/30`) instead of more tokens.
- `ak-danger-text`: destructive text and icons, at least 4.5:1 on `ak-page` and
  `ak-surface`.
- `--font-weight-ak-title` and `--tracking-ak-title`: the app's page title style,
  read through the `font-ak-title` and `tracking-ak-title` utilities (Tailwind 4
  generates them from the `--font-weight-*` and `--tracking-*` namespaces).
- `contract.test.ts`: fails when the kit uses an `ak-*` utility `theme.css` does
  not list, when a palette red appears outside `tone.ts`, or when a form field
  does not use `ak-border-input`.

### Changed
- The colour contract is 19 tokens (was 16), plus the two title variables.
- The danger button (confirm dialog, `BulkActionBar`) is `bg-ak-danger` with
  `text-white`, `hover:bg-ak-danger/90` and a focus ring in `ak-danger-text`.
  Before: `bg-red-600`, `hover:bg-red-700`, `active:bg-red-800`, `ring-red-600`.
  The hover now lightens a little instead of darkening, and there is no separate
  pressed shade.
- `Section` and `SettingsList` with `tone="danger"`: the title is
  `ak-danger-text`, the border `ak-danger` at 30% and the dividers at 20%
  (were Tailwind `red-*` with `dark:` variants). The `ErrorState` icon is
  `ak-danger-text`.
- `PageHeader`'s title follows the app: `font-ak-title tracking-ak-title` (was
  `font-extrabold tracking-[-0.02em]`, Ignitae's style). No other kit heading
  copied that style, so none changed.
- README: the repo is public, so installs need no credentials.

### Unchanged
- Status tones (`StatusBadge`, `Stats`, `toneFill`, `toneText`) keep Tailwind's
  palette: they are statuses, not destructive actions, so a `danger` pill is the
  same red in every app.
- Every export, prop and class that was not listed above.

## [0.1.0] - 2026-11-28

First release, lifted from the admin kit inside the Ignitae app.

### Added
- Components and helpers: `PageHeader`, `Section` / `SettingsList` / `Setting`,
  `Table` / `TableHead` / `TableBody` / `Th` / `EmptyState`, `Stats`,
  `StatusBadge` and the tone maps, `ErrorState`, `Sidebar`, `BackLink` /
  `ListUrlMemory`, list controls (`SortTh`, `SearchBox`, `FilterTabs`,
  `Pagination`, row checkboxes), `BulkActionBar`, `ConfirmProvider` /
  `useConfirm`, `useAdminAction` / `useBulkAction`, and the `format` and
  `list-url` helpers.
- `AdminKitProvider`: takes the app's `toast` (`success` and `error`) and mounts
  `ConfirmProvider`. The kit's hooks read the toast from it instead of importing
  an app module.
- Colour contract of 16 `ak-*` tokens (`theme.css` documents it), so each app
  keeps its own colours. Status tones keep Tailwind's default palette with
  `dark:` variants.
- One subpath export per module, so server-safe modules (`format`, `list-url`,
  `tone`, `table`, ...) never pull in client code.
- Self-contained: a small `Button`, `Card`, `Dialog` and bottom-stack slot ship
  inside the package, themed only through the tokens.

### Changed
- `BulkActionBar` portals into the host's `#bottom-stack` element when there is
  one (at order 5, as before) and floats in a fixed container of its own when
  there is not.
- The `brand` tone uses `bg-ak-accent-subtle text-ak-accent-text` instead of
  `bg-brand-500/15`: at 15% the accent text fell to 4.2:1 in Ignitae's light
  theme.
- The nav badge fills with `ak-accent` (was brand-600).
- The internal `Button` has no gradient or brand shadow and a single size.

[0.4.0]: https://github.com/Facilitra/admin-kit/releases/tag/v0.4.0
[0.3.1]: https://github.com/Facilitra/admin-kit/releases/tag/v0.3.1
[0.3.0]: https://github.com/Facilitra/admin-kit/releases/tag/v0.3.0
[0.2.0]: https://github.com/Facilitra/admin-kit/releases/tag/v0.2.0
[0.1.0]: https://github.com/Facilitra/admin-kit/releases/tag/v0.1.0
