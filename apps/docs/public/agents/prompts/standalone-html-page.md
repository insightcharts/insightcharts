# Build a standalone HTML page with InsightCharts

These are instructions for an AI coding agent (Claude Code, Cursor, Codex or similar) working in the user's project. Library: InsightCharts, a React chart library for infographics and data stories, built on Apache ECharts 6. Package: `insightcharts` version 0.2.0 on npm. Peer dependencies: `echarts` >=6.0.0, `react` >=18, `react-dom` >=18. A page with no bundler loads one script instead: `https://unpkg.com/insightcharts@0.2.0` defines the global `InsightCharts`, with React and ECharts inside.

Fill in these lines, then follow the steps.

```text
Data: <the rows, or the path or URL of the file>
Fact to show: <one sentence, or leave blank and propose one from the data>
Where it runs: <a static page | a template in Flask, Go, Rust or another backend | one self-contained file>
Source of the data: <name of the source>
Output file: <for example report.html or templates/report.html>
```

## Before you start

1. Do not install anything from npm and do not add React to the page. The standalone script has React and ECharts inside (2.13 MB, 730 kB gzipped).
2. If the project is a React app with a bundler (Vite, Next.js), stop and use the npm package instead: `https://insightcharts.dev/agents/docs/installation.md`.
3. Read the data. List the columns, their units and the period covered.

## Steps

1. Decide the fact. If "Fact to show" is blank, compute two or three candidate facts from the rows, each with its number and period, and ask the user to pick one.
2. Choose the form from the job of the data.
   - A ranking or a comparison of categories: `bar-chart`.
   - A change over time with five or more points: `line-chart`.
   - One number: `big-number`.
   - Two to five key numbers in a row: `stat-row`.
   - A one-page summary: `executive-brief`.
   For any other job, read `https://insightcharts.dev/agents/docs/agents/choosing.md`.
3. Fetch the instructions for the chosen component at `https://insightcharts.dev/agents/<atoms|molecules|templates>/<name>.md` and use only the props it lists.
4. Write each chart as a JSON spec: `type` is the component's kebab-case name and the other keys are its props. Field props (`x`, `y`, `series`) are column names as strings.
5. Write the text.
   - `title`: the fact, in one clause, with its number and period. No metaphor, no dramatic verb, no second half after a comma or a dash.
   - `subtitle`: the measure, the unit, the population and the period.
   - `source`: the source named above.
6. Set `highlight` to the entity the title names. Do not set a colour per series.
7. Write the page. Put each spec in a `<script type="application/json" data-insight>` block where the chart should appear, and one script tag after the blocks. The script mounts every block when it loads.
8. Put the rows inline in the spec. Use a `data` URL only when the page is served over HTTP and the URL is on the same origin or sends CORS headers.
9. For a backend template, build the spec as a map or dictionary on the server and print it as JSON inside the block, with `<` written as `<`.
   - Flask or Jinja: `{{ spec | tojson }}`.
   - Go `html/template`: `{{.Spec}}` with the map or struct as the value. Do not pass a JSON string and do not use `text/template`.
   - Rust `serde_json`: `value.to_string().replace('<', "\\u003c")`.
10. For one self-contained file, replace the script tag with an inline `<script>` that holds the contents of `https://unpkg.com/insightcharts@0.2.0/dist/cdn/insightcharts.standalone.js`. The steps and a Node script are in `https://insightcharts.dev/agents/docs/cdn.md`.
11. To change a chart after the page loads, mount it from code instead of a block: `const chart = InsightCharts.mount("#chart", spec)`, then `chart.update(nextSpec)` and `chart.unmount()`.

## Example of the result

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Renewable electricity generation, 2024</title>
  </head>
  <body style="font-family: system-ui, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px">
    <script type="application/json" data-insight>
      {
        "type": "stat-row",
        "items": [
          { "label": "Hydro generation, 2024", "value": 3900, "format": "{value} TWh" },
          { "label": "Wind generation, 2024", "value": 2600, "format": "{value} TWh" },
          { "label": "Solar generation, 2024", "value": 2000, "format": "{value} TWh" }
        ]
      }
    </script>
    <script type="application/json" data-insight data-theme="editorial">
      {
        "type": "bar-chart",
        "data": [
          { "source": "Hydro", "twh": 3900 },
          { "source": "Wind", "twh": 2600 },
          { "source": "Solar", "twh": 2000 }
        ],
        "x": "source",
        "y": "twh",
        "format": "compact",
        "highlight": "Hydro",
        "title": "Hydro generated 3,900 TWh in 2024",
        "subtitle": "Renewable electricity generation by source, TWh, 2024",
        "source": "Name the source here"
      }
    </script>
    <script src="https://unpkg.com/insightcharts@0.2.0"></script>
  </body>
</html>
```

## Verify

- The page opens in a browser and every chart draws with its title and source line.
- The console has no error and no "could not mount a data-insight block" message.
- No message in the page lists component names. That message means a `type` is wrong.
- The number in each title matches the rows.
- No label is clipped or overlapping at desktop width and at about 380 pixels wide.
- The script URL has the version 0.2.0 in it.
- A single-file page still draws its charts with the network disconnected.

## Reference

- These instructions as plain text: https://insightcharts.dev/agents/prompts/standalone-html-page.md
- Instructions for one component: https://insightcharts.dev/agents/<atoms|molecules|templates>/<name>.md
- Every guide, component and prompt: https://insightcharts.dev/llms.txt
- JSON Schema for specs: https://insightcharts.dev/schema/insight-spec.json
- Component manifest: https://insightcharts.dev/schema/manifest.json
- Registry catalogue: https://insightcharts.dev/r/registry.json
- Source: https://github.com/insightcharts/insightcharts
