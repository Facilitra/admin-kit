import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { Eyebrow } from "../../components/dots";
import { GITHUB_URL } from "../../components/site-header";
import { resolveHref, slugify, textOf } from "../../lib/markdown";

export const metadata: Metadata = { title: "Docs · admin-kit" };

const components: Components = {
  h1: ({ children }) => (
    <h1 className="font-display text-[clamp(34px,5vw,52px)] leading-[1.04] font-semibold tracking-[-0.03em] text-(--ink)">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2
      id={slugify(textOf(children))}
      className="mt-16 mb-4 scroll-mt-20 border-t border-(--line) pt-10 font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.02em] text-(--ink)"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3
      id={slugify(textOf(children))}
      className="mt-10 mb-3 scroll-mt-20 font-display text-[21px] font-semibold tracking-[-0.01em] text-(--ink)"
    >
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="my-4 text-[16px] leading-[1.7] text-(--ink-2)">{children}</p>,
  a: ({ href = "", children }) => {
    const to = resolveHref(href);
    const external = !to.startsWith("#");
    return (
      <a
        href={to}
        {...(external && { target: "_blank", rel: "noreferrer" })}
        className="text-(--ink) underline decoration-(--accent) decoration-2 underline-offset-3 hover:decoration-(--ink)"
      >
        {children}
      </a>
    );
  },
  ul: ({ children }) => (
    <ul className="my-4 list-disc space-y-1.5 pl-6 text-[16px] leading-[1.7] text-(--ink-2) marker:text-(--accent-dark)">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 list-decimal space-y-1.5 pl-6 text-[16px] leading-[1.7] text-(--ink-2) marker:text-(--ink-3)">
      {children}
    </ol>
  ),
  code: ({ children }) => (
    <code className="rounded-md border border-(--line) bg-(--surface-2) px-1.5 py-0.5 font-mono text-[0.86em] text-(--ink)">
      {children}
    </code>
  ),
  // Code blocks: dark, and the inline-code look above reset for the <code> inside.
  pre: ({ children }) => (
    <pre className="my-5 overflow-x-auto rounded-xl bg-(--ink) p-4 font-mono text-[13px] leading-[1.65] text-(--surface) [&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[13px] [&>code]:text-inherit">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-(--line)">
      <table className="w-full text-left text-[14px]">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th scope="col" className="border-b border-(--line) bg-(--surface-2) px-4 py-2.5 font-medium whitespace-nowrap text-(--ink)">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-t border-(--line) px-4 py-2.5 align-top leading-[1.6] text-(--ink-2) [&>code:only-child]:whitespace-nowrap">{children}</td>
  ),
  img: ({ src, alt }) => (
    <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} className="inline h-5 align-middle" />
  ),
};

/** The README, rendered at build time: one source for the docs on GitHub and here. */
export default function DocsPage() {
  // `next build site` runs from the repo root, where the README lives.
  const readme = readFileSync(join(process.cwd(), "README.md"), "utf8");

  return (
    <main className="mx-auto max-w-[760px] px-4 pt-12 pb-8 sm:px-8 md:pt-16">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--line) bg-(--surface-2) px-4 py-3">
        <Eyebrow>Documentation</Eyebrow>
        <p className="text-[13px] text-(--ink-2)">
          The README, rendered.{" "}
          <a
            href={`${GITHUB_URL}/blob/main/README.md`}
            className="text-(--ink) underline decoration-(--accent) decoration-2 underline-offset-3"
          >
            Edit on GitHub
          </a>
        </p>
      </div>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {readme}
      </ReactMarkdown>
    </main>
  );
}
