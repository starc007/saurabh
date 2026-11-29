"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EVERY_PROJECT, type ProjectCategory } from "@/utils/constant";
import ProjectItem from "@/components/ProjectItem";
import { Tabs, TabsList, TabsTrigger } from "@/components/beui/Tabs";
import { trackProjectFilterApplied } from "@/utils/analytics";
import { EASE_OUT } from "@/utils/motion";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "product", label: "Products" },
  { value: "experiment", label: "Experiments" },
  { value: "web3", label: "Web3" },
  { value: "hackathon", label: "Hackathons" },
];

const matches = (filter: FilterValue) => (p: (typeof EVERY_PROJECT)[number]) =>
  filter === "all" || !!p.categories?.includes(filter);

export default function ProjectPage() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered = useMemo(() => EVERY_PROJECT.filter(matches(filter)), [filter]);

  const byYear = useMemo(() => {
    const groups = new Map<string, typeof filtered>();
    for (const p of filtered) {
      const year = p.year ?? "Earlier";
      groups.set(year, [...(groups.get(year) ?? []), p]);
    }
    return [...groups];
  }, [filtered]);

  const previousFilter = useRef(filter);
  useEffect(() => {
    // Record the committed filter result, skipping initial mount and reselection.
    if (previousFilter.current === filter) return;
    previousFilter.current = filter;
    trackProjectFilterApplied(filter, filtered.length);
  }, [filter, filtered.length]);

  return (
    <section aria-labelledby="projects-title" className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <h1 id="projects-title" className="text-[26px] font-medium tracking-[-0.035em] text-ink">
          Projects
        </h1>
        <p className="mt-1.5 text-[13px] text-ink-2">
          {EVERY_PROJECT.length} things I&apos;ve shipped since 2022. Products, experiments, and hackathon builds.
        </p>

        <div className="-mx-4 mt-6 overflow-x-auto px-4 [scrollbar-width:none]">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterValue)}>
            <TabsList>
              {FILTERS.map(({ value, label }) => (
                <TabsTrigger key={value} value={value} className="gap-1.5 px-3 py-1 text-[12px]">
                  {label}
                  <span className="font-mono text-[10px] text-ink-3">
                    {EVERY_PROJECT.filter(matches(value)).length}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </motion.div>

      <motion.div
        key={filter}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: EASE_OUT }}
        className="mt-8 space-y-6"
        aria-live="polite"
      >
        {byYear.map(([year, projects]) => (
          <div key={year} className="grid gap-1 border-t border-edge-subtle pt-3 sm:grid-cols-[4.5rem_1fr] sm:gap-4">
            <h2 className="pt-3 font-mono text-[11px] text-ink-3">
              {year}
              <span className="ml-1.5 text-ink-3/60">{projects.length}</span>
            </h2>
            <div className="divide-y divide-edge-subtle">
              {projects.map((project) => (
                <ProjectItem key={project.title} project={project} />
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
