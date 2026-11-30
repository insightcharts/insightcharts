import { createRoot, type Root } from "react-dom/client";
import { InsightProvider, type InsightProviderProps } from "./core/provider";
import type { InsightSpec } from "./core/spec";
import { Insight } from "./insight";

/** Defaults for everything a mount renders: the same options as `InsightProvider`. */
export type MountOptions = Omit<InsightProviderProps, "children">;

export interface MountHandle {
  /** Render a new spec, and optionally new options, into the same element. */
  update(spec: InsightSpec, options?: MountOptions): void;
  /** Remove the component and release the element. */
  unmount(): void;
}

/**
 * Render any component from a JSON spec into a DOM element, with no JSX. This is the entry
 * point for pages that have no React code of their own: a static HTML file, a server
 * template, an embed.
 *
 * `target` is an element or a CSS selector. The element's contents are replaced.
 */
export function mount(target: Element | string, spec: InsightSpec, options: MountOptions = {}): MountHandle {
  const element = typeof target === "string" ? document.querySelector(target) : target;
  if (!element) throw new Error(`InsightCharts.mount: no element matches ${JSON.stringify(target)}`);
  const root: Root = createRoot(element);
  let current = options;
  const render = (next: InsightSpec) =>
    root.render(
      <InsightProvider {...current}>
        <Insight spec={next} />
      </InsightProvider>,
    );
  render(spec);
  return {
    update(next, nextOptions) {
      if (nextOptions) current = nextOptions;
      render(next);
    },
    unmount() {
      root.unmount();
    },
  };
}

const SELECTOR = 'script[type="application/json"][data-insight]';

/**
 * Mount every `<script type="application/json" data-insight>` block under `scope`. Each
 * block holds one spec. The component renders into the element named by `data-target` (a
 * CSS selector), or into a new `<div>` placed straight after the block. `data-theme` and
 * `data-mode` set the theme name and colour mode.
 *
 * A block is mounted once, so the function is safe to call again after adding blocks.
 * A block that fails is reported with `console.error` and the rest still mount.
 */
export function mountAll(scope: ParentNode = document): MountHandle[] {
  const handles: MountHandle[] = [];
  for (const block of Array.from(scope.querySelectorAll<HTMLScriptElement>(SELECTOR))) {
    if (block.dataset.insightMounted) continue;
    try {
      let spec = JSON.parse(block.textContent ?? "") as InsightSpec;
      // A theme named on the block goes on the component itself, so it paints its ground.
      if (block.dataset.theme && (spec as { theme?: unknown }).theme === undefined) spec = { ...spec, theme: block.dataset.theme } as InsightSpec;
      let element: Element | null;
      if (block.dataset.target) {
        element = document.querySelector(block.dataset.target);
        if (!element) throw new Error(`no element matches data-target ${JSON.stringify(block.dataset.target)}`);
      } else {
        element = document.createElement("div");
        element.setAttribute("data-insight-root", "");
        block.after(element);
      }
      const options: MountOptions = {};
      if (block.dataset.mode) options.mode = block.dataset.mode as MountOptions["mode"];
      handles.push(mount(element, spec, options));
      block.dataset.insightMounted = "true";
    } catch (error) {
      console.error("InsightCharts.mountAll: could not mount a data-insight block.", error, block);
    }
  }
  return handles;
}
