import { describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUp } from "lucide-react";
import { busyProps } from "../busy.js";
import { nextFocusTarget } from "../focus.js";
import { BulkActionBar } from "../bulk-action-bar.js";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe("busyProps", () => {
  it("adds nothing while idle", () => {
    expect(busyProps(false)).toEqual({});
  });

  it("marks the button unavailable and swallows the click while busy", () => {
    const props = busyProps(true);
    expect(props).toMatchObject({ "aria-disabled": true });

    const event = { preventDefault: vi.fn(), stopPropagation: vi.fn() };
    props.onClickCapture?.(event as never);
    expect(event.preventDefault).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
  });
});

describe("BulkActionBar", () => {
  it("keeps its actions focusable while a bulk run is in flight", () => {
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    act(() => {
      root.render(
        <BulkActionBar
          selectedCount={2}
          itemName="report"
          pending
          onClear={() => {}}
          actions={[{ key: "up", label: "Promote", icon: ArrowUp, onClick: () => {} }]}
        />,
      );
    });
    // The bar portals out of its host, so look in the whole document.
    const action = [...document.querySelectorAll("button")].find(
      (b) => b.textContent === "Promote",
    )!;

    expect(action.getAttribute("aria-disabled")).toBe("true");
    // `disabled` would drop keyboard focus to <body> mid-run.
    expect(action.hasAttribute("disabled")).toBe(false);
    act(() => root.unmount());
  });
});

describe("nextFocusTarget", () => {
  function list() {
    document.body.innerHTML = `
      <ul id="queue" tabindex="-1">
        <li data-row id="a"><button id="a-btn">x</button></li>
        <li data-row id="b"><button id="b-btn">x</button></li>
        <li data-row id="c"><button id="c-btn">x</button></li>
      </ul>`;
    return document.getElementById("queue")!;
  }

  it("picks the item after the one that is leaving", () => {
    const queue = list();
    expect(nextFocusTarget(document.getElementById("a-btn"), "[data-row]", queue)?.id).toBe("b");
  });

  it("falls back to the item before it at the end of the list", () => {
    const queue = list();
    expect(nextFocusTarget(document.getElementById("c-btn"), "[data-row]", queue)?.id).toBe("b");
  });

  it("falls back to the given element when it was the only item", () => {
    document.body.innerHTML = `<ul id="queue"><li data-row><button id="only">x</button></li></ul>`;
    const queue = document.getElementById("queue")!;
    expect(nextFocusTarget(document.getElementById("only"), "[data-row]", queue)).toBe(queue);
    expect(nextFocusTarget(null, "[data-row]")).toBeNull();
  });
});
