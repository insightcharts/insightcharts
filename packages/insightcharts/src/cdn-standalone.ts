// Entry point of the standalone bundles (dist/cdn/insightcharts.standalone.*): the whole
// library with React and ECharts included, so one file is all a page needs. Loaded with a
// plain <script> tag it defines the `InsightCharts` global.
import * as React from "react";
import { createRoot } from "react-dom/client";
import { mountAll } from "./mount";

export * from "./cdn";
// The copy of React inside this bundle, for pages that want `createElement` or hooks.
// Components must be rendered with this copy, never with a second React on the page.
export { createRoot, React };

// Specs written in the page as <script type="application/json" data-insight> blocks are
// mounted without any code. Add `data-insight-manual` to <html> to turn this off.
if (typeof document !== "undefined" && !document.documentElement.hasAttribute("data-insight-manual")) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => mountAll(), { once: true });
  else mountAll();
}
