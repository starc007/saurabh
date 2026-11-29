"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { EASE_OUT } from "@/utils/motion";

type Props = { index: number; as?: "div" | "li" } & Omit<HTMLMotionProps<"div">, "ref">;

/** Fades up once on scroll, delayed by its index so a list cascades in. */
export function StaggerItem({ index, as = "div", children, ...rest }: Props) {
  const Component = as === "li" ? motion.li : motion.div;
  return (
    <Component
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay: Math.min(index, 8) * 0.06 }}
      {...(rest as object)}
    >
      {children}
    </Component>
  );
}
