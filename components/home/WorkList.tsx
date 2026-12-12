import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { TransitionLink as Link } from "../TransitionLink";
import { Tooltip } from "../beui/Tooltip";
import { EVERY_PROJECT, findProject } from "@/utils/constant";
import { WORK_GROUPS } from "@/utils/profile";
import { layer } from "@/utils/layer";
import { SectionLabel } from "./SectionLabel";

export function WorkList() {
  return (
    <section aria-labelledby="work">
      <SectionLabel
        id="work"
        title="Selected work"
        delay={1}
        aside={
          <Link href="/projects" className="text-link group normal-case tracking-normal">
            All {EVERY_PROJECT.length}
            <ArrowRight size={12} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        }
      />
      {WORK_GROUPS.map((group, g) => (
        <div key={group.title} {...layer(group.title, "frame", 1.06 + g * 0.08)} className="border-t border-edge pb-2 pt-2.5">
          <h3 className="mb-1 text-[11px] text-ink-3">{group.title}</h3>
          {group.items.map(([title, summary]) => {
            const project = findProject(title);
            const source = project?.githubLink;
            const href = project?.demoLink || source;
            // The title link stretches over the row, so the row is one click target; the source button sits above it.
            return (
              <div key={title} className={`${href ? "row-link" : ""} relative flex items-center gap-3 py-0.5`}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="row-title shrink-0 text-[13px] text-ink transition-colors after:absolute after:inset-0"
                  >
                    {title}
                  </a>
                ) : (
                  <span className="shrink-0 text-[13px] text-ink">{title}</span>
                )}
                <span className="min-w-0 flex-1 truncate text-[12px] text-ink-2">{summary}</span>
                <span className="flex shrink-0 items-center gap-1 font-mono text-[10px] text-ink-3">
                  {project?.year}
                  <ArrowUpRight size={11} className="work-arrow" aria-hidden="true" />
                </span>
                {source ? (
                  <Tooltip content="Source" side="top">
                    <a
                      href={source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 -my-0.5 grid size-6 shrink-0 place-items-center rounded-full text-ink-3 transition-colors hover:bg-canvas-raised hover:text-ink"
                      aria-label={`${title} source on GitHub`}
                    >
                      <Github size={12} />
                    </a>
                  </Tooltip>
                ) : (
                  <span className="size-6 shrink-0" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </section>
  );
}
