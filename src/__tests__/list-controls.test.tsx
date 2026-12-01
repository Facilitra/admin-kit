import { beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";

const nav = vi.hoisted(() => ({ params: new URLSearchParams(), push: vi.fn() }));

vi.mock("next/navigation", () => ({
  usePathname: () => "/admin/orders",
  useRouter: () => ({ push: nav.push }),
  useSearchParams: () => nav.params,
}));

// Renders `scroll` where a test can read it.
vi.mock("next/link", () => ({
  default: ({
    href,
    scroll,
    children,
    ...rest
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { scroll?: boolean }) => (
    <a href={href} data-scroll={String(scroll)} {...rest}>
      {children}
    </a>
  ),
}));

import { FilterTabs, SearchBox } from "../list-controls.js";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function mount(ui: React.ReactNode) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  act(() => root.render(ui));
  return { host, root };
}

/** Types into a React-controlled input. */
function type(input: HTMLInputElement, value: string) {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

beforeEach(() => {
  nav.params = new URLSearchParams();
  nav.push.mockClear();
});

describe("FilterTabs", () => {
  it("keeps the scroll position when a tab changes the filter", () => {
    const { host } = mount(
      <FilterTabs
        label="Filter orders by status"
        options={[
          { value: "all", label: "All" },
          { value: "paid", label: "Paid" },
        ]}
      />,
    );
    expect([...host.querySelectorAll("a")].map((a) => a.dataset.scroll)).toEqual(["false", "false"]);
  });
});

describe("SearchBox", () => {
  it("keeps the scroll position, and the other params, when a search is submitted", () => {
    nav.params = new URLSearchParams("status=paid");
    const { host } = mount(<SearchBox placeholder="Search orders" />);
    act(() => type(host.querySelector("input")!, "ana"));
    act(() => {
      host.querySelector("form")!.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });
    expect(nav.push).toHaveBeenCalledWith("/admin/orders?status=paid&q=ana", { scroll: false });
  });

  it("shows the URL's search when it changes from outside the box", () => {
    nav.params = new URLSearchParams("q=zzz");
    const { host, root } = mount(<SearchBox placeholder="Search orders" />);
    expect(host.querySelector("input")!.value).toBe("zzz");

    // "Clear filters", or the Back button.
    nav.params = new URLSearchParams();
    act(() => root.render(<SearchBox placeholder="Search orders" />));
    expect(host.querySelector("input")!.value).toBe("");
  });
});
