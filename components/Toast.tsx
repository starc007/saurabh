"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { EASE_OUT } from "@/utils/motion";

/** Small confirmation pill at the bottom of the screen. Enter and exit mirror each other. */
export function Toast({ message }: { message: string | null }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center" role="status" aria-live="polite">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="flex items-center gap-2 rounded-full bg-accent px-3.5 py-2 text-[12.5px] font-medium text-canvas"
          >
            <Check size={14} strokeWidth={2.25} aria-hidden="true" />
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
