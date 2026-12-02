import Link from "next/link";
import pkg from "../../package.json";
import { DotRow, DotSquare } from "./dots";

const FACTS = [
  { n: "19", label: "colour tokens", detail: "Each app maps them onto its own palette, once." },
  {
    // Every subpath export except the theme template and package.json.
    n: String(Object.keys(pkg.exports).filter((k) => !/\.(css|json)$/.test(k)).length),
    label: "modules",
    detail: "One subpath each, so server pages never pull client code.",
  },
  { n: "0", label: "global CSS", detail: "Tailwind utilities only: nothing global to fight or override." },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-16">
      {/* facilitra-landing's hero backdrop: a warm glow and a fading dot grid. */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1200px 600px at 70% -10%, color-mix(in oklab, var(--accent) 8%, transparent), transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, color-mix(in oklab, var(--ink) 6%, transparent) 1px, transparent 0)",
            backgroundSize: "26px 26px",
            maskImage: "linear-gradient(to bottom, black, transparent 75%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 75%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-300 px-4 sm:px-8">
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-(--ink-3)">
          <DotRow count={3} size={4} gap={3} color="var(--accent)" />
          <span>Facilitra · open source · v{pkg.version}</span>
        </div>

        <h1 className="mt-8 font-display text-[clamp(56px,12vw,148px)] leading-[0.92] font-semibold tracking-[-0.045em] text-(--ink) md:mt-12">
          admin<span className="text-(--accent-dark)">-kit</span>
        </h1>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:gap-10">
          <p
            className="font-display text-[clamp(24px,2.8vw,36px)] leading-[1.12] tracking-tight text-(--ink) md:col-span-7"
            style={{ textWrap: "balance" }}
          >
            One admin UI for every app. Each app keeps its own colours.
          </p>
          <div className="flex flex-col gap-6 md:col-span-5">
            <p className="text-[16px] leading-[1.6] text-(--ink-2)" style={{ textWrap: "pretty" }}>
              Page header, tables, list controls that keep their state in the URL, confirm dialogs,
              bulk actions, status pills, stat tiles, a sidebar and the System page&apos;s health,
              cache and log panels, for Next.js 16, React 19 and Tailwind 4. Every example below is
              the real component, running.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/#examples"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-(--ink) px-5 text-[14px] font-medium text-white transition-colors hover:bg-(--ink-2)"
              >
                See it live
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                  <path
                    d="M3 6h6m-2.5-2.5L9 6l-2.5 2.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="/docs/"
                className="inline-flex h-11 items-center rounded-full border border-(--line-strong) px-5 text-[14px] font-medium text-(--ink) transition-colors hover:border-(--ink)"
              >
                Read the docs
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 overflow-x-auto rounded-xl border border-(--line) bg-(--surface-2) px-4 py-3 font-mono text-[13px] text-(--ink-2)">
          <span className="text-(--ink-3) select-none">package.json </span>
          <span className="whitespace-nowrap">
            &quot;@facilitra/admin-kit&quot;: &quot;github:Facilitra/admin-kit#v{pkg.version}&quot;
          </span>
        </div>

        <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-(--line) bg-(--line) md:grid-cols-3">
          {FACTS.map((f) => (
            <div key={f.label} className="bg-(--surface) p-6">
              <dt className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-(--ink-3)">
                <DotSquare size={5} color="var(--accent)" />
                {f.label}
              </dt>
              <dd className="mt-3 font-display text-[44px] leading-none tracking-[-0.03em] text-(--ink)">
                {f.n}
              </dd>
              <dd className="mt-2 text-[14px] leading-[1.5] text-(--ink-2)">{f.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
