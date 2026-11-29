"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE_OUT } from "@/utils/motion";

export interface RotatingItem {
  label: string;
  href: string;
}

/**
 * Cycles through links in place. Sits at the end of a line so its changing
 * width never pushes other text. Pauses while hovered or focused.
 */
export function RotatingWord({ items, interval = 2600 }: { items: RotatingItem[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), interval);
    return () => window.clearInterval(id);
  }, [paused, interval, items.length]);

  const item = items[index % items.length];

  return (
    <span
      className="relative inline-flex overflow-hidden align-bottom"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ y: "70%", opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="font-medium text-ink underline decoration-edge underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          {item.label}
        </motion.a>
      </AnimatePresence>
      <span className="sr-only" aria-live="off">
        {items.map((i) => i.label).join(", ")}
      </span>
    </span>
  );
}
