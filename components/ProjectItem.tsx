import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/utils/constant";
import { getProjectMetrics } from "@/utils/project-metrics";
import { Tooltip } from "./beui/Tooltip";

/**
 * One project row. The title link stretches over the whole row, so the row is
 * one click target; the source button sits above it.
 */
export default function ProjectItem({ project }: { project: Project }) {
  const demo = project.demoLink;
  const source = project.githubLink;
  const primary = demo || source;
  const metrics = getProjectMetrics(project);
  const stack = [...new Set(project.techStack ?? project.tech ?? [])].slice(0, 4);
  const month = project.date?.includes(",") ? project.date.split(",")[0].slice(0, 3) : "";

  return (
    <article className="project-row group relative -mx-3 flex items-start gap-4 rounded-xl px-3 py-3 transition-colors duration-150 ease-out">
      <div className="min-w-0 flex-1">
        <h3 className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13.5px] font-medium tracking-[-0.015em] text-ink">
          {primary ? (
            <a
              href={primary}
              target="_blank"
              rel="noopener noreferrer"
              className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-accent"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
          {metrics.map((m) => (
            <span key={m} className="text-[11px] font-normal text-ink-2">
              {m}
            </span>
          ))}
          {primary && (
            <ArrowUpRight
              size={13}
              className="work-arrow self-center text-ink-3"
              aria-hidden="true"
            />
          )}
        </h3>
        <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.6] text-ink-2">{project.description}</p>
        {(stack.length > 0 || project.note) && (
          <p className="mt-1.5 flex flex-wrap gap-x-2 gap-y-0.5 font-mono text-[10.5px] text-ink-3">
            {stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
            {project.note && <span className="font-sans italic">{project.note}</span>}
          </p>
        )}
      </div>
      <div className="relative z-10 flex shrink-0 items-center gap-1 pt-0.5">
        {month && <span className="w-7 text-right font-mono text-[10px] text-ink-3">{month}</span>}
        {source ? (
          <Tooltip content="Source" side="top">
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-7 place-items-center rounded-full text-ink-3 transition-colors hover:bg-canvas hover:text-ink"
              aria-label={`${project.title} source on GitHub`}
            >
              <Github size={14} />
            </a>
          </Tooltip>
        ) : (
          <span className="size-7" aria-hidden="true" />
        )}
      </div>
    </article>
  );
}
