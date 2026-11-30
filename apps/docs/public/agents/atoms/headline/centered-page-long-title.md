# Reproduce the "Centered page, long title" example of the InsightCharts Headline

These are instructions for an AI coding agent (Claude Code, Cursor, Codex or similar) working in the user's project. Library: InsightCharts, a React chart library for infographics and data stories, built on Apache ECharts 6. Package: `insightcharts` version 0.2.0 on npm. Peer dependencies: `echarts` >=6.0.0, `react` >=18, `react-dom` >=18. A page with no bundler loads one script instead: `https://unpkg.com/insightcharts@0.2.0` defines the global `InsightCharts`, with React and ECharts inside.

Task: reproduce the "Centered page, long title" example of `headline` (an atom) exactly as written below and check that it renders. Then replace the example data and text with the user's. If the user has not given you their data and the one fact to show, reproduce the example first and then ask for both.

## 1. Check that this is the right component

The opening block of a piece or section: kicker, title, one-sentence deck and a byline/date line.

Use it when: At the top of a data story (`page`), at the start of each chapter (`section`), or as the heading of a tile (`card`). Write the title as one plain fact with its number. Write the deck as a second plain sentence.

Pick something else when: Titling a single chart: charts carry their own `title` and `subtitle`. For numbered chapters use `step-marker`.

Instructions for the alternatives: `step-marker` https://insightcharts.dev/agents/atoms/step-marker.md.

## 2. Install

Find the package manager from the lockfile (`pnpm-lock.yaml`, `yarn.lock`, `bun.lock`, otherwise npm). Skip this step if `insightcharts` is already in `package.json`. If the project has `components/insightcharts/`, import from that folder instead of the package.

From npm (use the project's package manager):

```bash
npm install insightcharts echarts      # or: pnpm add / yarn add / bun add
```

Or copy the component's source into the project with the shadcn CLI, when the user wants to edit it. The project needs a `components.json`. The CLI also installs the `insightcharts` package, because the engine still comes from it.

```bash
npx shadcn@latest registry add @insightcharts=https://insightcharts.dev/r/{name}.json   # once per project
npx shadcn@latest add @insightcharts/headline
```

The file lands at `components/insightcharts/atoms/headline.tsx`. Import the component from there when you install it this way.

With no bundler (a static page, a Go, Rust or Python backend, or one HTML file), install nothing. Load `<script src="https://unpkg.com/insightcharts@0.2.0"></script>` and render the JSON spec with a `data-insight` block or `InsightCharts.mount(target, spec)`. Instructions: https://insightcharts.dev/agents/docs/cdn.md

## 3. Import

```tsx
import { Headline } from "insightcharts";
```

In Next.js the component can be imported into a server component when every prop is plain data.

## 4. Data

This component takes its content as props, not as a `data` array.

Required props, with what the example passes:

- `title` (`string`): One fact with its number, as a plain sentence. Wraps balanced. Example: text.

## 5. The "Centered page, long title" example

This example sets `theme="dusk"`, a built-in poster theme that paints its own background behind the component. Keep it to reproduce the look. Remove `theme` to follow the host page instead, or keep the colours and set `frame={false}` to drop the painted background.

```tsx
import { Headline } from "insightcharts";

<Headline
  theme="dusk"
  size="page"
  align="center"
  title="Household energy bills in January 2025 were one third higher than before the price shock three years earlier"
  deck="Bills have fallen more slowly than forecast."
  byline="By the data desk"
  date="2025-01-09"
/>
```

Put the element in the `return` of a component. The same thing as a JSON spec, rendered with `<Insight spec={spec} />` (`import { Insight } from "insightcharts"`):

```json
{
  "theme": "dusk",
  "size": "page",
  "align": "center",
  "title": "Household energy bills in January 2025 were one third higher than before the price shock three years earlier",
  "deck": "Bills have fallen more slowly than forecast.",
  "byline": "By the data desk",
  "date": "2025-01-09",
  "type": "headline"
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` (required) | `string` |  | One fact with its number, as a plain sentence. Wraps balanced. |
| `kicker` | `string` |  | Small label above the title: section, series or topic. Sentence case. |
| `deck` | `string` |  | One-sentence standfirst. |
| `byline` | `string` |  | Author line, shown as written, e.g. "By Ana Ruiz". |
| `date` | `string` |  | ISO dates are formatted for the locale and wrapped in `<time>`; other strings are shown as written. |
| `size` | `"page" \| "section" \| "card"` | `"section"` | Type scale. Titles step down automatically in narrow containers. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` |  | Heading level. Defaults to 1 (page), 2 (section), 3 (card). |
| `align` | `"left" \| "center"` | `"left"` | Text alignment. |
| `children` | `ReactNode` |  | Extra content under the byline. |
| `frame` | `boolean` |  | Paint a named theme's background behind the block, with padding and rounded corners. On by default for a named theme with its own surface; `false` turns it off. |

This is an HTML component. It takes only the props above. It does not take the common chart props (`data`, `highlight`, `annotations` and so on) unless they are listed.

## Composition

- Built from: nothing. It is a primitive.
- Used by: `hero-figure` (molecule), `section` (molecule), `comparison-brief` (template), `data-explorer` (template), `executive-brief` (template), `explainer` (template), `report-page` (template), `scorecard` (template), `timeline-story` (template), `visual-essay` (template)

## Rules for this form

- The text follows the writing rules: plain statements, real numbers, no figures of speech.
- Write `title` as one plain statement of fact with its number and its period, in one clause ("Monthly churn fell from 4.2% to 2.1% in 2024"), or as a plain label ("Monthly churn, 2024"). No metaphors, no dramatic verbs, no second half joined with a comma, "and" or a dash.

## Accessibility

- The component renders as HTML text in reading order, so it needs no alt text of its own.
- Set `level` to the heading level that fits the page outline.

## Verify

- [ ] The project typechecks (`npx tsc --noEmit`). Props are typed, so a misspelt prop is an error in JSX.
- [ ] A JSON spec validates against https://insightcharts.dev/schema/insight-spec.json. Unknown props fail.
- [ ] It renders in a browser at desktop width and at about 380px wide with no clipped or overlapping text.
- [ ] It reads in light and in dark mode.
- [ ] The title is one clause that states one fact with its number and period, or it is a plain label.
- [ ] Every number in the text can be found in the data or computed from it.
- [ ] No example data or example text is left in place.

## Reference

- Instructions for the component without this example: https://insightcharts.dev/agents/atoms/headline.md
- Component reference with every example: https://insightcharts.dev/llms/headline.md
- Registry item: https://insightcharts.dev/r/headline.json
- Source: https://github.com/insightcharts/insightcharts/blob/main/packages/insightcharts/src/atoms/headline.tsx
- How to choose a different atom: https://insightcharts.dev/agents/atoms.md
- This page: https://insightcharts.dev/atoms/headline#example-centered-page-long-title
- These instructions as plain text: https://insightcharts.dev/agents/atoms/headline/centered-page-long-title.md
- Instructions for one component: https://insightcharts.dev/agents/<atoms|molecules|templates>/<name>.md
- Every guide, component and prompt: https://insightcharts.dev/llms.txt
- JSON Schema for specs: https://insightcharts.dev/schema/insight-spec.json
- Component manifest: https://insightcharts.dev/schema/manifest.json
- Registry catalogue: https://insightcharts.dev/r/registry.json
