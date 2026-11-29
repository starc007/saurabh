"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CustomSection from "./CustomSection";
import { SharedLayoutBg } from "./beui/SharedLayoutBg";
import { WorkRow } from "./WorkRow";
import { EVERY_PROJECT, findProject } from "@/utils/constant";
import { WORK_GROUPS } from "@/utils/profile";

export default function ProjectSection() {
  return (
    <CustomSection
      title="Selected work"
      id="work"
      action={
        <Link href="/projects" className="text-link group text-[12px] text-ink-2">
          All {EVERY_PROJECT.length} projects
          <ArrowRight size={12} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      }
    >
      <div className="space-y-8">
        {WORK_GROUPS.map((group) => (
          <div key={group.title} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <h3 className="pt-2.5 text-[12px] text-ink-3">{group.title}</h3>
            <SharedLayoutBg inset={10}>
              {group.items.map(([title, summary]) => {
                const project = findProject(title);
                return project ? (
                  <div key={title}>
                    <WorkRow project={project} summary={summary} />
                  </div>
                ) : null;
              })}
            </SharedLayoutBg>
          </div>
        ))}
      </div>
    </CustomSection>
  );
}
