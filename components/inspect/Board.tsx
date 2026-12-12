"use client";

import type { ReactNode } from "react";
import { useInspect } from "./InspectProvider";
import { SelectionBox } from "./SelectionBox";

const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** The page itself: a light frame on the desk. Hovering a layer selects it. */
export function Board({ children }: { children: ReactNode }) {
  const { board, setTarget } = useInspect();
  return (
    <article
      ref={board}
      className="board relative mx-auto w-full max-w-160 bg-canvas px-5 pb-6 pt-7 shadow-[0_0_0_1px_rgb(0_0_0/0.05)] sm:px-10 sm:pb-8 sm:pt-9"
      onPointerMove={(e) => {
        if (!canHover()) return;
        const el = (e.target as HTMLElement).closest<HTMLElement>("[data-layer]");
        setTarget(el && board.current?.contains(el) ? el : null);
      }}
      onPointerLeave={() => setTarget(null)}
    >
      {children}
      <SelectionBox />
    </article>
  );
}
