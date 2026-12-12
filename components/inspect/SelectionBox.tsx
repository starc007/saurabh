"use client";

import { useLayoutEffect, useState } from "react";
import { useInspect, type Layer } from "./InspectProvider";

interface Box {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Space between this layer and the one above it, when there is some. */
  gap: { top: number; size: number } | null;
}

function measure(el: HTMLElement, root: HTMLElement, layers: Layer[]): Box {
  const b = root.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const i = layers.findIndex((l) => l.el === el);
  const above = layers.slice(0, Math.max(i, 0)).reverse().find((l) => l.el.getBoundingClientRect().bottom <= r.top + 0.5);
  const aboveBottom = above?.el.getBoundingClientRect().bottom ?? 0;
  const size = Math.round(r.top - aboveBottom);
  return {
    name: el.dataset.layer ?? "",
    x: r.left - b.left,
    y: r.top - b.top,
    w: r.width,
    h: r.height,
    gap: above && size >= 4 && size < 200 ? { top: aboveBottom - b.top, size } : null,
  };
}

/** Keeps a box measured around `el`, and keeps the last one while it fades out so it doesn't jump. */
function useBox(el: HTMLElement | null) {
  const { board, layers, version } = useInspect();
  const [last, setLast] = useState<Box | null>(null);
  useLayoutEffect(() => {
    const root = board.current;
    if (!el || !root) return;
    const update = () => setLast(measure(el, root, layers));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [board, layers, el, version]);
  return { box: el ? last : null, shown: last };
}

const HANDLES = ["-left-[3px] -top-[3px]", "-right-[3px] -top-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"];
const EASE = "transition-[left,top,width,height,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * Boxes on the board. The main one (the selected layer, else the hovered one) has handles, a name,
 * its size and the gap above it. With a selection, a hovered layer gets a plain outline.
 */
export function SelectionBox() {
  const { target, selected } = useInspect();
  const main = useBox(selected ?? target);
  const hover = useBox(selected && target !== selected ? target : null);
  const { box, shown } = main;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden sm:block">
      {hover.shown && (
        <div
          className={`absolute outline outline-1 outline-accent/60 ${EASE}`}
          style={{ left: hover.shown.x, top: hover.shown.y, width: hover.shown.w, height: hover.shown.h, opacity: hover.box ? 1 : 0 }}
        />
      )}
      {box?.gap && (
        <div className="absolute border-l border-dashed border-accent" style={{ left: box.x + box.w / 2, top: box.gap.top, height: box.gap.size }}>
          <span className="absolute left-1 top-1/2 -translate-y-1/2 bg-canvas px-0.5 font-mono text-[10px] text-accent">{box.gap.size}</span>
        </div>
      )}
      {/* Not rendered until the first hover, so nothing shows in the server HTML. */}
      {shown && (
        <div
          className={`absolute outline outline-accent ${selected ? "outline-[1.5px]" : "outline-1"} ${EASE}`}
          style={{ left: shown.x, top: shown.y, width: shown.w, height: shown.h, opacity: box ? 1 : 0 }}
        >
          {HANDLES.map((pos) => (
            <i key={pos} className={`absolute size-[5px] bg-canvas outline outline-1 outline-accent ${pos}`} />
          ))}
          <span className="absolute -left-px bottom-[calc(100%+3px)] whitespace-nowrap bg-canvas pr-1 font-mono text-[10px] text-accent">{shown.name}</span>
          <span className="absolute left-1/2 top-[calc(100%+6px)] -translate-x-1/2 whitespace-nowrap rounded-[3px] bg-accent px-1.5 font-mono text-[10px] text-canvas">
            {Math.round(shown.w)} × {Math.round(shown.h)}
          </span>
        </div>
      )}
    </div>
  );
}
