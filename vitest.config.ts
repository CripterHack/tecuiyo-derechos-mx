import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    // Bound resource contention during repeated DOM rendering on CI.
    // Test isolation, timeouts, and assertions remain unchanged.
    maxWorkers: 2,
    setupFiles: "./src/setupTests.ts",
    css: false,
  },
});
