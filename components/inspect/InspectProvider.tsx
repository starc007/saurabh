"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { LayerKind } from "@/utils/layer";
import { pruneEdits, setStyle } from "./edits";

export interface Layer {
  el: HTMLElement;
  name: string;
  kind: LayerKind;
  depth: number;
}

/** Hand browses the site (links work). Select picks layers to edit. Text types over copy. */
export type Tool = "hand" | "select" | "text";

interface InspectState {
  board: RefObject<HTMLElement | null>;
  layers: Layer[];
  /** The hovered layer. */
  target: HTMLElement | null;
  setTarget: (el: HTMLElement | null) => void;
  /** The clicked layer: the one the Inspect panel edits. */
  selected: HTMLElement | null;
  setSelected: (el: HTMLElement | null) => void;
  tool: Tool;
  setTool: (tool: Tool) => void;
  /** Bumped after every edit, so measurements re-read. */
  version: number;
  bump: () => void;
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

const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || el.matches("input, textarea, select"));

/** Reads an element's inline `translate` as [x, y] pixels. */
export const readTranslate = (el: HTMLElement): [number, number] => {
  const [x = "0", y = "0"] = el.style.translate.split(" ");
  return [parseFloat(x) || 0, parseFloat(y) || 0];
};

/** Shared state for the Layers panel, the Inspect panel, the tools and the boxes on the board. */
export function InspectProvider({ children }: { children: ReactNode }) {
  const board = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const [layers, setLayers] = useState<Layer[]>([]);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [selected, setSelected] = useState<HTMLElement | null>(null);
  const [tool, setTool] = useState<Tool>("hand");
  const [version, setVersion] = useState(0);
  const bump = useCallback(() => setVersion((v) => v + 1), []);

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
        setSelected((s) => (s && el.contains(s) ? s : null));
        pruneEdits();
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

  // Design-tool keys: V, H and T pick a tool; Esc steps back; arrows nudge the selection.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      if (!window.matchMedia("(min-width: 1200px)").matches) return;
      const key = e.key.toLowerCase();
      if (key === "v") setTool("select");
      else if (key === "h") setTool("hand");
      else if (key === "t") setTool("text");
      else if (key === "escape") {
        if (selected) setSelected(null);
        else setTool("hand");
      } else if (selected && e.key.startsWith("Arrow")) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        const [x, y] = readTranslate(selected);
        const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
        const dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
        setStyle(selected, "translate", `${x + dx}px ${y + dy}px`);
        bump();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, bump]);

  return (
    <InspectContext.Provider value={{ board, layers, target, setTarget, selected, setSelected, tool, setTool, version, bump }}>
      {children}
    </InspectContext.Provider>
  );
}

export function useInspect() {
  const ctx = useContext(InspectContext);
  if (!ctx) throw new Error("useInspect must be used inside InspectProvider");
  return ctx;
}
