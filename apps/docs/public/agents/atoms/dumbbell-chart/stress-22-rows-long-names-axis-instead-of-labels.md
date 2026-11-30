# Reproduce the "Stress: 22 rows, long names, axis instead of labels" example of the InsightCharts Dumbbell chart

These are instructions for an AI coding agent (Claude Code, Cursor, Codex or similar) working in the user's project. Library: InsightCharts, a React chart library for infographics and data stories, built on Apache ECharts 6. Package: `insightcharts` version 0.2.0 on npm. Peer dependencies: `echarts` >=6.0.0, `react` >=18, `react-dom` >=18. A page with no bundler loads one script instead: `https://unpkg.com/insightcharts@0.2.0` defines the global `InsightCharts`, with React and ECharts inside.

Task: reproduce the "Stress: 22 rows, long names, axis instead of labels" example of `dumbbell-chart` (an atom) exactly as written below and check that it renders. Then replace the example data and text with the user's. If the user has not given you their data and the one fact to show, reproduce the example first and then ask for both.

## 1. Check that this is the right component

Shows two values per category as dots joined by a line, so the length of the line shows the difference.

Use it when: Before / after or group A / group B across up to about 20 categories, when the size of the difference is what the reader needs.

Pick something else when: A single value per category (use lollipop-chart or bar-chart); when the direction of change matters more than the two levels (use arrow-chart); more than two points in time (use slope-chart or line-chart).

Instructions for the alternatives: `lollipop-chart` https://insightcharts.dev/agents/atoms/lollipop-chart.md, `arrow-chart` https://insightcharts.dev/agents/atoms/arrow-chart.md, `slope-chart` https://insightcharts.dev/agents/atoms/slope-chart.md, `line-chart` https://insightcharts.dev/agents/atoms/line-chart.md, `bar-chart` https://insightcharts.dev/agents/atoms/bar-chart.md.

## 2. Install

Find the package manager from the lockfile (`pnpm-lock.yaml`, `yarn.lock`, `bun.lock`, otherwise npm). Skip this step if `insightcharts` is already in `package.json`. If the project has `components/insightcharts/`, import from that folder instead of the package.

