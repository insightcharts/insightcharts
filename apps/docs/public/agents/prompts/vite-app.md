# Add InsightCharts to a Vite app

These are instructions for an AI coding agent (Claude Code, Cursor, Codex or similar) working in the user's project. Library: InsightCharts, a React chart library for infographics and data stories, built on Apache ECharts 6. Package: `insightcharts` version 0.2.0 on npm. Peer dependencies: `echarts` >=6.0.0, `react` >=18, `react-dom` >=18. A page with no bundler loads one script instead: `https://unpkg.com/insightcharts@0.2.0` defines the global `InsightCharts`, with React and ECharts inside.

Fill in these lines, then follow the steps.

```text
Data: <the rows, or the path or URL of the file, or leave blank to use the example>
Fact to show: <one sentence, or leave blank and propose one from the data>
Where to put it: <the component or route file, or leave blank and use src/App.tsx>
Source of the data: <name of the source>
```

## Before you start

1. Confirm the project is a Vite React app: `vite` and `react` 18 or later are in `package.json`, and `@vitejs/plugin-react` or `@vitejs/plugin-react-swc` is in `vite.config`. If there is no project yet, create one with `npm create vite@latest my-app -- --template react-ts`.
2. Find the package manager from the lockfile: `pnpm-lock.yaml` means pnpm, `yarn.lock` means yarn, `bun.lock` or `bun.lockb` means bun, otherwise npm.
3. Do not change `vite.config`. InsightCharts needs no plugin, no alias and no `optimizeDeps` entry.

## Steps

1. Install the package and ECharts, if `insightcharts` is not in `dependencies`:

```bash
npm install insightcharts echarts      # or: pnpm add / yarn add / bun add
```

2. Do not import a stylesheet. There is none.
3. Decide the fact. If "Fact to show" is blank, compute it from the rows with its number and period. If there is no data, use the example below unchanged to check the install.
4. Choose the form: `BarChart` to rank or compare categories, `LineChart` for change over five or more periods, `BigNumber` for one statistic. For anything else read `https://insightcharts.dev/agents/atoms.md`.
5. Import the chart by name. A named import adds only that chart to the build: one `BarChart` adds about 680 kB minified beyond React, of which about 67 kB is InsightCharts and the rest is ECharts.
6. Use `Insight` only when the chart is chosen at runtime from a JSON spec. `Insight` includes every component in the build: about 1.9 MB minified, 650 kB gzipped.
7. Load the data. Pass rows, or put a CSV or JSON file in `public/` and pass its URL: `data="/data/file.csv"`. A Vite app runs in the browser only, so function props such as `onSelect` need no special file.
8. Write `title` as the fact in one clause with its number and period, `subtitle` as the measure, unit, population and period, and `source` as the source.
9. Set `highlight` to the entity the title names.
10. Run the dev server and the build.

## Example of the result

```tsx
// src/App.tsx
import { BarChart } from "insightcharts";

const shares = [
  { country: "Norway", share: 98 },
  { country: "Brazil", share: 89 },
  { country: "Canada", share: 68 },
];

export default function App() {
  return (
    <main style={{ maxWidth: 760, margin: "40px auto", padding: "0 20px" }}>
      <BarChart
        data={shares}
        x="country"
        y="share"
        format="{value}%"
        highlight="Norway"
        title="Renewables supplied 98% of Norway's electricity in 2023"
        subtitle="Share of electricity generation from renewables, 2023"
        source="Name the source here"
      />
    </main>
  );
}
```

## Verify

- `insightcharts` and `echarts` are in `dependencies`.
- `npx tsc --noEmit` passes.
- `npx vite build` completes with no unresolved import.
- The dev server shows the chart with its title, value labels and source line, and the console has no error.
- No label is clipped or overlapping at desktop width and at about 380 pixels wide.
- `vite.config` is unchanged.

## Reference

- These instructions as plain text: https://insightcharts.dev/agents/prompts/vite-app.md
- Instructions for one component: https://insightcharts.dev/agents/<atoms|molecules|templates>/<name>.md
- Every guide, component and prompt: https://insightcharts.dev/llms.txt
- JSON Schema for specs: https://insightcharts.dev/schema/insight-spec.json
- Component manifest: https://insightcharts.dev/schema/manifest.json
- Registry catalogue: https://insightcharts.dev/r/registry.json
- Source: https://github.com/insightcharts/insightcharts
