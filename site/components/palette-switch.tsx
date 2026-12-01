"use client";

import { useState } from "react";
import { paletteVars, palettes, type PaletteId } from "../lib/palettes";

// Outlives the component: the variables stay on <html> when the visitor goes
// to Docs and back, so the remounted switch must still show that choice.
let chosen: PaletteId = "facilitra";

/**
 * Swaps the `--ak-*` variables on <html>, so every demo (and the dialog, bulk
 * bar and toasts portaled outside them) re-skins at once. Not stored: a reload
 * starts on Facilitra again.
 */
export function PaletteSwitch() {
  const [current, setCurrent] = useState<PaletteId>(() => chosen);

  function choose(id: PaletteId) {
    const root = document.documentElement;
    for (const [name, value] of Object.entries(paletteVars(palettes[id]))) {
      root.style.setProperty(name, value);
    }
    chosen = id;
    setCurrent(id);
  }

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Palette">
      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-(--ink-3) max-sm:sr-only">
        Palette
      </span>
      {(Object.keys(palettes) as PaletteId[]).map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={current === id}
          onClick={() => choose(id)}
          className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border border-(--line) px-3 text-[13px] font-medium text-(--ink) transition-colors hover:border-(--ink) aria-pressed:border-(--ink) aria-pressed:bg-(--ink) aria-pressed:text-(--surface)"
        >
          <span
            aria-hidden
            className="size-2.5 rounded-full"
            style={{ background: palettes[id].colors.accent }}
          />
          {palettes[id].label}
        </button>
      ))}
    </div>
  );
}
