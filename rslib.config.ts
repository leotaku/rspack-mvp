import { defineConfig } from "@rslib/core";
export default defineConfig({
  source: {
    entry: {
      rolldown: "./src/rolldown_better.ts",
    },
  },
  output: {
    module: true,
    cleanDistPath: true,
    target: "web",
    distPath: {
      root: "../jupyter_soil/labextension/static/rslib",
    },
  },
  tools: {
    rspack: {
      externalsType: "module-import",
      output: {
        module: true,
        chunkFormat: "module",
        library: {
          type: "modern-module",
        },
        chunkLoading: "import",
        workerChunkLoading: "import",
      },
      module: {
        parser: {
          javascript: {
            importMeta: false, // keep import.meta for runtime
          },
        },
      },
      optimization: {
        concatenateModules: true,
        avoidEntryIife: true,
        minimize: false, // no need to minify for library
      },

      // output: {
      //   module: true,
      //   chunkFormat: "module",
      //   library: {
      //     type: "modern-module",
      //   },
      //   chunkLoading: "import",
      //   workerChunkLoading: "import",
      // },
      // externalsType: "module-import",
    },
  },
  lib: [
    {
      format: "esm",
      autoExtension: false,
      bundle: true,
      autoExternal: false,
    },
  ],
});
