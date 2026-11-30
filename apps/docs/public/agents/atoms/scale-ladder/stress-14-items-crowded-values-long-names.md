# Reproduce the "Stress: 14 items, crowded values, long names" example of the InsightCharts Scale ladder

These are instructions for an AI coding agent (Claude Code, Cursor, Codex or similar) working in the user's project. Library: InsightCharts, a React chart library for infographics and data stories, built on Apache ECharts 6. Package: `insightcharts` version 0.2.0 on npm. Peer dependencies: `echarts` >=6.0.0, `react` >=18, `react-dom` >=18. A page with no bundler loads one script instead: `https://unpkg.com/insightcharts@0.2.0` defines the global `InsightCharts`, with React and ECharts inside.

Task: reproduce the "Stress: 14 items, crowded values, long names" example of `scale-ladder` (a poster primitive (atom)) exactly as written below and check that it renders. Then replace the example data and text with the user's. If the user has not given you their data and the one fact to show, reproduce the example first and then ask for both.

## 1. Check that this is the right component

A tall vertical band graded along one scale (linear or log, running up or down) with each item placed at its true position and labelled with an icon, its name and its value on alternating sides.

Use it when: Answering how deep, how high, how hot, how old or how far each of 4 to about 20 things is on one shared scale, when the reader needs the positions themselves: depths, altitudes, temperatures, ages, distances. Use `zones` to name ranges along the scale.

Pick something else when: Comparing sizes rather than positions (use bar-chart or lollipop-chart); events with start and end dates (use timeline-chart); a distribution of many unnamed values (use strip-plot or histogram).

Instructions for the alternatives: `lollipop-chart` https://insightcharts.dev/agents/atoms/lollipop-chart.md, `timeline-chart` https://insightcharts.dev/agents/atoms/timeline-chart.md, `strip-plot` https://insightcharts.dev/agents/atoms/strip-plot.md, `bar-chart` https://insightcharts.dev/agents/atoms/bar-chart.md.

## 2. Install

Find the package manager from the lockfile (`pnpm-lock.yaml`, `yarn.lock`, `bun.lock`, otherwise npm). Skip this step if `insightcharts` is already in `package.json`. If the project has `components/insightcharts/`, import from that folder instead of the package.

