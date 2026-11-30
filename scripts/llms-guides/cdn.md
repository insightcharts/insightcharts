---
title: Use from a CDN
description: One script tag for pages with no bundler. mount, mountAll, data-insight blocks, backend templates in Python, Go and Rust, and one self-contained HTML file.
order: 1.5
skill: cdn.md
---
The npm package includes three single-file bundles in `dist/cdn/`. unpkg and jsDelivr serve them. A page that loads one can render any component from a JSON spec with no bundler and no React code of its own.

## When to use which

| The project | Use |
|---|---|
| A React project with a bundler (Vite, Next.js) | The npm package with named imports: `npm install insightcharts echarts`. Not the CDN files. |
| A static HTML page, or a site with no `package.json` | `insightcharts.standalone.js` in a `<script src>` tag |
| A backend that renders HTML: Go, Rust, Python, PHP, Ruby | The same script tag. The template prints a spec as JSON. |
| One HTML file that must work with no network | The same file pasted into an inline `<script>` |
| Module code with no global | `insightcharts.standalone.mjs` |
| A page that already loads React through an import map | `insightcharts.js` |

## Files, URLs and sizes

| File | Contents | Size | Gzipped |
|---|---|---|---|
| `insightcharts.standalone.js` | The whole library with React and ECharts. A script tag defines the global `InsightCharts`. | 2.13 MB | 730 kB |
| `insightcharts.standalone.mjs` | The same as an ES module. | 2.13 MB | 729 kB |
| `insightcharts.js` | An ES module with ECharts inside. It imports `react`, `react/jsx-runtime`, `react-dom` and `react-dom/client`. | 1.90 MB | 659 kB |

- `https://unpkg.com/insightcharts@0.2.0` and `https://cdn.jsdelivr.net/npm/insightcharts@0.2.0` serve `insightcharts.standalone.js`.
- Any file by name: `https://unpkg.com/insightcharts@0.2.0/dist/cdn/<file>` or `https://cdn.jsdelivr.net/npm/insightcharts@0.2.0/dist/cdn/<file>`.
- Keep the exact version in the URL. A minor version before 1.0.0 may change an API.
- In a project that has the package installed, `insightcharts/standalone`, `insightcharts/cdn` and `insightcharts/cdn/<file>` resolve to the same files.

Each file contains every component. With a bundler, a build that imports one `BarChart` adds about 680 kB minified beyond React, so prefer the npm package where there is a bundler. React 19 has no script-tag build, which is why the standalone files include React.

The global `InsightCharts` has every export of the library (`BarChart`, `Insight`, `themes`, `loadData` and the rest) plus `mount`, `mountAll`, `version`, `React` and `createRoot`.

## A page with one script tag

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
        "source": "Illustrative figures"
      }
    </script>
    <script src="https://unpkg.com/insightcharts@0.2.0"></script>
  </body>
</html>
```

The standalone script mounts every `<script type="application/json" data-insight>` block when it loads, or when the document has finished parsing if the script is in the `<head>`. Each block holds one spec.

| Attribute on the block | Effect |
|---|---|
| `data-insight` | Marks the block as a spec. Required. |
| `data-target` | A CSS selector. The component renders into that element. With no `data-target` it renders into a new `<div data-insight-root>` placed after the block. |
| `data-theme` | A theme name. It is put on the component when the spec has no `theme`, so a named theme paints its surface. |
| `data-mode` | `light`, `dark`, `system` or `auto` (the default, which follows the page). |

A block that cannot be mounted is reported with `console.error` and the other blocks still mount. An unknown `type` renders a message in the page that lists the valid names.

## mount, update, unmount

```html
<div id="chart"></div>
<script src="https://unpkg.com/insightcharts@0.2.0"></script>
<script>
  const chart = InsightCharts.mount("#chart", spec, { locale: "en-GB" });
  chart.update(nextSpec);                    // a new spec in the same element
  chart.update(nextSpec, { mode: "dark" });  // new options too
  chart.unmount();                           // remove the component
