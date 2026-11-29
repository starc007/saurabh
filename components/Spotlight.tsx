"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Wraps a rounded card and lights its border where the cursor is.
 * The glow lives on a masked ::before ring, so the card stays border-only.
 */
export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return (
    <div onPointerMove={onMove} className={cn("spotlight relative h-full rounded-2xl", className)}>
      {children}
    </div>
  );
}
