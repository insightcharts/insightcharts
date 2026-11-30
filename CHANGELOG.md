# Changelog

Changes to the `insightcharts` package. Versions follow [semantic versioning](https://semver.org); before 1.0.0 a minor version may change an API.

## 0.2.0

CDN bundles and Vite support ([#1](https://github.com/insightcharts/insightcharts/issues/1)).

### Added

- **Standalone bundle.** `dist/cdn/insightcharts.standalone.js` is one file with React and ECharts included. A `<script>` tag defines the `InsightCharts` global. It is the file `https://unpkg.com/insightcharts` and `https://cdn.jsdelivr.net/npm/insightcharts` serve. 2.13 MB, 730 kB gzipped.
- **Standalone ES module.** `dist/cdn/insightcharts.standalone.mjs` is the same bundle for `<script type="module">`.
- **ES module bundle.** `dist/cdn/insightcharts.js` includes ECharts and imports React, for a page that loads React through an import map. 1.90 MB, 659 kB gzipped.
- **`mount(target, spec, options)`** renders any component from a JSON spec into an element or a CSS selector, with no JSX. It returns `update` and `unmount`.
- **`mountAll(scope)`** mounts every `<script type="application/json" data-insight>` block. The standalone script calls it when it loads, so a server template only has to print a spec as JSON. `data-target`, `data-theme` and `data-mode` are read from the block.
- **Package fields**: `unpkg`, `jsdelivr`, and the exports `insightcharts/cdn`, `insightcharts/standalone` and `insightcharts/cdn/*`.
- **Examples**: `examples/cdn/standalone.html`, `examples/cdn/esm.html` and a Vite app in `examples/vite`.
- **Docs**: a "Use from a CDN" guide and an "Install in a Vite app" section.

### Changed

- The package `author` field and the README carry the copyright.

### Notes

- Vite needs no configuration. A build that imports one `BarChart` adds about 680 kB minified to the React baseline. About 67 kB of that is InsightCharts and the rest is ECharts. Importing `Insight` includes all 100 components.
- The standalone bundle includes its own React. Render its components with `InsightCharts.mount` or `InsightCharts.createRoot`, not with a second copy of React on the page.

## 0.1.0

First release: 61 atoms, 19 molecules and 20 templates on Apache ECharts 6, with themes, dark mode, crossfiltering, scroll stories, export and JSON specs.
