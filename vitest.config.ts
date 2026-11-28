import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
    // table.test.tsx parses markup with DOMParser.
    environment: "jsdom",
  },
});
