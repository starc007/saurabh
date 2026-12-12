"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { LayerKind } from "@/utils/layer";

export interface Layer {
  el: HTMLElement;
  name: string;
  kind: LayerKind;
  depth: number;
}

interface InspectState {
  board: RefObject<HTMLElement | null>;
  layers: Layer[];
  target: HTMLElement | null;
  setTarget: (el: HTMLElement | null) => void;
}

const InspectContext = createContext<InspectState | null>(null);

/** Reads every [data-layer] on the board, with how deeply each one is nested. */
function readLayers(board: HTMLElement): Layer[] {
  return [...board.querySelectorAll<HTMLElement>("[data-layer]")].map((el) => {
    let depth = 0;
    for (let p = el.parentElement; p && p !== board; p = p.parentElement) if (p.dataset.layer) depth++;
    return { el, name: el.dataset.layer ?? "", kind: (el.dataset.kind as LayerKind) ?? "frame", depth };
  });
}

/** Shared state for the Layers panel, the Inspect panel and the selection box on the board. */
export function InspectProvider({ children }: { children: ReactNode }) {
  const board = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const [layers, setLayers] = useState<Layer[]>([]);
  const [target, setTarget] = useState<HTMLElement | null>(null);

  // Rebuild the layer list when the page changes or the board's content does (filters on Projects).
  useEffect(() => {
    const el = board.current;
    if (!el) return;
    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = readLayers(el);
        setLayers((prev) => (prev.length === next.length && prev.every((l, i) => l.el === next[i].el) ? prev : next));
        setTarget((t) => (t && el.contains(t) ? t : null));
      });
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(el, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return <InspectContext.Provider value={{ board, layers, target, setTarget }}>{children}</InspectContext.Provider>;
}

export function useInspect() {
  const ctx = useContext(InspectContext);
  if (!ctx) throw new Error("useInspect must be used inside InspectProvider");
  return ctx;
}
