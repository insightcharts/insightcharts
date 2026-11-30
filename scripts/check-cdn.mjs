// Checks the single-file bundles after a build: they exist, carry the package version,
// stay under a size budget, and can be pasted inside a <script> element.
// Usage: node scripts/check-cdn.mjs
import { readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";

const pkgDir = new URL("../packages/insightcharts/", import.meta.url);
const { version, unpkg, jsdelivr } = JSON.parse(readFileSync(new URL("package.json", pkgDir), "utf8"));
// Minified bytes. A bundle that grows past its budget fails the build so the growth is a decision.
const budgets = { "insightcharts.js": 2_100_000, "insightcharts.standalone.js": 2_400_000, "insightcharts.standalone.mjs": 2_400_000 };
const problems = [];

for (const [name, budget] of Object.entries(budgets)) {
  const url = new URL(`dist/cdn/${name}`, pkgDir);
  let source;
  try {
    source = readFileSync(url, "utf8");
  } catch {
    problems.push(`${name}: missing. Run pnpm --filter insightcharts build.`);
    continue;
  }
  const bytes = statSync(url).size;
  const gz = gzipSync(source).length;
  if (!source.startsWith(`/*! InsightCharts ${version} `)) problems.push(`${name}: banner does not name version ${version}`);
  if (!source.includes(`"${version}"`)) problems.push(`${name}: the version export is not ${version}`);
  if (/<\/script/i.test(source)) problems.push(`${name}: contains "</script", so it cannot be inlined in an HTML file`);
  if (bytes > budget) problems.push(`${name}: ${bytes} bytes is over the budget of ${budget}`);
  if (name === "insightcharts.js" && !/from\s*["']react["']/.test(source)) problems.push(`${name}: React should be an import, not bundled`);
  if (name !== "insightcharts.js" && /from\s*["']react(-dom)?(\/[a-z-]+)?["']/.test(source)) problems.push(`${name}: still imports React; it should be bundled`);
  console.log(`cdn: ${name}  ${(bytes / 1e6).toFixed(2)} MB  ${(gz / 1e3).toFixed(0)} kB gzip`);
}
for (const [field, value] of Object.entries({ unpkg, jsdelivr })) {
  if (value !== "./dist/cdn/insightcharts.standalone.js") problems.push(`package.json "${field}" should point at the standalone bundle`);
}
if (problems.length) {
  console.error(`cdn check failed:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log("cdn: ok");
