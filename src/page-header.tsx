import { BackLink } from "./back-link.js";

/**
 * The top of every admin page: where you are, what it is, and what you can do
 * here. One heading style, so pages stop inventing their own.
 */
export function PageHeader({
  title,
  description,
  back,
  actions,
}: {
  title: React.ReactNode;
  /** One line under the title: a count, or what the page is for. */
  description?: React.ReactNode;
  /** The list this page belongs to. The link restores that list's filters. */
  back?: { href: string; label: string };
  /** Search, or the page's primary action. */
  actions?: React.ReactNode;
}) {
  return (
    <header className="mb-6">
      {back && <BackLink href={back.href}>{back.label}</BackLink>}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-ak-heading text-balance">
            {title}
          </h1>
          {description && <p className="mt-1 text-sm text-ak-label">{description}</p>}
        </div>
        {actions && (
          <div className="flex flex-1 flex-wrap items-center gap-2 sm:justify-end">{actions}</div>
        )}
      </div>
    </header>
  );
}
