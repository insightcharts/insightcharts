# Render InsightCharts from a script tag with no bundler

These are instructions for an AI coding agent (Claude Code, Cursor, Codex or similar) working in the user's project. Library: InsightCharts, a React chart library for infographics and data stories, built on Apache ECharts 6. Package: `insightcharts` version 0.2.0 on npm. Peer dependencies: `echarts` >=6.0.0, `react` >=18, `react-dom` >=18. A page with no bundler loads one script instead: `https://unpkg.com/insightcharts@0.2.0` defines the global `InsightCharts`, with React and ECharts inside.

Goal: A page with no build step loads the standalone script and draws the user's data from a JSON spec, with a title that states one fact and a source.

Draw the user's data on a page that has no bundler: a static HTML page, a template rendered by a Go, Rust, Python or other backend, or one self-contained HTML file. If the user has not given you the data and the one fact to show, ask for both before writing code.

## When to use this path

| The project | Use |
|---|---|
| A React project with a bundler (Vite, Next.js) | The npm package: `https://insightcharts.dev/agents/docs/installation.md`. Do not use this page. |
| A static page or a site with no `package.json` | `insightcharts.standalone.js` in a `<script src>` tag |
| A backend that renders HTML: Go, Rust, Python, PHP, Ruby | The same script tag. The template prints the spec as JSON. |
| One HTML file that must work with no network | The same file pasted into an inline `<script>` |
| A page that already loads React through an import map | `insightcharts.js` as an ES module |

Install nothing from npm for the script-tag path. Do not add React to the page. The standalone file has its own copy.

## The files

| File | Contents | Size |
|---|---|---|
| `https://unpkg.com/insightcharts@0.2.0` | `insightcharts.standalone.js`: the whole library, React and ECharts. Defines the global `InsightCharts`. | 2.13 MB, 730 kB gzipped |
| `https://unpkg.com/insightcharts@0.2.0/dist/cdn/insightcharts.standalone.mjs` | The same as an ES module. | 2.13 MB, 729 kB gzipped |
| `https://unpkg.com/insightcharts@0.2.0/dist/cdn/insightcharts.js` | An ES module with ECharts inside. It imports `react`, `react/jsx-runtime`, `react-dom` and `react-dom/client`, so the page needs an import map with those four entries. | 1.90 MB, 659 kB gzipped |

`https://cdn.jsdelivr.net/npm/insightcharts@0.2.0` serves the same standalone file. Keep the exact version in the URL.

## Steps

1. Choose the component and write the spec: an object with `type` set to the component's kebab-case name plus its props. The decision table is at https://insightcharts.dev/agents/docs/agents/choosing.md and each component's props are at `https://insightcharts.dev/agents/<atoms|molecules|templates>/<name>.md`. Validate the spec against https://insightcharts.dev/schema/insight-spec.json.
2. Put the spec in the page as a block, or mount it from code (both are below).
3. Add the script tag after the blocks, or in the `<head>`.
4. Open the page in a browser and run the checks under "Verify".

## Write a spec in the page

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Renewable electricity, 2023</title>
  </head>
  <body style="font-family: system-ui, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px">
    <script type="application/json" data-insight>
      {
        "type": "bar-chart",
        "data": [
          { "country": "Norway", "share": 98 },
          { "country": "Brazil", "share": 89 },
          { "country": "Canada", "share": 68 }
        ],
        "x": "country",
        "y": "share",
        "format": "{value}%",
        "highlight": "Norway",
        "title": "Renewables supplied 98% of Norway's electricity in 2023",
        "subtitle": "Share of electricity generation from renewables, 2023",
        "source": "Name the source here"
      }
    </script>
    <script src="https://unpkg.com/insightcharts@0.2.0"></script>
  </body>
