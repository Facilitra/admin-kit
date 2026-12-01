import { ICON_PATHS } from "./logo-paths";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 342 433"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      {ICON_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
