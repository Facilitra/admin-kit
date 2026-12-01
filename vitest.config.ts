import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.{ts,tsx}", "site/**/*.test.ts"],
    // table.test.tsx parses markup with DOMParser.
    environment: "jsdom",
  },
});
