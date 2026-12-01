import { Eyebrow } from "./dots";

const buttonBase =
  "inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ak-accent aria-disabled:cursor-not-allowed";

/** The kit's button look (its Button is internal), for the demos' own buttons. */
export const button = {
  primary: `${buttonBase} bg-ak-accent text-ak-on-accent hover:bg-ak-accent-hover`,
  secondary: `${buttonBase} border border-ak-border bg-ak-surface-muted text-ak-label hover:border-ak-border-hover hover:bg-ak-surface-hover`,
  danger: `${buttonBase} bg-ak-danger text-white hover:bg-ak-danger/90`,
};

/** One demo: the landing's section head on the left, the live component on the right. */
export function DemoFrame({
  id,
  eyebrow,
  title,
  description,
  importLine,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: React.ReactNode;
  importLine: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-32 border-t border-(--line) py-14 md:py-20"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id={`${id}-title`}
            className="font-display text-[clamp(26px,3vw,36px)] leading-[1.08] tracking-[-0.025em] text-(--ink)"
            style={{ textWrap: "balance" }}
          >
            {title}
          </h2>
          <div className="text-[15px] leading-[1.6] text-(--ink-2)" style={{ textWrap: "pretty" }}>
            {description}
          </div>
          <code className="self-start rounded-lg border border-(--line) bg-(--surface-2) px-3 py-2 font-mono text-[12px] break-all text-(--ink-2)">
            {importLine}
          </code>
        </div>
        <div className="min-w-0 rounded-2xl border border-ak-border-hover bg-ak-page p-4 sm:p-6 lg:col-span-8">
          {children}
        </div>
      </div>
    </section>
  );
}
