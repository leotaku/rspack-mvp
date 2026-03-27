import { defineConfig } from "@rsbuild/core";

export default defineConfig({
  plugins: [],
  html: {
    title: "Rspack MVP",
  },
  server: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  },
});