</script>
```

- `mount(target, spec, options?)`: `target` is an element or a CSS selector. The element's contents are replaced. It throws when a selector matches no element.
- `options` takes the `InsightProvider` props: `theme`, `mode`, `renderer`, `locale`, `animate`, `exportable`, `lazy`.
- `update(spec, options?)` keeps the earlier options unless new ones are passed.
- A spec passed from code is a JavaScript object, so it can carry callbacks such as `onSelect`. A spec in a block is JSON and cannot.

## mountAll

`InsightCharts.mountAll(scope?)` mounts every block under `scope` (default: the document) and returns one handle per block it mounted. A block is mounted once, so call it again after adding blocks. Add `data-insight-manual` to `<html>` to stop the automatic mount when the script loads.

`mount` and `mountAll` are also exported from the npm package: `import { mount, mountAll } from "insightcharts"`.

## Themes and dark mode

- `"theme": "ledger"` in a spec, or `data-theme="ledger"` on a block, selects a named theme. A theme with its own surface paints it behind the component.
- `"theme": { "accent": "#b4237a" }` overrides single tokens.
- `{ theme: "editorial" }` in the mount options sets the theme for everything that call renders.
- The colour mode is `auto` by default: dark when an ancestor has the class `dark`, or when the background behind the chart is dark. `data-mode="dark"` on a block or `{ mode: "dark" }` in the options fixes it.
- The default theme paints no background. Fix the mode to dark only on a dark page or with a named theme.

## Data

- Inline rows in the spec need no second request and work in a page opened from `file://`.
- `"data": "/data/energy.csv"` or `{ "url": "/api/sales", "path": "rows" }` is fetched by the browser. CSV, TSV, JSON and NDJSON are read. A URL on another origin needs CORS headers. A `file://` page cannot fetch.
- `transform` reshapes rows with JSON steps. See the data guide.

## ES module with an import map

`insightcharts.js` leaves React as an import, so the page and the library share one copy. The import map needs four entries.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Orders, October 2025</title>
    <script type="importmap">
      {
        "imports": {
          "react": "https://esm.sh/react@19",
          "react/jsx-runtime": "https://esm.sh/react@19/jsx-runtime",
          "react-dom": "https://esm.sh/react-dom@19",
          "react-dom/client": "https://esm.sh/react-dom@19/client"
        }
      }
    </script>
  </head>
  <body style="font-family: system-ui, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px">
    <div id="root"></div>
    <script type="module">
      import { mount } from "https://unpkg.com/insightcharts@0.2.0/dist/cdn/insightcharts.js";

      mount("#root", {
        type: "stat-row",
        title: "Orders rose 12% in October to 24,900",
        items: [
          { label: "Orders", value: 24900, delta: 0.122, deltaLabel: "vs September" },
          { label: "Return rate", value: 0.114, format: "percent", delta: "+0.9 pts", deltaLabel: "vs September" },
        ],
        note: "Illustrative data",
      });
    </script>
  </body>
</html>
```

This file does not mount `data-insight` blocks by itself: import `mountAll` and call it. `insightcharts.standalone.mjs` needs no import map and mounts blocks when it is imported. A module script cannot be loaded from a `file://` page.

## Backend templates

A server in any language draws a chart by printing a spec as JSON into a `data-insight` block. The JSON must be safe inside a `<script>` element: write `<` as `\u003c`, so a string value that contains `</script>` cannot end the block. `JSON.parse` reads `\u003c` as `<`. Do not HTML-escape the JSON (`&quot;`), because the browser does not decode entities inside a `<script>` element.

### Python with Flask

Jinja's `tojson` filter writes `<`, `>`, `&` and `'` as `\u003c`, `\u003e`, `\u0026` and `\u0027` and marks the result as safe.

```python
from flask import Flask, render_template

app = Flask(__name__)


@app.get("/")
def report():
    rows = [
        {"country": "Norway", "share": 98},
        {"country": "Brazil", "share": 89},
        {"country": "Canada", "share": 68},
    ]
    spec = {
        "type": "bar-chart",
        "data": rows,
        "x": "country",
        "y": "share",
        "format": "{value}%",
        "highlight": "Norway",
        "title": "Renewables supplied 98% of Norway's electricity in 2023",
        "subtitle": "Share of electricity generation from renewables, 2023",
        "source": "Illustrative figures",
    }
    return render_template("report.html", spec=spec)
```

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Renewable electricity, 2023</title>
  </head>
  <body style="font-family: system-ui, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px">
    <script type="application/json" data-insight>{{ spec | tojson }}</script>
    <script src="https://unpkg.com/insightcharts@0.2.0"></script>
  </body>
</html>
```

### Go with html/template

Inside a `<script type="application/json">` element, `html/template` encodes a Go value as JSON and writes `<`, `>` and `&` as `\u003c`, `\u003e` and `\u0026`. Pass the map or struct itself. A string of JSON would be quoted as one JSON string. `text/template` escapes nothing.

```go
package main

import (
	"html/template"
	"log"
	"net/http"
)

var page = template.Must(template.New("report").Parse(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Renewable electricity, 2023</title>
  </head>
  <body style="font-family: system-ui, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px">
    <script type="application/json" data-insight>{{.Spec}}</script>
    <script src="https://unpkg.com/insightcharts@0.2.0"></script>
  </body>
</html>
`))

type row struct {
	Country string `json:"country"`
	Share   int    `json:"share"`
}

