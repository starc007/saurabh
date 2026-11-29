import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/utils/constant";
import { getProjectMetrics } from "@/utils/project-metrics";

export function WorkRow({ project, summary }: { project: Project; summary?: string }) {
  const href = project.demoLink || project.githubLink;
  const metrics = getProjectMetrics(project);
  const body = (
    <>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <h3 className="text-[13px] font-medium tracking-[-0.015em] text-ink">{project.title}</h3>
          {metrics.map((m) => (
            <span key={m} className="text-[11px] text-accent">
              {m}
            </span>
          ))}
        </div>
        <p className="mt-0.5 text-[12px] leading-[1.6] text-ink-2">{summary ?? project.description}</p>
      </div>
      <span className="flex shrink-0 items-center gap-1.5 pt-0.5 font-mono text-[10px] text-ink-3">
        {project.year}
        <ArrowUpRight size={12} className="work-arrow" aria-hidden="true" />
      </span>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="work-row group flex items-start gap-4 py-2.5">
      {body}
    </a>
  ) : (
    <div className="flex items-start gap-4 py-2.5">{body}</div>
  );
}
