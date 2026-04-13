import { defineConfig } from "@rspack/cli";

export default defineConfig({
  entry: {
    rspack: "./node_modules/@rspack/browser/dist/index.js"
  },
  target: "es2025",
  output: {
    module: true,
    chunkFormat: "module",
    library: {
      type: "modern-module",
    },
    chunkLoading: "import",
    workerChunkLoading: "import",
  },
  externalsType: "module-import",
  optimization: {
    concatenateModules: true,
    avoidEntryIife: true,
    minimize: false,
  },
  experiments: {
    outputModule: true,
  },
});
