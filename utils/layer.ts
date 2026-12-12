import type { CSSProperties } from "react";

export type LayerKind = "frame" | "text" | "image" | "component";

/**
 * Props that make an element a layer on the board: it shows in the Layers panel,
 * can be inspected on hover, and renders in from a wireframe after `delay` seconds.
 */
export function layer(name: string, kind: LayerKind = "frame", delay = 0) {
  return {
    "data-layer": name,
    "data-kind": kind,
    style: { "--d": `${delay}s` } as CSSProperties,
  };
}