</html>
```

The script mounts every `<script type="application/json" data-insight>` block when it loads. Each block holds one spec.

| Attribute on the block | Effect |
|---|---|
| `data-insight` | Marks the block. Required. |
| `data-target` | A CSS selector. The component renders into that element. Without it the component renders into a new `<div data-insight-root>` placed after the block. |
| `data-theme` | A theme name: `insight`, `shadcn`, `editorial`, `ledger`, `mono`, `earth`, `science`, `poster`, or a poster theme. It is used when the spec has no `theme`. |
| `data-mode` | `light`, `dark`, `system` or `auto`. The default is `auto`, which follows the page. |

A block that fails to mount is reported with `console.error`. The other blocks still mount.

## Mount from code

```html
<div id="chart"></div>
<script src="https://unpkg.com/insightcharts@0.2.0"></script>
<script>
  const chart = InsightCharts.mount("#chart", {
    type: "line-chart",
    data: [
      { month: "2024-01", churn: 4.2 },
      { month: "2024-04", churn: 3.4 },
      { month: "2024-08", churn: 2.6 },
      { month: "2024-12", churn: 2.1 },
    ],
    x: "month",
    y: "churn",
    format: "{value}%",
    title: "Monthly churn fell from 4.2% to 2.1% in 2024",
    source: "Name the source here",
  });
  // chart.update(nextSpec) renders a new spec in the same element. chart.unmount() removes it.
</script>
```

| Call | Effect |
|---|---|
| `InsightCharts.mount(target, spec, options?)` | Renders the spec into an element or a CSS selector and replaces the element's contents. Returns `{ update, unmount }`. Throws when a selector matches nothing. |
| `handle.update(spec, options?)` | Renders a new spec. The options stay unless new ones are passed. |
| `handle.unmount()` | Removes the component. |
| `InsightCharts.mountAll(scope?)` | Mounts every block under `scope` (default: the document) that is not mounted yet. Returns the handles. Call it after you add blocks to the page. |
| `InsightCharts.version` | The version of the loaded file. |

`options` takes `theme`, `mode`, `locale`, `renderer`, `animate`, `exportable` and `lazy`. Add `data-insight-manual` to `<html>` to stop the automatic mount, then call `mountAll` yourself.

`mount` and `mountAll` are also exported from the npm package: `import { mount, mountAll } from "insightcharts"`.

## Themes and dark mode

- Set `"theme": "ledger"` in the spec, or `data-theme="ledger"` on the block. A named theme with its own surface paints that surface behind the component.
- The colour mode follows the page by default: a `dark` class on an ancestor, or a dark background behind the chart. Fix it with `data-mode="dark"` or `{ mode: "dark" }` in the options.
- The default theme paints no background. Fix the mode to dark only on a dark page or with a named theme.
- Do not set a colour per series. Use `highlight`.

## Data

- Inline rows in the spec work everywhere, including a page opened from `file://`.
- `"data": "/data/sales.csv"` or `{ "url": "/api/sales", "path": "rows" }` is fetched by the browser. A URL on another origin needs CORS headers. A `file://` page cannot fetch.
- `transform` reshapes rows with JSON steps such as `filter`, `aggregate`, `sort` and `top`.

## Print the spec from a backend

The server builds the spec as a map or dictionary and prints it as JSON inside the block. Write `<` as `<` in that JSON, so a string that contains `</script>` cannot end the block. Do not HTML-escape the JSON. The browser does not decode entities inside a `<script>` element.

Python with Flask or Jinja. The `tojson` filter escapes `<`, `>`, `&` and `'`:

```html
<script type="application/json" data-insight>{{ spec | tojson }}</script>
<script src="https://unpkg.com/insightcharts@0.2.0"></script>
```

Go with `html/template`. Pass the map or struct, not a JSON string. The package encodes it as JSON and escapes `<`, `>` and `&` inside a `<script type="application/json">` element. Do not use `text/template`:

```go
var page = template.Must(template.New("report").Parse(`<script type="application/json" data-insight>{{.Spec}}</script>
<script src="https://unpkg.com/insightcharts@0.2.0"></script>`))

func report(w http.ResponseWriter, r *http.Request) {
	spec := map[string]any{"type": "bar-chart", "data": rows, "x": "country", "y": "share", "title": title}
	page.Execute(w, map[string]any{"Spec": spec})
}
```

