import type { ReactNode } from "react";
import { layer } from "@/utils/layer";

/** Small mono label that opens a section, with an optional count or link on the right. */
export function SectionLabel({ id, title, aside, delay }: { id: string; title: string; aside?: ReactNode; delay: number }) {
  return (
    <div {...layer(`${title} label`, "text", delay)} className="mb-1.5 mt-9 flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.04em] text-ink-3">
      <h2 id={id}>{title}</h2>
      {aside}
    </div>
  );
}
