import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  envDir: "./tests/env",
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    globals: true,
    include: ["tests/**/*.test.ts", "tests/**/*.spec.ts"],
    exclude: ["node_modules", ".next", "coverage", "tests/helpers/**"],
    setupFiles: ["./tests/setup.ts"],
    clearMocks: true,
    restoreMocks: true,
    mockReset: true,
    testTimeout: 10_000,
    hookTimeout: 10_000,
    coverage: {
      provider: "v8",
      include: ["src/backend/**/*.ts", "src/app/api/**/*.ts"],
      reporter: ["text", "html"],
      reportsDirectory: "./coverage",
      exclude: ["tests/**", "src/app/**/*.tsx"],
    },
  },
});

// Legacy config path. Test scripts use the explicit ESM vitest.config.mts file.