func report(w http.ResponseWriter, r *http.Request) {
	spec := map[string]any{
		"type":      "bar-chart",
		"data":      []row{{"Norway", 98}, {"Brazil", 89}, {"Canada", 68}},
		"x":         "country",
		"y":         "share",
		"format":    "{value}%",
		"highlight": "Norway",
		"title":     "Renewables supplied 98% of Norway's electricity in 2023",
		"subtitle":  "Share of electricity generation from renewables, 2023",
		"source":    "Illustrative figures",
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if err := page.Execute(w, map[string]any{"Spec": spec}); err != nil {
		log.Print(err)
	}
}

func main() {
	http.HandleFunc("/", report)
	log.Fatal(http.ListenAndServe("127.0.0.1:8080", nil))
}
```

### Rust with Axum

`serde_json` does not escape `<`, so replace it after serialising. In JSON a `<` can only occur inside a string, so the replacement is always valid.

```rust
use axum::{response::Html, routing::get, Router};
use serde_json::{json, Value};

/// JSON that is safe inside a <script> element: with no "<" left, "</script>" cannot end the block.
fn json_for_script(value: &Value) -> String {
    value.to_string().replace('<', "\\u003c")
}

async fn report() -> Html<String> {
    let spec = json!({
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
        "source": "Illustrative figures"
    });
    Html(format!(
        r#"<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Renewable electricity, 2023</title>
  </head>
  <body style="font-family: system-ui, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px">
    <script type="application/json" data-insight>{spec}</script>
    <script src="https://unpkg.com/insightcharts@0.2.0"></script>
  </body>
</html>
"#,
        spec = json_for_script(&spec)
    ))
}

#[tokio::main]
async fn main() {
    let app = Router::new().route("/", get(report));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:8080").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
```

Dependencies: `axum = "0.8"`, `serde_json = "1"`, `tokio = { version = "1", features = ["macros", "rt-multi-thread", "net"] }`. In a template engine such as Askama or Tera, print the result of `json_for_script` with the engine's `safe` filter.

### Any other language

Serialise the spec to JSON, replace every `<` with the six characters `\u003c`, and print the result unescaped inside the block.

## One self-contained HTML file

The standalone file contains no `</script` sequence, so it can be pasted inside a `<script>` element. The result is one HTML file of about 2.1 MB that draws its charts with no network connection.

1. Write the page with the CDN script tag and inline data.
2. `npm install insightcharts@0.2.0` puts the file at `node_modules/insightcharts/dist/cdn/insightcharts.standalone.js`.
3. Replace the tag with the file's contents:

```js
// Usage: node inline.mjs page.html report.html
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const [input, output] = process.argv.slice(2);
const require = createRequire(import.meta.url);
const bundle = readFileSync(require.resolve("insightcharts/cdn/insightcharts.standalone.js"), "utf8");
const tag = /<script src="https:\/\/(?:unpkg\.com|cdn\.jsdelivr\.net\/npm)\/insightcharts[^"]*"><\/script>/;
const html = readFileSync(input, "utf8");
if (!tag.test(html)) throw new Error(`${input} has no InsightCharts script tag`);
// A function, so that "$" in the bundle is not read as a replacement pattern.
writeFileSync(output, html.replace(tag, () => `<script>\n${bundle}\n</script>`));
```

```bash
node inline.mjs page.html report.html
```

Or split the page where the tag was and join the parts in a shell:

```bash
{ cat head.html; echo "<script>"; cat node_modules/insightcharts/dist/cdn/insightcharts.standalone.js; echo "</script>"; cat tail.html; } > report.html
```

Keep `<meta charset="utf-8" />` in the `<head>`.

## Where only inline scripts are allowed

Some hosts accept one HTML document and block every external script: a sandboxed preview, a content security policy with no script hosts, an HTML file opened from an email attachment.

1. Paste `insightcharts.standalone.js` into an inline `<script>`, as above. Do not use the two module files.
2. Put the data in the specs as inline rows.
3. The host must allow inline styles. The library adds one `<style>` element to the `<head>` and sets `style` attributes on its elements.
4. Use `data-insight` blocks, or call `InsightCharts.mount` from a second inline `<script>` placed after the first.

A page built this way draws its charts under the policy `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'`. A host can add limits of its own, such as a maximum file size, so test the file in the host you are writing for.

## The React inside the standalone file

The standalone file renders with its own copy of React, exposed as `InsightCharts.React` and `InsightCharts.createRoot`. To render a component with React code, use that copy:

```html
<script>
  const { React, createRoot, BigNumber } = InsightCharts;
  createRoot(document.querySelector("#chart")).render(React.createElement(BigNumber, { value: 412, label: "Open support tickets on 31 October 2025" }));
</script>
```

Do not render its components with a second copy of React on the page. If the page already has React, use `insightcharts.js` with an import map.

## Common mistakes

- Installing from npm in a project with no bundler, or loading the CDN file in a project that has one.
- A URL with no version.
- HTML-escaping the JSON in a block, or leaving `<` unescaped in JSON printed by a backend.
- Printing a JSON string through Go's `html/template`. Pass the value.
- A function in a `data-insight` block.
- `insightcharts.js` with no import map.
- A `data` URL in a page opened from `file://`.
