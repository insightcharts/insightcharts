# Examples

Small working setups for the ways InsightCharts can be loaded.

| Folder | What it shows | Run it |
|---|---|---|
| `cdn/standalone.html` | One `<script>` tag. A spec in a `data-insight` block and a spec passed to `InsightCharts.mount`. | Build the package, then open the file in a browser. |
| `cdn/esm.html` | The ES module bundle with React loaded through an import map. | Build the package, then serve the repository over HTTP. Browsers do not load ES modules from `file://`. |
| `vite/` | A Vite 8 + React 19 app with two charts and one JSON spec. It has no Vite configuration for InsightCharts. | `pnpm --filter example-vite dev` |

Build the package first:

```bash
pnpm install
pnpm --filter insightcharts build
```

The HTML examples load the bundle from `packages/insightcharts/dist/cdn/`. In a published page, load it from a CDN with a pinned version:

```html
<script src="https://unpkg.com/insightcharts@0.2.0"></script>
```
