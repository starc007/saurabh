"use client";

import { motion } from "motion/react";
import { GradientText } from "./gradients/gradient-text";
import { EASE_OUT } from "@/utils/motion";

/**
 * Big name at the end of every page, filled with the live chrome shader.
 * Rises out of a clipped line the first time it scrolls into view.
 */
export function FooterWordmark() {
  return (
    // The clipped outer box is what gets observed: the inner line starts pushed down
    // out of it, so watching the line itself would never count as "in view".
    // Negative bottom margin cancels main's bottom padding so the letters sit on the page edge.
    <motion.div
      className="-mb-8 mt-10 overflow-hidden pt-3 sm:-mb-12"
      aria-hidden="true"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
    >
      {/* Flex so the text sits without an inline line box; the negative margin (in the text's
          own em) sinks about a third of the letters below the page edge. */}
      <motion.div
        className="-mb-[0.24em] flex text-[clamp(72px,24vw,152px)] leading-[0.74]"
        variants={{ hidden: { y: "70%", opacity: 0 }, shown: { y: "0%", opacity: 1 } }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      >
        <GradientText
          kind="chrome"
          colors={["var(--metal-1)", "var(--metal-2)", "var(--metal-3)"]}
          background="var(--metal-bg)"
          speed={0.35}
          scale={0.9}
          warp={0.8}
          blur={0.15}
          interaction={{ pointer: 0.35, scroll: 0.2 }}
          // A line height under the cap height puts the baseline at the bottom of the box.
          className="select-none font-semibold leading-[0.74] tracking-[-0.06em]"
        >
          Saurabh
        </GradientText>
      </motion.div>
    </motion.div>
  );
}
