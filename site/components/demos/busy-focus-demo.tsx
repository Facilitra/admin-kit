"use client";

import { useRef, useState } from "react";
import { busyProps } from "@facilitra/admin-kit/busy";
import { nextFocusTarget } from "@facilitra/admin-kit/focus";
import { button } from "../demo-frame";

const INITIAL = ["Invoice #2041", "Invoice #2042", "Invoice #2043", "Invoice #2044"];

export function BusyFocusDemo() {
  const [items, setItems] = useState(INITIAL);
  const [removing, setRemoving] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  async function remove(item: string, from: HTMLButtonElement) {
    // Worked out before the row goes, while the button is still in it.
    const next = nextFocusTarget(from, "[data-row]", listRef.current);
    setRemoving(item);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setItems((list) => list.filter((x) => x !== item));
    setRemoving(null);
    next?.focus();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-ak-body">
        Tab to a Remove button and press Enter. The button keeps focus while it works, then focus
        moves to the next row instead of falling to the top of the page.
      </p>
      <ul
        ref={listRef}
        tabIndex={-1}
        aria-label="Demo items"
        className="divide-y divide-ak-border rounded-xl border border-ak-border-hover bg-ak-surface focus-visible:outline-2 focus-visible:outline-ak-accent"
      >
        {items.map((item) => (
          <li
            key={item}
            data-row
            tabIndex={-1}
            aria-label={item}
            className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-ak-heading focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ak-accent"
          >
            {item}
            <button
              type="button"
              onClick={(e) => remove(item, e.currentTarget)}
              {...busyProps(removing === item)}
              className={button.secondary}
            >
              {removing === item ? "Removing…" : "Remove"}
            </button>
          </li>
        ))}
        {items.length === 0 && <li className="px-4 py-3 text-sm text-ak-label">All removed.</li>}
      </ul>
      <button
        type="button"
        className={`${button.secondary} self-start`}
        onClick={() => setItems(INITIAL)}
      >
        Reset
      </button>
    </div>
  );
}
