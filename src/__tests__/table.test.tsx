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

  it("lets the table reach the card's edges at every breakpoint", () => {
    const html = renderToStaticMarkup(
      <Table caption="Payments">
        <TableHead>
          <Th>Amount</Th>
        </TableHead>
      </Table>,
    );
    const doc = new DOMParser().parseFromString(html, "text/html");
    const card = doc.querySelector("table")!.parentElement!.parentElement!;

    // Card pads `p-4 md:p-5`; overriding only `p-4` left 20px around the table from md up.
    const classes = card.className.split(" ");
    expect(classes).toContain("p-0");
    expect(classes.filter((c) => /^(\w+:)?p-\d/.test(c) && !c.endsWith("p-0"))).toEqual([]);
  });
});