Rust with `serde_json` (for example in an Axum handler that returns `Html<String>`). `serde_json` does not escape `<`, so replace it:

```rust
fn json_for_script(value: &serde_json::Value) -> String {
    value.to_string().replace('<', "\\u003c")
}
```

In any other language: serialise to JSON, then replace every `<` with the six characters `<`.

## One self-contained HTML file

The standalone file contains no `</script` sequence, so it can be pasted inside a `<script>` element.

1. Write the page with the `<script src="https://unpkg.com/insightcharts@0.2.0"></script>` tag and inline data.
2. Get the file: `npm install insightcharts@0.2.0` puts it at `node_modules/insightcharts/dist/cdn/insightcharts.standalone.js`. Or download `https://unpkg.com/insightcharts@0.2.0/dist/cdn/insightcharts.standalone.js`.
3. Replace the tag with `<script>`, the file's contents and `</script>`. In Node use a replacer function, because the file contains `$`:

```js
// node inline.mjs page.html report.html
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const [input, output] = process.argv.slice(2);
const bundle = readFileSync(createRequire(import.meta.url).resolve("insightcharts/cdn/insightcharts.standalone.js"), "utf8");
const tag = /<script src="https:\/\/(?:unpkg\.com|cdn\.jsdelivr\.net\/npm)\/insightcharts[^"]*"><\/script>/;
const html = readFileSync(input, "utf8");
if (!tag.test(html)) throw new Error(`${input} has no InsightCharts script tag`);
writeFileSync(output, html.replace(tag, () => `<script>\n${bundle}\n</script>`));
```

4. Keep `<meta charset="utf-8" />` in the `<head>`. The result is about 2.1 MB.

Where a host allows only inline scripts, use this same file. Keep the data inline. The host must allow inline styles, because the library adds one `<style>` element and sets `style` attributes. Do not use the two module files there.

## Verify

1. Open the page in a browser. The chart draws with its title and source line.
2. The browser console has no error. `InsightCharts.mountAll: could not mount a data-insight block` means the JSON in a block is invalid or its `data-target` matches nothing.
3. A message in the page that lists component names means `type` is not a component.
4. Check at desktop width and at about 380px wide. No label is clipped or overlapping.
5. Every number in the title can be computed from the data.
6. For a single file: disconnect from the network and open the file again.

## Common mistakes

- Installing the npm package in a project that has no bundler, or adding a React script tag beside the standalone file.
- Rendering a component from the standalone file with a second copy of React. Use `InsightCharts.mount`, or `InsightCharts.React` and `InsightCharts.createRoot`.
- Writing a URL with no version, or a version that is not 0.2.0.
- HTML-escaping the JSON in a block, or printing a JSON string through Go's `html/template`.
- Leaving `<` unescaped in JSON printed by a backend.
- Putting a function in a `data-insight` block. A block is JSON. Pass callbacks such as `onSelect` in a spec given to `InsightCharts.mount` from code.
- Loading `insightcharts.js` without an import map for React.
- Using a `data` URL in a page opened from `file://`.

## Reference

- The long guide on this topic: https://insightcharts.dev/llms/guides/cdn.md
- This page: https://insightcharts.dev/docs/cdn
- These instructions as plain text: https://insightcharts.dev/agents/docs/cdn.md
- Instructions for one component: https://insightcharts.dev/agents/<atoms|molecules|templates>/<name>.md
- Every guide, component and prompt: https://insightcharts.dev/llms.txt
- JSON Schema for specs: https://insightcharts.dev/schema/insight-spec.json
- Component manifest: https://insightcharts.dev/schema/manifest.json
- Registry catalogue: https://insightcharts.dev/r/registry.json
- Source: https://github.com/insightcharts/insightcharts
