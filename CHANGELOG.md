# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Tags: `vX.Y.Z` are immutable releases. While the major is 0, a minor release may
change the API or the colour contract, so apps pin an exact tag.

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

[0.1.0]: https://github.com/Facilitra/admin-kit/releases/tag/v0.1.0
