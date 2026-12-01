import Link from "next/link";
import { DotRow } from "./dots";
import { GITHUB_URL } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-(--line)">
      <div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-4 px-4 py-8 text-[13px] text-(--ink-3) sm:px-8">
        <div className="flex items-center gap-3">
          <DotRow count={3} size={4} gap={3} color="var(--accent)" />
          <span>MIT · Facilitra</span>
        </div>
        <nav aria-label="Footer" className="flex gap-5">
          <Link href="/#examples" className="hover:text-(--ink)">
            Examples
          </Link>
          <Link href="/docs/" className="hover:text-(--ink)">
            Docs
          </Link>
          <a href={GITHUB_URL} className="hover:text-(--ink)">
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
