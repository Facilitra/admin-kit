import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Table, TableHead, Th } from "../table.js";

describe("Table", () => {
  it("contains sr-only header text in the scroller so it cannot widen the page", () => {
    const html = renderToStaticMarkup(
      <Table caption="Payments">
        <TableHead>
          <Th srOnly>Actions</Th>
        </TableHead>
      </Table>,
    );
    const doc = new DOMParser().parseFromString(html, "text/html");
    const scroller = doc.querySelector("table")!.parentElement!;

    // `sr-only` is absolutely positioned: without a positioned scroller it escapes the overflow.
    expect(scroller.className).toContain("overflow-x-auto");
    expect(scroller.className.split(" ")).toContain("relative");
    expect(scroller.contains(doc.querySelector("th .sr-only"))).toBe(true);
  });
});