From npm (use the project's package manager):

```bash
npm install insightcharts echarts      # or: pnpm add / yarn add / bun add
```

Or copy the component's source into the project with the shadcn CLI, when the user wants to edit it. The project needs a `components.json`. The CLI also installs the `insightcharts` package, because the engine still comes from it.

```bash
npx shadcn@latest registry add @insightcharts=https://insightcharts.dev/r/{name}.json   # once per project
npx shadcn@latest add @insightcharts/dumbbell-chart
```

The file lands at `components/insightcharts/atoms/dumbbell-chart.tsx`. Import the component from there when you install it this way.

With no bundler (a static page, a Go, Rust or Python backend, or one HTML file), install nothing. Load `<script src="https://unpkg.com/insightcharts@0.2.0"></script>` and render the JSON spec with a `data-insight` block or `InsightCharts.mount(target, spec)`. Instructions: https://insightcharts.dev/agents/docs/cdn.md

## 3. Import

```tsx
import { DumbbellChart } from "insightcharts";
```

In Next.js the component can be imported into a server component when every prop is plain data. A file that passes a function prop must start with `"use client"`.

## 4. Data

Pass `data` as an array of row objects. CSV text, a URL, `{ url, path }`, an async function and an Arrow-style table also work. Field props are strings that name columns of the rows. The example's rows look like this:

```json
[
  { "sector": "Professional, scientific and technical services", "before": 41, "after": 63 },
  { "sector": "Information and communication", "before": 48, "after": 66 },
  { "sector": "Financial and insurance activities", "before": 39, "after": 58 }
]
```

How the example maps columns to props:

- `category` = `"sector"`. Category field: one row of the chart each.
- `from` = `"before"`. Field with the first value, or (long data) the `series` value that marks it.
- `to` = `"after"`. Field with the second value, or (long data) the `series` value that marks it.

With the user's data, keep the props and change the column names.

## 5. The "Stress: 22 rows, long names, axis instead of labels" example

This example sets `theme="ocean"`, a built-in poster theme that paints its own background behind the component. Keep it to reproduce the look. Remove `theme` to follow the host page instead, or keep the colours and set `frame={false}` to drop the painted background.

```tsx
import { DumbbellChart } from "insightcharts";

const data = [
  { sector: "Professional, scientific and technical services", before: 41, after: 63 },
  { sector: "Information and communication", before: 48, after: 66 },
  { sector: "Financial and insurance activities", before: 39, after: 58 },
  { sector: "Public administration and defence", before: 22, after: 44 },
  { sector: "Education", before: 18, after: 33 },
  { sector: "Real estate activities", before: 21, after: 35 },
  { sector: "Administrative and support services", before: 14, after: 26 },
  { sector: "Arts, entertainment and recreation", before: 11, after: 21 },
  { sector: "Wholesale and retail trade", before: 8, after: 15 },
  { sector: "Manufacturing", before: 9, after: 15 },
  { sector: "Electricity, gas, steam and air conditioning supply", before: 19, after: 31 },
  { sector: "Construction", before: 6, after: 11 },
  { sector: "Human health and social work", before: 7, after: 13 },
  { sector: "Transportation and storage", before: 5, after: 9 },
  { sector: "Mining and quarrying", before: 8, after: 11 },
  { sector: "Water supply, sewerage and waste management", before: 7, after: 10 },
  { sector: "Agriculture, forestry and fishing", before: 12, after: 14 },
  { sector: "Accommodation and food services", before: 3, after: 4 },
  { sector: "Other service activities", before: 10, after: 17 },
  { sector: "Activities of households as employers", before: 2, after: 3 },
  { sector: "Extraterritorial organisations", before: 30, after: 47 },
  { sector: "Repair of motor vehicles", before: 4, after: 6 },
];

<DumbbellChart
  theme="ocean"
  data={data}
  category="sector"
  from="before"
  to="after"
  names={{ before: "2019", after: "2024" }}
  format="{value}%"
  title="Remote working in information and communication rose from 48% in 2019 to 66% in 2024"
  subtitle="Share of employees working from home at least one day a week, by sector"
  note="Illustrative figures."
/>
```

Put the element in the `return` of a component. The same thing as a JSON spec, rendered with `<Insight spec={spec} />` (`import { Insight } from "insightcharts"`):

```json
{
  "theme": "ocean",
  "data": [
    { "sector": "Professional, scientific and technical services", "before": 41, "after": 63 },
    { "sector": "Information and communication", "before": 48, "after": 66 },
    { "sector": "Financial and insurance activities", "before": 39, "after": 58 },
    { "sector": "Public administration and defence", "before": 22, "after": 44 },
    { "sector": "Education", "before": 18, "after": 33 },
    { "sector": "Real estate activities", "before": 21, "after": 35 },
    { "sector": "Administrative and support services", "before": 14, "after": 26 },
    { "sector": "Arts, entertainment and recreation", "before": 11, "after": 21 },
    { "sector": "Wholesale and retail trade", "before": 8, "after": 15 },
    { "sector": "Manufacturing", "before": 9, "after": 15 },
    { "sector": "Electricity, gas, steam and air conditioning supply", "before": 19, "after": 31 },
    { "sector": "Construction", "before": 6, "after": 11 },
    { "sector": "Human health and social work", "before": 7, "after": 13 },
    { "sector": "Transportation and storage", "before": 5, "after": 9 },
    { "sector": "Mining and quarrying", "before": 8, "after": 11 },
    { "sector": "Water supply, sewerage and waste management", "before": 7, "after": 10 },
    { "sector": "Agriculture, forestry and fishing", "before": 12, "after": 14 },
    { "sector": "Accommodation and food services", "before": 3, "after": 4 },
    { "sector": "Other service activities", "before": 10, "after": 17 },
    { "sector": "Activities of households as employers", "before": 2, "after": 3 },
    { "sector": "Extraterritorial organisations", "before": 30, "after": 47 },
    { "sector": "Repair of motor vehicles", "before": 4, "after": 6 }
  ],
  "category": "sector",
  "from": "before",
  "to": "after",
  "names": { "before": "2019", "after": "2024" },
  "format": "{value}%",
  "title": "Remote working in information and communication rose from 48% in 2019 to 66% in 2024",
  "subtitle": "Share of employees working from home at least one day a week, by sector",
  "note": "Illustrative figures.",
  "type": "dumbbell-chart"
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `category` (required) | `string` |  | Category field: one row of the chart each. |
| `from` (required) | `string` |  | Field with the first value, or (long data) the `series` value that marks it. |
| `to` (required) | `string` |  | Field with the second value, or (long data) the `series` value that marks it. |
| `series` | `string` |  | Long data: the field whose values are `from` and `to`. |
| `value` | `string` | `"value"` | Long data: the measure field. |
| `kind` | `"change" \| "groups"` | `"change"` | `change` draws a tint then the accent (before / after); `groups` uses two hues (two peers). |
| `sort` | `"gap" \| "from" \| "to" \| "none"` | `"gap"` | Row order. |
| `order` | `"desc" \| "asc"` | `"desc"` | Sort direction. |
| `labels` | `boolean` |  | Value labels beside both dots. Default: on for up to 14 rows; otherwise a value axis is drawn. |
| `gapLabel` | `boolean \| string` | `false` | Print the gap in a right-hand column; a string sets the column header. |
| `zero` | `boolean` | `false` | Start the value axis at zero. |
| `names` | `Record<string, string>` |  | Display names for the `from` and `to` keys. |

Every chart also accepts these common props:

| Prop | Type | Description |
|---|---|---|
| `data` | `DataInput` | Rows, CSV text, a URL, `{ url, path }`, an async function, or an Arrow-style table. Omit inside `<InsightData>`. |
| `transform` | `Transform \| Transform[]` | A pipeline of transforms applied before drawing. |
| `title` | `string` | The title. One plain statement of what the data shows, with the number and the period ("Monthly churn fell from 4.2% to 2.1% in 2024"), or a plain label ("Monthly churn, 2024"). One clause, no figures of speech. |
| `subtitle` | `string` | Measure, unit, population, period. |
| `source` | `string` | Data source, shown as "Source: ...". |
| `note` | `string` | Method notes or caveats. |
| `height` | `number \| string` | CSS height of the plot. Default 360. |
| `aspect` | `number` | Width / height. Overrides `height`. |
| `highlight` | `string \| string[]` | The entity (or entities) the title is about. Every other series is drawn in grey. |
| `annotations` | `Annotation[]` | Reference lines, shaded bands and callouts, in data coordinates. |
| `format` | `FormatSpec` | How to print values: `"compact"`, `"percent"`, `"currency:USD"`, `"{value} kg"`, Intl options, or a function. |
| `legend` | `boolean` | Show the legend. Default: shown when there are two or more series. |
| `select` | `boolean \| string` | Make marks clickable to filter. Inside `<InsightData>` the selection filters every other chart. Pass a field name, or `true` to use the chart's category field. |
| `onSelect` | `(values: string[], field: string) => void` | Called with the selected values whenever the selection changes. |
| `option` | `EChartsOption \| ((option: EChartsOption, ctx: BuildContext) => EChartsOption)` | Deep-merged over the generated ECharts option, or a function that receives and returns it. Use it for ECharts settings no prop covers. |
| `theme` | `ThemeInput` | A built-in theme name (`"editorial"`, `"ledger"`, `"noir"`...), or a theme object. A named theme paints its own background behind the chart. |
| `frame` | `boolean` | Paint the theme's background behind the chart. Default: on for a named theme with its own surface. |
| `mode` | `ModeInput` | `"auto"` (default) follows the page, `"system"` follows the OS, or force `"light"` / `"dark"`. |
| `renderer` | `RendererInput` | `"auto"` (default) uses SVG for light charts and canvas for heavy ones. |
| `animate` | `boolean` | Set false to disable animation for this chart. Reduced-motion preferences are always respected. |
| `lazy` | `boolean` | Mount the chart only when it scrolls within 200px of the viewport. Default true (from `InsightProvider`). |
| `group` | `string` | Link tooltips with other charts sharing this group id. |
| `exportable` | `boolean \| ExportFormat[]` | Show an export menu: `true` or a list of formats from png, jpeg, svg, pdf, csv, json. |
| `table` | `boolean` | Show a collapsible "View data" table under the chart. |
| `alt` | `string` | Accessible description: the chart type and measures, then the main pattern and the notable values. |
| `id` | `string` | Stable id for this chart's selection in the shared store. |
| `onEvents` | `Record<string, ChartEventHandler>` | ECharts event handlers: `{ click: (params, chart) => {} }`. |
| `onReady` | `(chart: EChartsInstance) => void` | Called with the ECharts instance once it is initialised. |
| `className` | `string` | Class on the figure element. |
| `style` | `CSSProperties` | Inline style on the figure element. |

## Composition

- Built from: nothing. It is a primitive.
- Used by: `chart-callout` (molecule), `hero-figure` (molecule), `small-multiple-grid` (molecule), `executive-brief` (template), `report-page` (template), `visual-essay` (template)

## Rules for this form

- Anything drawn as a bar encodes its value by length, so it starts at zero. Do not cut its axis.
- Sort by value unless the categories have an order of their own (time, age bands, a scale).
- Keep the categories to the number the reader can compare. Fold the rest into "Other" with the `top` transform (`{ type: "top", n, by, other: "Other", label }`).
- Do not set colours per series. Set `highlight` to the one or two entities the title is about. The others are drawn in grey.
- Use at most three `annotations`. Their values must match values in the data.
- No dual axes and no 3D. The chart must read without hovering.
- Write `title` as one plain statement of fact with its number and its period, in one clause ("Monthly churn fell from 4.2% to 2.1% in 2024"), or as a plain label ("Monthly churn, 2024"). No metaphors, no dramatic verbs, no second half joined with a comma, "and" or a dash.

## Accessibility

- The chart is exposed as an image (`role="img"`) with a description the component writes from the data. Set `alt` when the title states a different fact from that description: chart type and measures first, then the main pattern and the notable values.
- Set `table` to add a collapsible "View data" table under the chart, for readers who need exact values or use a screen reader.
- The title is a heading, the legend a list and the source a `<figcaption>`. Do not repeat them in surrounding markup.

## Verify

- [ ] The project typechecks (`npx tsc --noEmit`). Props are typed, so a misspelt prop is an error in JSX.
- [ ] A JSON spec validates against https://insightcharts.dev/schema/insight-spec.json. Unknown props fail.
- [ ] It renders in a browser at desktop width and at about 380px wide with no clipped or overlapping text.
- [ ] It reads in light and in dark mode.
- [ ] The title is one clause that states one fact with its number and period, or it is a plain label.
- [ ] Every number in the text can be found in the data or computed from it.
- [ ] `source` is set.
- [ ] One entity is highlighted and the others are grey, or the chart has one series.
- [ ] The chart can be read without hovering.
- [ ] No example data or example text is left in place.

## Reference

- Instructions for the component without this example: https://insightcharts.dev/agents/atoms/dumbbell-chart.md
- Component reference with every example: https://insightcharts.dev/llms/dumbbell-chart.md
- Registry item: https://insightcharts.dev/r/dumbbell-chart.json
- Source: https://github.com/insightcharts/insightcharts/blob/main/packages/insightcharts/src/atoms/dumbbell-chart.tsx
- How to choose a different atom: https://insightcharts.dev/agents/atoms.md
- This page: https://insightcharts.dev/atoms/dumbbell-chart#example-stress-22-rows-long-names-axis-instead-of-labels
- These instructions as plain text: https://insightcharts.dev/agents/atoms/dumbbell-chart/stress-22-rows-long-names-axis-instead-of-labels.md
- Instructions for one component: https://insightcharts.dev/agents/<atoms|molecules|templates>/<name>.md
- Every guide, component and prompt: https://insightcharts.dev/llms.txt
- JSON Schema for specs: https://insightcharts.dev/schema/insight-spec.json
- Component manifest: https://insightcharts.dev/schema/manifest.json
- Registry catalogue: https://insightcharts.dev/r/registry.json
