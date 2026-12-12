"use client";

import { useLayoutEffect, useState } from "react";
import { useInspect } from "./InspectProvider";

interface Box {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Space between this layer and the one above it, when there is some. */
  gap: { top: number; size: number } | null;
}

/** Selection box around the hovered layer: handles, name, size, and the gap to the layer above. */
export function SelectionBox() {
  const { board, layers, target } = useInspect();
  const [last, setBox] = useState<Box | null>(null);

  useLayoutEffect(() => {
    const root = board.current;
    if (!target || !root) return;
    const measure = () => {
      const b = root.getBoundingClientRect();
      const r = target.getBoundingClientRect();
      const i = layers.findIndex((l) => l.el === target);
      const above = layers.slice(0, Math.max(i, 0)).reverse().find((l) => l.el.getBoundingClientRect().bottom <= r.top + 0.5);
      const aboveBottom = above?.el.getBoundingClientRect().bottom ?? 0;
      const size = Math.round(r.top - aboveBottom);
      setBox({
        name: target.dataset.layer ?? "",
        x: r.left - b.left,
        y: r.top - b.top,
        w: r.width,
        h: r.height,
        gap: above && size >= 4 && size < 200 ? { top: aboveBottom - b.top, size } : null,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [board, layers, target]);

  // Keep the last box while it fades out, so it doesn't jump to the corner.
  const box = target ? last : null;
  const shown = last;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden sm:block">
      {box?.gap && (
        <div className="absolute border-l border-dashed border-accent" style={{ left: box.x + box.w / 2, top: box.gap.top, height: box.gap.size }}>
          <span className="absolute left-1 top-1/2 -translate-y-1/2 bg-canvas px-0.5 font-mono text-[10px] text-accent">{box.gap.size}</span>
        </div>
      )}
      {/* Not rendered until the first hover, so nothing shows in the server HTML. */}
      {shown && (
        <div
          className="absolute outline outline-1 outline-accent transition-[left,top,width,height,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ left: shown.x, top: shown.y, width: shown.w, height: shown.h, opacity: box ? 1 : 0 }}
        >
          {["-left-[3px] -top-[3px]", "-right-[3px] -top-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"].map((pos) => (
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
