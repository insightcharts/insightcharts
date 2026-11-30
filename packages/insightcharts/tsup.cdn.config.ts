import { readFileSync } from "node:fs";
import { defineConfig } from "tsup";

// The single-file bundles served by unpkg and jsDelivr, for pages without a bundler.
// Built after the module build (see the `build` script); nothing here feeds `exports["."]`.
const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as { version: string };

const shared = {
  outDir: "dist/cdn",
  bundle: true,
  minify: true,
  dts: false,
  sourcemap: false,
  clean: false,
  splitting: false,
  platform: "browser" as const,
  target: "es2020",
  define: { __IC_VERSION__: JSON.stringify(version), "process.env.NODE_ENV": '"production"' },
  banner: { js: `/*! InsightCharts ${version} | Apache-2.0 | https://insightcharts.dev */` },
};

const everything = [/.*/];

export default defineConfig([
  // ESM with ECharts inside and React left as an import (use an import map).
  {
    ...shared,
    entry: { insightcharts: "src/cdn.ts" },
    format: ["esm"],
    external: ["react", "react-dom", "react/jsx-runtime", "react-dom/client"],
    noExternal: [/^echarts/, /^zrender/, "tslib"],
    outExtension: () => ({ js: ".js" }),
  },
  // Standalone: React and ECharts inside. A plain <script> tag defines `InsightCharts`.
  {
    ...shared,
    entry: { "insightcharts.standalone": "src/cdn-standalone.ts" },
    format: ["iife"],
    globalName: "InsightCharts",
    noExternal: everything,
    outExtension: () => ({ js: ".js" }),
  },
  // The same, as an ES module, for `<script type="module">` and for inlining.
  {
    ...shared,
    entry: { "insightcharts.standalone": "src/cdn-standalone.ts" },
    format: ["esm"],
    noExternal: everything,
    outExtension: () => ({ js: ".mjs" }),
  },
]);