From npm (use the project's package manager):

```bash
npm install insightcharts echarts      # or: pnpm add / yarn add / bun add
```

Or copy the component's source into the project with the shadcn CLI, when the user wants to edit it. The project needs a `components.json`. The CLI also installs the `insightcharts` package, because the engine still comes from it.

```bash
npx shadcn@latest registry add @insightcharts=https://insightcharts.dev/r/{name}.json   # once per project
npx shadcn@latest add @insightcharts/scale-ladder
```

The file lands at `components/insightcharts/atoms/scale-ladder.tsx`. Import the component from there when you install it this way.

With no bundler (a static page, a Go, Rust or Python backend, or one HTML file), install nothing. Load `<script src="https://unpkg.com/insightcharts@0.2.0"></script>` and render the JSON spec with a `data-insight` block or `InsightCharts.mount(target, spec)`. Instructions: https://insightcharts.dev/agents/docs/cdn.md

## 3. Import

```tsx
import { ScaleLadder } from "insightcharts";
```

In Next.js the component can be imported into a server component when every prop is plain data. A file that passes a function prop must start with `"use client"`.

## 4. Data

Pass `data` as an array of row objects. CSV text, a URL, `{ url, path }`, an async function and an Arrow-style table also work. Field props are strings that name columns of the rows. The example's rows look like this:

```json
[
  { "structure": "Cathedral spire", "m": 96 },
  { "structure": "Old telecommunications tower", "m": 142 },
  { "structure": "Harbour crane", "m": 68 }
]
```

How the example maps columns to props:

- `name` = `"structure"`. Field holding each item's name.
- `value` = `"m"`. Field holding each item's position on the scale.

With the user's data, keep the props and change the column names.

## 5. The "Stress: 14 items, crowded values, long names" example

This example sets `theme="blueprint"`, a built-in poster theme that paints its own background behind the component. Keep it to reproduce the look. Remove `theme` to follow the host page instead, or keep the colours and set `frame={false}` to drop the painted background.

```tsx
import { ScaleLadder } from "insightcharts";

const data = [
  { structure: "Cathedral spire", m: 96 },
  { structure: "Old telecommunications tower", m: 142 },
  { structure: "Harbour crane", m: 68 },
  { structure: "Riverside residential tower, phase two", m: 131 },
  { structure: "City hall clock tower", m: 74 },
  { structure: "Northgate office block", m: 88 },
  { structure: "Stadium floodlight mast", m: 62 },
  { structure: "University library", m: 41 },
  { structure: "Grain silo", m: 58 },
  { structure: "Central Station roof", m: 33 },
  { structure: "Suspension bridge pylon", m: 127 },
  { structure: "Wind turbine at the port, blade tip", m: 198 },
  { structure: "Water tower", m: 47 },
  { structure: "Observation wheel", m: 110 },
];

<ScaleLadder
  theme="blueprint"
  data={data}
  name="structure"
  value="m"
  icon="square"
  scaleLabel="Height, metres"
  format="{value} m"
  min={0}
  title="The port wind turbine reached 198 metres at its blade tip"
  subtitle="Height of 14 structures in one city, metres above ground"
  note="Illustrative figures for an invented city."
/>
```

Put the element in the `return` of a component. The same thing as a JSON spec, rendered with `<Insight spec={spec} />` (`import { Insight } from "insightcharts"`):

```json
{
  "theme": "blueprint",
  "data": [
    { "structure": "Cathedral spire", "m": 96 },
    { "structure": "Old telecommunications tower", "m": 142 },
    { "structure": "Harbour crane", "m": 68 },
    { "structure": "Riverside residential tower, phase two", "m": 131 },
    { "structure": "City hall clock tower", "m": 74 },
    { "structure": "Northgate office block", "m": 88 },
    { "structure": "Stadium floodlight mast", "m": 62 },
    { "structure": "University library", "m": 41 },
    { "structure": "Grain silo", "m": 58 },
    { "structure": "Central Station roof", "m": 33 },
    { "structure": "Suspension bridge pylon", "m": 127 },
    { "structure": "Wind turbine at the port, blade tip", "m": 198 },
    { "structure": "Water tower", "m": 47 },
    { "structure": "Observation wheel", "m": 110 }
  ],
  "name": "structure",
  "value": "m",
  "icon": "square",
  "scaleLabel": "Height, metres",
  "format": "{value} m",
  "min": 0,
  "title": "The port wind turbine reached 198 metres at its blade tip",
  "subtitle": "Height of 14 structures in one city, metres above ground",
  "note": "Illustrative figures for an invented city.",
  "type": "scale-ladder"
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` (required) | `string` |  | Field holding each item's name. |
| `value` (required) | `string` |  | Field holding each item's position on the scale. |
| `icon` | `IconInput` |  | One icon for every item: a built-in name or a `path://` string. Items without an icon get a dot. |
| `iconField` | `string` |  | Field holding a per-item icon name or `path://` string. Overrides `icon`. |
| `scale` | `"linear" \| "log"` | `"linear"` | Log spaces the scale by powers of ten; the heading over the band says so. |
| `direction` | `"up" \| "down"` | `"up"` | `up`: larger values higher (height, temperature). `down`: larger values lower (depth, age). |
| `min` | `number` |  | Start of the scale. Default: a round number at or below the smallest value. |
| `max` | `number` |  | End of the scale. Default: a round number at or above the largest value. |
| `ticks` | `number[]` |  | Values that get a boxed label on the band. Default: round steps, or powers of ten on a log scale. |
| `zones` | `{ from: number; to: number; label: string }[]` |  | Named ranges along the scale, shaded across the graphic and named along its outer edge. |
| `scaleLabel` | `string` |  | Heading over the band: the measure and its unit, e.g. "Depth, metres". |
| `names` | `Record<string, string>` |  | Display names for item keys. |
| `bandWidth` | `number` |  | Width of the band in px, at most 40% of the plot width. Default 60, or 46 on narrow screens. |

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
- Used by: `profile-poster` (template), `scale-poster` (template)

## Rules for this form

- The value is printed on or beside each mark. There are no axes or gridlines by default, so do not remove the labels.
- Area and count encodings are allowed here because the value is always printed.
- The component sets its own height from its content. Do not force a `height` unless the layout needs one.
- An icon prop takes a built-in icon name or a `path://` string holding one SVG path. A name that is not built in falls back to another icon, so use only the names in the icons guide.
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

- Instructions for the component without this example: https://insightcharts.dev/agents/atoms/scale-ladder.md
- Component reference with every example: https://insightcharts.dev/llms/scale-ladder.md
- Registry item: https://insightcharts.dev/r/scale-ladder.json
- Source: https://github.com/insightcharts/insightcharts/blob/main/packages/insightcharts/src/atoms/scale-ladder.tsx
- How to choose a different atom: https://insightcharts.dev/agents/atoms.md
- This page: https://insightcharts.dev/atoms/scale-ladder#example-stress-14-items-crowded-values-long-names
- These instructions as plain text: https://insightcharts.dev/agents/atoms/scale-ladder/stress-14-items-crowded-values-long-names.md
- Instructions for one component: https://insightcharts.dev/agents/<atoms|molecules|templates>/<name>.md
- Every guide, component and prompt: https://insightcharts.dev/llms.txt
- JSON Schema for specs: https://insightcharts.dev/schema/insight-spec.json
- Component manifest: https://insightcharts.dev/schema/manifest.json
- Registry catalogue: https://insightcharts.dev/r/registry.json
