"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useInspect } from "./InspectProvider";
import { pageName } from "./pages";

interface Info {
  name: string;
  tag: string;
  w: number;
  h: number;
  x: number;
  y: number;
  font: string;
  size: number;
  weight: string;
  color: string;
  css: [string, string][];
}

const toHex = (color: string) => {
  const m = color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  return m ? "#" + m.slice(1, 4).map((v) => (+v).toString(16).padStart(2, "0")).join("") : color;
};

// next/font names families like "GeistSans"; show them the way a designer would.
const fontName = (family: string) =>
  (family.split(",")[0] ?? "").replace(/["']/g, "").replace(/^GeistSans$/, "Geist").replace(/^GeistMono$/, "Geist Mono").replace(/^GeistPixel.*/, "Geist Pixel");

function read(el: HTMLElement, board: HTMLElement, name: string): Info {
  const b = board.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  // Type values come from the first piece of text inside the layer.
  const text = el === board ? el : el.matches("p, h1, h2, h3, span, b") ? el : (el.querySelector<HTMLElement>("h1, h2, h3, p, b, span") ?? el);
  const t = getComputedStyle(text);
  const s = getComputedStyle(el);
  const css: [string, string][] = [["display", s.display]];
  if (s.display.includes("grid") && s.gridTemplateColumns !== "none") css.push(["grid-template-columns", s.gridTemplateColumns.split(" ").length + " cols"]);
  if (s.gap !== "normal" && s.gap !== "0px") css.push(["gap", s.gap]);
  if (s.paddingTop !== "0px" || s.paddingLeft !== "0px") css.push(["padding", `${s.paddingTop} ${s.paddingLeft}`]);
  css.push(["font-size", t.fontSize]);
  return {
    name,
    tag: el.tagName.toLowerCase(),
    w: Math.round(r.width),
    h: Math.round(r.height),
    x: Math.round(r.left - b.left),
    y: Math.round(r.top - b.top),
    font: fontName(t.fontFamily),
    size: parseFloat(t.fontSize),
    weight: t.fontWeight,
    color: toHex(t.color),
    css,
  };
}

/** A read-only field; its value flashes the accent when it changes. */
function Field({ label, value }: { label?: string; value: string | number }) {
  return (
    <div className="flex h-7 items-center gap-2 overflow-hidden whitespace-nowrap rounded-md bg-canvas-raised px-2 font-mono text-[11px]">
      {label && <span className="text-ink-3">{label}</span>}
      <b key={value} className="value-flash truncate font-normal text-ink">
        {value}
      </b>
    </div>
  );
}

/** Right panel: real measured values for the hovered layer, or for the whole board. */
export function InspectPanel() {
  const pathname = usePathname();
  const { board, target } = useInspect();
  const [info, setInfo] = useState<Info | null>(null);

  // A passive effect: the board's ref is attached after this panel's layout effects run.
  useEffect(() => {
    const root = board.current;
    if (!root) return;
    const el = target ?? root;
    const update = () => setInfo(read(el, root, target ? (el.dataset.layer ?? "") : pageName(pathname)));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [board, target, pathname]);

  return (
    <aside aria-hidden="true" className="inspect-panel fixed bottom-0 right-0 top-11 z-30 hidden w-60 overflow-y-auto border-l border-edge bg-canvas [scrollbar-width:none] min-[1200px]:block">
      <h2 className="px-4 pb-1.5 pt-3 text-[11px] font-medium text-ink-2">Inspect</h2>
      {info && (
        <div className="grid gap-4 px-4 pb-4">
          <div className="flex items-baseline justify-between gap-2">
            <b className="truncate text-[13px] font-medium">{info.name}</b>
            <span className="font-mono text-[11px] text-ink-3">{target ? (target.dataset.kind === "component" ? "component" : info.tag) : "frame"}</span>
          </div>
          <section className="grid gap-1.5">
            <h3 className="text-[11px] text-ink-3">Layout</h3>
            <div className="grid grid-cols-2 gap-1.5">
              <Field label="W" value={info.w} />
              <Field label="H" value={info.h} />
              <Field label="X" value={info.x} />
              <Field label="Y" value={info.y} />
            </div>
          </section>
          <section className="grid gap-1.5">
            <h3 className="text-[11px] text-ink-3">Type</h3>
            <Field value={info.font} />
            <div className="grid grid-cols-2 gap-1.5">
              <Field label="Size" value={info.size} />
              <Field label="Weight" value={info.weight} />
            </div>
          </section>
          <section className="grid gap-1.5">
            <h3 className="text-[11px] text-ink-3">Fill</h3>
            <div className="flex h-7 items-center gap-2 rounded-md bg-canvas-raised px-2 font-mono text-[11px]">
              <span className="size-3 shrink-0 rounded-[3px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]" style={{ background: info.color }} />
              <b key={info.color} className="value-flash font-normal">{info.color}</b>
            </div>
          </section>
          <section className="grid gap-1.5">
            <h3 className="text-[11px] text-ink-3">CSS</h3>
            <pre className="m-0 whitespace-pre-wrap rounded-md bg-canvas-raised p-2 font-mono text-[11px] leading-[1.7] text-ink-2">
              <span className="text-accent">{info.tag}</span> {"{"}
              {info.css.map(([k, v]) => `\n  ${k}: ${v};`).join("")}
              {"\n}"}
            </pre>
          </section>
        </div>
      )}
    </aside>
  );
}
