import { Github } from "lucide-react";
import type { Project } from "@/utils/constant";
import { getProjectMetrics } from "@/utils/project-metrics";
import { Tooltip } from "./beui/Tooltip";

export default function ProjectItem({ project }: { project: Project }) {
  const demo = project.demoLink;
  const source = project.githubLink;
  const primary = demo || source;
  const metrics = getProjectMetrics(project);
  const stack = [...new Set(project.techStack ?? project.tech ?? [])];
  const month = project.date?.includes(",") ? project.date.split(",")[0].slice(0, 3) : "";

  return (
    <article className="flex items-start gap-3 py-3">
      <div className="min-w-0 flex-1">
        <h3 className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px] font-medium tracking-[-0.015em] text-ink">
          {primary ? (
            <a href={primary} target="_blank" rel="noopener noreferrer" className="text-link">
              {project.title}
            </a>
          ) : (
            project.title
          )}
          {metrics.map((m) => (
            <span key={m} className="text-[11px] font-normal text-accent">
              {m}
            </span>
          ))}
        </h3>
        <p className="mt-1 text-[12px] leading-[1.65] text-ink-2">{project.description}</p>
        {stack.length > 0 && <p className="mt-1 text-[11px] leading-relaxed text-ink-3">{stack.join(" · ")}</p>}
        {project.note && <p className="mt-1 text-[11px] leading-relaxed text-ink-3">{project.note}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {month && <span className="w-7 text-right font-mono text-[10px] text-ink-3">{month}</span>}
        {source ? (
          <Tooltip content="Source" side="top">
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-7 place-items-center rounded-full text-ink-3 transition-colors hover:bg-canvas-raised hover:text-ink"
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
