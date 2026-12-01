import Link from "next/link";
import { LogoIcon } from "./logo-icon";

export const GITHUB_URL = "https://github.com/Facilitra/admin-kit";

const pill =
  "inline-flex h-8 items-center rounded-full border border-(--line) px-3 text-[13px] font-medium text-(--ink) transition-colors hover:border-(--ink)";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-(--line) bg-(--surface)/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-300 items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-md">
          <LogoIcon className="h-6 w-auto text-(--accent)" />
          <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">admin-kit</span>
        </Link>
        <nav aria-label="Site" className="flex items-center gap-1.5">
          <Link href="/#examples" className={`${pill} max-sm:hidden`}>
            Examples
          </Link>
          <Link href="/docs/" className={pill}>
            Docs
          </Link>
          <a href={GITHUB_URL} className={pill}>
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
