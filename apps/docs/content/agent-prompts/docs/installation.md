---
title: Install InsightCharts in this project
goal: The package (or the copied component source) is installed, a chart imports and renders, and the project typechecks.
llms: quickstart
---
Install InsightCharts in the user's project and confirm that one chart renders. In a React project with a bundler, use the npm package unless the user asks to own and edit the component source. In that case use the shadcn registry. With no bundler, use the standalone script (see "No build step").

## Before you start

{{DETECT}}

## Requirements

- React 18 or later, with `react-dom`.
- ECharts 6 or later (`echarts` is a peer dependency).
- A bundler that understands ES modules, such as Vite or the one in Next.js. The package is ESM only. It has no CommonJS build. A page with no bundler uses the standalone script instead.
- No stylesheet import and no Tailwind setup. The CSS for the figure chrome is injected at runtime.

## Steps

1. Check `package.json`. If `insightcharts` is already a dependency, skip to step 3.
2. Install:

{{INSTALL}}

3. For the registry path, the project needs a `components.json` (run `npx shadcn@latest init` if the user wants shadcn and it is missing). The `registry add` command writes this entry. You can also add it by hand:

```json
{
  "registries": {
    "@insightcharts": "{{SITE_URL}}/r/{name}.json"
  }
}
```

4. Registry files land in `components/insightcharts/<atoms|molecules|templates>/<name>.tsx` (under `src/` when the project uses it). The CLI also installs `insightcharts` and `echarts`, because the engine comes from the package. `@insightcharts/<name>-demo` adds a ready-made example. If the project already has `components/insightcharts/`, import components from there. The user may have edited them.
5. Import a chart and render it (see the minimal example).

## Vite

1. Install with the two package names above. Do not change `vite.config`. The package needs no plugin, no alias and no `optimizeDeps` entry.
2. Import charts by name in any component. A Vite app runs in the browser only, so function props such as `onSelect` need no `"use client"` line.
3. One `BarChart` adds about 680 kB minified beyond React. About 67 kB of that is InsightCharts and the rest is ECharts and its renderer.
4. `Insight` includes every component: about 1.9 MB minified, 650 kB gzipped. Use it only when the chart is chosen at runtime from a JSON spec.

```tsx
// src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BarChart, InsightProvider } from "insightcharts";

const shares = [
  { country: "Norway", share: 98 },
  { country: "Brazil", share: 89 },
  { country: "Canada", share: 68 },
];

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <InsightProvider>
      <BarChart data={shares} x="country" y="share" format="{value}%" title="Renewables supplied 98% of Norway's electricity in 2023" source="Name the source here" />
    </InsightProvider>
  </StrictMode>,
);
```

## No build step

{{NO_BUNDLER}}

## Entry points

| Import | Contents |
|---|---|
| `insightcharts` | Everything: every component, `Insight`, `mount`, `mountAll`, `registerAll`, `registerComponents`, the engine, the data helpers, `Scrolly`, the theme presets. |
| `insightcharts/core` | The engine: `Chart`, `Figure`, `defineChart`, `withMeta`, `InsightProvider`, `InsightData`, `useInsightData`, `createTheme`, `useColorMode`, `exportChart`, `rasterize`, `echarts`, `Icon`, and the layout helpers `useContainerWidth`, `measureText`, `truncateText`, `wrapText`, `dodge`. |
| `insightcharts/data` | `loadData`, `resolveSync`, `transformRows`, `applyTransform`, `parseCsv`, `toCsv` and the row helpers. Server-safe. |
| `insightcharts/story` | `Scrolly`. |
| `insightcharts/themes` | `themes`, `presetThemes`, `themeSurfaces`, `posterThemes`, `posterBackgrounds`, each theme by name (`editorialTheme`, `ledgerTheme`, `noirTheme`, ...), `shadcnTheme`, `defaultTheme`, `createTheme`. |

`insightcharts/manifest.json` is the component metadata as JSON. `insightcharts/standalone`, `insightcharts/cdn` and `insightcharts/cdn/<file>` resolve to the single-file bundles in `dist/cdn/`. A project with a bundler does not need them.

## Next.js and server components

- Every built module that uses React starts with `"use client"`, so the components are client components. Import a chart into a server component and pass serialisable props.
- `insightcharts/data` has no client directive. Use it in server components, route handlers and scripts.
- Function props cannot cross the server and client boundary: `onSelect`, `onEvents`, `onReady`, and the function forms of `option`, `format`, `transform` and `data`. Put the chart in a file that starts with `"use client"` when you need one.
- A relative URL cannot be fetched on the server. Pass an absolute URL to `loadData`, or read the file and pass its text.

## Minimal example

```tsx
// Next.js App Router: app/page.tsx (a server component)
import { LineChart } from "insightcharts";
import { loadData } from "insightcharts/data";

export default async function Page() {
  const rows = await loadData("https://example.com/energy.csv");
  return <LineChart data={rows} x="year" y="solar" title="Solar generation by year" source="Name the source here" />;
}
```

In a client-only project (Vite), pass the rows or the URL straight to `data` in any component, as in the example under "Vite".

## Verify

1. `insightcharts` and `echarts` are in `dependencies` in `package.json`.
2. The project's typecheck passes.
3. Start the dev server and open the page. The chart draws with its title and source line. The browser console has no module resolution error.

## Common mistakes

- Installing `insightcharts` without `echarts`.
- Installing from npm in a project with no bundler. Use the standalone script there.
- Adding a plugin, an alias or an `optimizeDeps` entry to `vite.config` for InsightCharts. None is needed.
- Using `require("insightcharts")`. The package is ESM only.
- Importing a stylesheet. There is none.
- Passing a function prop from a server component.
- Adding a registry item before the `@insightcharts` entry is in `components.json`.
- Importing from the package when the project has an edited copy in `components/insightcharts/`.
