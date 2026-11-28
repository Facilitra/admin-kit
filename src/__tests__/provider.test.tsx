import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { useConfirm } from "../confirm.js";
import { AdminKitProvider } from "../provider.js";
import { useAdminKitToast, type AdminKitToast } from "../toast-context.js";

function probe() {
  const seen: { toast?: AdminKitToast; confirm?: unknown } = {};
  function Probe() {
    seen.toast = useAdminKitToast();
    seen.confirm = useConfirm();
    return null;
  }
  return { seen, Probe };
}

describe("AdminKitProvider", () => {
  it("hands the app's toast and a confirm function to the kit's hooks", () => {
    const toast = { success: vi.fn(), error: vi.fn() };
    const { seen, Probe } = probe();

    renderToStaticMarkup(
      <AdminKitProvider toast={toast}>
        <Probe />
      </AdminKitProvider>,
    );

    expect(seen.toast).toBe(toast);
    expect(typeof seen.confirm).toBe("function");
  });

  it("fails loudly when a hook is used without it", () => {
    const { Probe } = probe();
    expect(() => renderToStaticMarkup(<Probe />)).toThrow(/AdminKitProvider/);
  });
});
