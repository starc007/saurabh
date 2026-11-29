import Image from "next/image";
import CustomSection from "./CustomSection";
import { ROLES, STACK } from "@/utils/profile";
import { StaggerItem } from "./StaggerItem";

export default function About() {
  return (
    <CustomSection title="Experience" id="about">
      <ol className="space-y-5">
        {ROLES.map((r, i) => {
          const name = r.url ? (
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-link">
              {r.company}
            </a>
          ) : (
            r.company
          );
          return (
            <StaggerItem as="li" index={i} key={r.company} className="flex gap-3">
              {r.icon ? (
                <Image unoptimized src={r.icon} alt="" width={28} height={28} className="size-7 shrink-0 rounded-full" />
              ) : (
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-canvas-raised text-[11px] font-medium text-ink-2" aria-hidden="true">
                  {r.company[0]}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[13px] font-medium text-ink">
                    {name}
                    <span className="ml-2 font-normal text-ink-2">{r.role}</span>
                  </p>
                  <span className="shrink-0 font-mono text-[10px] text-ink-3">{r.period}</span>
                </div>
                <p className="mt-0.5 text-[12px] leading-[1.6] text-ink-2">{r.note}</p>
              </div>
            </StaggerItem>
          );
        })}
      </ol>
      <p className="mt-8 text-[12px] leading-6 text-ink-3">
        <span className="text-ink-2">Tools I reach for: </span>
        {STACK.join(" · ")}
      </p>
    </CustomSection>
  );
}
