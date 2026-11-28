import { describe, expect, it, vi } from "vitest";
import { bulkMessage, runBulk } from "../actions.js";
import { canConfirm } from "../confirm.js";

describe("canConfirm", () => {
  it("needs nothing typed for a plain confirmation", () => {
    expect(canConfirm({}, "", "")).toBe(true);
  });

  it("requires the exact word, ignoring surrounding spaces", () => {
    expect(canConfirm({ typeToConfirm: "DELETE" }, "delete", "")).toBe(false);
    expect(canConfirm({ typeToConfirm: "DELETE" }, "PROVISIONAL", "")).toBe(false);
    expect(canConfirm({ typeToConfirm: "DELETE" }, " DELETE ", "")).toBe(true);
  });

  it("requires a non-blank reason when one is asked for", () => {
    expect(canConfirm({ reasonLabel: "Reason" }, "", "   ")).toBe(false);
    expect(canConfirm({ reasonLabel: "Reason" }, "", "spam")).toBe(true);
  });
});

describe("runBulk", () => {
  it("counts failures and thrown requests without stopping", async () => {
    const action = vi
      .fn()
      .mockResolvedValueOnce({ success: true })
      .mockResolvedValueOnce({ success: false, error: "nope" })
      .mockRejectedValueOnce(new Error("network"))
      .mockResolvedValueOnce({ success: true });

    expect(await runBulk(["a", "b", "c", "d"], action)).toEqual({ succeeded: 2, failed: 2 });
    expect(action).toHaveBeenCalledTimes(4);
  });
});

describe("bulkMessage", () => {
  it("is a success only when every row succeeded", () => {
    expect(bulkMessage({ succeeded: 3, failed: 0 }, "deleted", "project")).toEqual({
      type: "success",
      message: "3 projects deleted",
    });
    expect(bulkMessage({ succeeded: 1, failed: 0 }, "banned", "user").message).toBe(
      "1 user banned",
    );
  });

  it("is an error when some or all rows failed", () => {
    expect(bulkMessage({ succeeded: 2, failed: 1 }, "deleted", "project")).toEqual({
      type: "error",
      message: "2 of 3 projects deleted. 1 failed.",
    });
    expect(bulkMessage({ succeeded: 0, failed: 2 }, "deleted", "project")).toEqual({
      type: "error",
      message: "0 of 2 projects deleted. Nothing was changed.",
    });
  });
});
