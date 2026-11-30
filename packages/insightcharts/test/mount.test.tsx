import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { mount, mountAll } from "../src/mount";

// React only flushes inside act() when this flag is set.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const spec = (label: string) => ({ type: "big-number", value: 42, label });

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

describe("mount", () => {
  it("renders a spec into an element, updates it and unmounts it", () => {
    const el = document.createElement("div");
    document.body.append(el);
    let handle!: ReturnType<typeof mount>;
    act(() => {
      handle = mount(el, spec("Open tickets"));
    });
    expect(el.textContent).toContain("Open tickets");
    expect(el.textContent).toContain("42");

    act(() => handle.update(spec("Closed tickets")));
    expect(el.textContent).toContain("Closed tickets");
    expect(el.textContent).not.toContain("Open tickets");

    act(() => handle.unmount());
    expect(el.textContent).toBe("");
  });

  it("accepts a CSS selector", () => {
    document.body.innerHTML = '<div id="here"></div>';
    act(() => {
      mount("#here", spec("By selector"));
    });
    expect(document.getElementById("here")!.textContent).toContain("By selector");
  });

  it("throws when the selector matches nothing", () => {
    expect(() => mount("#missing", spec("x"))).toThrow(/no element matches "#missing"/);
  });
});

describe("mountAll", () => {
  const block = (json: string, attrs = "") => `<script type="application/json" data-insight ${attrs}>${json}</script>`;

  it("mounts each block into a new element placed after it", () => {
    document.body.innerHTML = block(JSON.stringify(spec("First"))) + block(JSON.stringify(spec("Second")));
    let handles!: ReturnType<typeof mountAll>;
    act(() => {
      handles = mountAll();
    });
    expect(handles).toHaveLength(2);
    const roots = document.querySelectorAll("[data-insight-root]");
    expect(roots).toHaveLength(2);
    expect(roots[0].previousElementSibling?.tagName).toBe("SCRIPT");
    expect(roots[0].textContent).toContain("First");
    expect(roots[1].textContent).toContain("Second");
  });

  it("mounts into data-target and does not mount a block twice", () => {
    document.body.innerHTML = `<div id="slot"></div>${block(JSON.stringify(spec("Targeted")), 'data-target="#slot"')}`;
    act(() => {
      mountAll();
    });
    expect(document.getElementById("slot")!.textContent).toContain("Targeted");
    let again!: ReturnType<typeof mountAll>;
    act(() => {
      again = mountAll();
    });
    expect(again).toHaveLength(0);
  });

  it("reports a bad block and still mounts the others", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    document.body.innerHTML = block("{ not json") + block(JSON.stringify(spec("Still here")));
    let handles!: ReturnType<typeof mountAll>;
    act(() => {
      handles = mountAll();
    });
    expect(handles).toHaveLength(1);
    expect(error).toHaveBeenCalledTimes(1);
    expect(document.body.textContent).toContain("Still here");
  });

  it("ignores JSON scripts without data-insight", () => {
    document.body.innerHTML = `<script type="application/json">${JSON.stringify(spec("Not mine"))}</script>`;
    let handles!: ReturnType<typeof mountAll>;
    act(() => {
      handles = mountAll();
    });
    expect(handles).toHaveLength(0);
  });
});
