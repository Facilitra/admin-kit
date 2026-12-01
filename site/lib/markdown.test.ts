import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { resolveHref, slugify } from "./markdown";

// vitest runs from the repo root (jsdom gives import.meta.url no file: scheme).
const readmePath = join(process.cwd(), "README.md");
const readme = readFileSync(readmePath, "utf8");

describe("slugify", () => {
  it("gives the ids GitHub gives README headings", () => {
    expect(slugify("1. Define the colour tokens")).toBe("1-define-the-colour-tokens");
    expect(slugify("Upgrading from 0.1")).toBe("upgrading-from-01");
    expect(slugify("2. Let Tailwind see the kit's classes")).toBe("2-let-tailwind-see-the-kits-classes");
  });

  it("resolves every in-page link the README makes", () => {
    const headings = readme
      .split("\n")
      .filter((line) => /^#{1,6} /.test(line))
      .map((line) => slugify(line.replace(/^#+ /, "")));
    const anchors = [...readme.matchAll(/\]\(#([^)]+)\)/g)].map((m) => m[1]);
    expect(anchors.length).toBeGreaterThan(0);
    for (const anchor of anchors) expect(headings, `#${anchor}`).toContain(anchor);
  });
});

describe("resolveHref", () => {
  it("sends repo-relative links to the file on GitHub", () => {
    expect(resolveHref("./LICENSE")).toBe("https://github.com/Facilitra/admin-kit/blob/main/LICENSE");
    expect(resolveHref("theme.css")).toBe("https://github.com/Facilitra/admin-kit/blob/main/theme.css");
  });

  it("leaves anchors and absolute URLs alone", () => {
    expect(resolveHref("#busy-buttons")).toBe("#busy-buttons");
    expect(resolveHref("https://keepachangelog.com/")).toBe("https://keepachangelog.com/");
  });
});
