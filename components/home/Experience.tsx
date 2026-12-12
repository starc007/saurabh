import { ROLES, STACK } from "@/utils/profile";
import { layer } from "@/utils/layer";
import { SectionLabel } from "./SectionLabel";

export function Experience() {
  return (
    <section aria-labelledby="experience">
      <SectionLabel id="experience" title="Experience" aside="2021 – 2026" delay={1.3} />
      <ol>
        {ROLES.map((r, i) => (
          <li key={r.company} {...layer(r.company, "frame", 1.36 + i * 0.06)} className="flex gap-3 border-t border-edge py-2.5">
            {r.icon ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={r.icon} alt="" width={24} height={24} className="mt-px size-6 shrink-0 rounded-full shadow-[0_0_0_1px_rgb(0_0_0/0.06)]" />
            ) : (
              <span className="mt-px grid size-6 shrink-0 place-items-center rounded-full bg-canvas-raised text-[11px] font-medium text-ink-2" aria-hidden="true">
                {r.company[0]}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-3">
                <p className="text-[13px] font-medium">
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-link">
                      {r.company}
                    </a>
                  ) : (
                    r.company
                  )}
                  <span className="ml-2 font-normal text-ink-2">{r.role}</span>
                </p>
                <span className="ml-auto shrink-0 font-mono text-[10px] text-ink-3">{r.period}</span>
              </div>
              <p className="mt-0.5 text-[12px] leading-[1.55] text-ink-2">{r.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <p {...layer("Stack", "text", 1.55)} className="mt-3 text-[12px] leading-6 text-ink-3">
        <span className="text-ink-2">Tools I reach for: </span>
        {STACK.join(" · ")}
      </p>
    </section>
  );
}
