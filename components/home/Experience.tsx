import { ArrowUpRight } from "lucide-react";
import { ROLES, STACK } from "@/utils/profile";
import { layer } from "@/utils/layer";
import { SectionLabel } from "./SectionLabel";

export function Experience() {
  return (
    <section aria-labelledby="experience">
      <SectionLabel id="experience" title="Experience" aside="2021 – 2026" delay={1.3} />
      {/* A timeline: each role's logo sits on a line that runs down to the next one. */}
      <ol className="border-t border-edge pt-4">
        {ROLES.map((r, i) => {
          const last = i === ROLES.length - 1;
          return (
            <li key={r.company} {...layer(r.company, "frame", 1.36 + i * 0.06)} className="relative grid grid-cols-[28px_1fr] gap-3.5">
              {!last && <span className="absolute bottom-0 left-[13.5px] top-9 w-px bg-edge" aria-hidden="true" />}
              {r.icon ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={r.icon}
                  alt=""
                  width={28}
                  height={28}
                  className="relative size-7 rounded-full bg-canvas shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_0_0_4px_var(--canvas)]"
                />
              ) : (
                <span
                  className="relative grid size-7 place-items-center rounded-full bg-canvas text-[12px] font-medium text-ink-2 shadow-[inset_0_0_0_1px_var(--edge),0_0_0_4px_var(--canvas)]"
                  aria-hidden="true"
                >
                  {r.company[0]}
                </span>
              )}
              <div className={last ? "pb-1" : "pb-6"}>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-[14px] font-medium tracking-[-0.015em]">
                    {r.url ? (
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-link group">
                        {r.company}
                        <ArrowUpRight size={12} className="text-ink-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" aria-hidden="true" />
                      </a>
                    ) : (
                      r.company
                    )}
                  </h3>
                  <span className="ml-auto shrink-0 font-mono text-[10.5px] text-ink-3">{r.period}</span>
                </div>
                <p className="text-[12.5px] text-ink-2">{r.role}</p>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-ink-2">{r.note}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div {...layer("Stack", "frame", 1.55)} className="mt-6 flex flex-wrap items-center gap-1.5">
        <span className="mr-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-3">Stack</span>
        {STACK.map((s) => (
          <span key={s} className="flex h-6 items-center rounded-full px-2.5 text-[11.5px] text-ink-2 shadow-[inset_0_0_0_1px_var(--edge)]">
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
