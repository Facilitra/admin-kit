/// <reference types="node" />
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// An `ak-*` utility the app never mapped generates no CSS, so a class the kit
// starts using without a line in theme.css fails in the app's browser, not in
// its build. These checks fail here first.

// vitest runs from the package root.
const root = process.cwd();
const theme = readFileSync(join(root, "theme.css"), "utf8");

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : sources(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

const files = sources(join(root, "src")).map((path) => ({
  name: path.slice(root.length + 1).replaceAll("\\", "/"),
  text: readFileSync(path, "utf8"),
}));

const colours = [...theme.matchAll(/--color-ak-([a-z-]+):\s*<colour>/g)].map((m) => m[1]!);
const others = ["title"]; // font-ak-title and tracking-ak-title

describe("colour contract", () => {
  it("lists each colour token once, and the two title variables", () => {
    expect(colours).toHaveLength(19);
    expect(new Set(colours).size).toBe(colours.length);
    expect(theme).toContain("--font-weight-ak-title:");
    expect(theme).toContain("--tracking-ak-title:");
  });

  it("covers every ak-* utility the kit uses", () => {
    const used = new Set(
      files.flatMap(({ text }) => [...text.matchAll(/-ak-([a-z]+(?:-[a-z]+)*)/g)].map((m) => m[1]!)),
    );
    const unknown = [...used].filter((name) => ![...colours, ...others].includes(name));
    expect(unknown).toEqual([]);
  });

  it("leaves palette reds to the status tones", () => {
    const strays = files
      .filter(({ name }) => name !== "src/tone.ts")
      .filter(({ text }) => /\b(?:red|rose)-\d{2,3}\b/.test(text))
      .map(({ name }) => name);
    expect(strays).toEqual([]);
  });

  it("draws every form field with ak-border-input", () => {
    const fields = files.flatMap(({ name, text }) =>
      text
        .split("\n")
        .filter((line) => line.includes("focus:border-ak-accent"))
        .map((line) => ({ name, line })),
    );
    expect(fields.length).toBeGreaterThan(0);
    for (const { name, line } of fields) {
      expect(line, name).toContain("border-ak-border-input");
    }
  });
});
