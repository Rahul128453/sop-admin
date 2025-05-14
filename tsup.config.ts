import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.tsx"],
  format: ["esm", "cjs"],
  outDir: "dist",
  dts: true,
  splitting: false,
  sourcemap: false,
  clean: true,
  minify: true,
  injectStyle: false,
  skipNodeModulesBundle: true,
});
