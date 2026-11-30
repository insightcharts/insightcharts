// Entry point of the single-file ESM bundle (dist/cdn/insightcharts.js): the whole library
// with ECharts included. React is left as an import, for pages that load it once through
// an import map.
declare const __IC_VERSION__: string;

export * from "./index";
/** The package version this bundle was built from. */
export const version: string = __IC_VERSION__;
