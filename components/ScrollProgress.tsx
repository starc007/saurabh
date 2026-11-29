"use client";

import { motion, useScroll } from "motion/react";

/** Hairline at the top of the viewport that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px origin-left bg-ink/60"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
