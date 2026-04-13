import { defineConfig } from "@rsbuild/core";

export default defineConfig({
  plugins: [],
  html: {
    title: "Rspack MVP",
  },
  source: {
    entry: {
      rspack: "./src/rspack.ts",
    },
  },
  server: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    },
  },
  output: {
    cleanDistPath: true,
    target: "web",
    filenameHash: false,
    assetPrefix: "/lab/extensions/jupyter-soil/static/rspack",
    distPath: {
      root: "../jupyter_soil/labextension/static/rspack",
      js: "",
      css: "",
      wasm: "",
      assets: "",
    },
  },
  tools: {
    // htmlPlugin: false,
    rspack: {
      output: {
        // asyncChunks: false,
        // uniqueName: "jupyter-soil-rspack",
        // chunkLoadingGlobal: "webpackChunkjupyter_soil_rspack",
      },
      optimization: {
        splitChunks: false,
        runtimeChunk: false,
      },
    },
  },
});
