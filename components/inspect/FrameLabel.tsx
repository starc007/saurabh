"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useInspect } from "./InspectProvider";
import { pageName } from "./pages";

/** The frame's name and live size, above the board like in a design tool. */
export function FrameLabel() {
  const pathname = usePathname();
  const { board } = useInspect();
  const [size, setSize] = useState("");

  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setSize(`${el.offsetWidth} × ${el.offsetHeight}`));
    observer.observe(el);
    return () => observer.disconnect();
  }, [board]);

  return (
    <div aria-hidden="true" className="mx-auto mb-1.5 flex max-w-160 justify-between font-mono text-[11px] text-ink-2">
      <span>{pageName(pathname)}</span>
      <span>{size}</span>
    </div>
  );
}
