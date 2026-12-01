// The dotted-square motif and eyebrow from facilitra-landing (Dots.tsx, SectionHead.tsx).

export function DotSquare({ size = 6, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block align-middle"
      style={{ width: size, height: size, background: color, borderRadius: 1 }}
    />
  );
}

export function DotRow({
  count = 3,
  gap = 6,
  size = 5,
  color = "currentColor",
}: {
  count?: number;
  gap?: number;
  size?: number;
  color?: string;
}) {
  return (
    <span aria-hidden="true" className="inline-flex items-center" style={{ gap }}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="block"
          style={{ width: size, height: size, background: color, borderRadius: 1 }}
        />
      ))}
    </span>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-(--ink-3)">
      <DotSquare size={5} color="var(--accent)" />
      <span>{children}</span>
    </div>
  );
}
