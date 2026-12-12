import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TransitionLink as Link } from "../TransitionLink";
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
            const href = project?.demoLink || project?.githubLink;
            const body = (
              <>
                <span className="row-title shrink-0 text-[13px] text-ink transition-colors">{title}</span>
                <span className="min-w-0 flex-1 truncate text-[12px] text-ink-2">{summary}</span>
                <span className="flex shrink-0 items-center gap-1 font-mono text-[10px] text-ink-3">
                  {project?.year}
                  <ArrowUpRight size={11} className="work-arrow" aria-hidden="true" />
                </span>
              </>
            );
            return href ? (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer" className="row-link flex items-baseline gap-3 py-1">
                {body}
              </a>
            ) : (
              <div key={title} className="flex items-baseline gap-3 py-1">
                {body}
              </div>
            );
          })}
        </div>
      ))}
    </section>
  );
}
