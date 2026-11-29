"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { EVERY_PROJECT, type Project, type ProjectCategory } from "@/utils/constant";
import ProjectItem from "@/components/ProjectItem";
import { ProjectSearch } from "@/components/ProjectSearch";
import { HeroMist } from "@/components/HeroMist";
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

const inFilter = (filter: FilterValue) => (p: Project) => filter === "all" || !!p.categories?.includes(filter);

const searchText = (p: Project) =>
  [p.title, p.description, p.note, ...(p.techStack ?? p.tech ?? []), ...(p.tag ?? [])].join(" ").toLowerCase();

// Short, no springs: list reflow should feel quick, not bouncy.
const ROW = { duration: 0.22, ease: EASE_OUT };

export default function ProjectPage() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const words = deferredQuery.toLowerCase().split(/\s+/).filter(Boolean);
    return EVERY_PROJECT.filter(inFilter(filter)).filter((p) => {
      const text = searchText(p);
      return words.every((w) => text.includes(w));
    });
  }, [filter, deferredQuery]);

  const byYear = useMemo(() => {
    const groups = new Map<string, Project[]>();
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
      <div className="relative pt-2">
        <motion.div
          className="hero-field absolute left-1/2 -top-48 h-[calc(100%+15rem)] w-screen -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.1 }}
        >
          <HeroMist className="size-full" />
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 id="projects-title" className="text-[26px] font-medium tracking-[-0.035em] text-ink sm:text-[32px]">
                Projects
              </h1>
              <p className="mt-2 text-[14px] text-ink-2">Things I&apos;ve shipped. Products, experiments, and hackathon builds.</p>
            </div>
            <ProjectSearch value={query} onChange={setQuery} />
          </div>

          <div className="-mx-4 mt-6 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
            <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterValue)}>
              <TabsList className="bg-canvas-raised/80 backdrop-blur">
                {FILTERS.map(({ value, label }) => (
                  <TabsTrigger key={value} value={value} className="gap-1.5 px-3 py-1 text-[12px]">
                    {label}
                    <span className="font-mono text-[10px] text-ink-3">{EVERY_PROJECT.filter(inFilter(value)).length}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </motion.div>
      </div>

      <div className="mt-12" aria-live="polite">
        <LayoutGroup>
          <AnimatePresence initial={false} mode="popLayout">
            {byYear.map(([year, projects]) => (
              <motion.div
                key={year}
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={ROW}
                className="grid gap-1 border-t border-edge-subtle pb-6 pt-4 sm:grid-cols-[5rem_1fr] sm:gap-4"
              >
                <h2 className="self-start pt-3 font-mono text-[11px] text-ink-3 sm:sticky sm:top-6">
                  {year}
                  <span className="ml-1.5 opacity-60">{projects.length}</span>
                </h2>
                <div>
                  <AnimatePresence initial={false} mode="popLayout">
                    {projects.map((project) => (
                      <motion.div
                        key={project.title}
                        layout="position"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={ROW}
                      >
                        <ProjectItem project={project} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </LayoutGroup>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={ROW}
            className="rounded-2xl border border-dashed border-edge px-6 py-12 text-center"
          >
            <p className="text-[13px] text-ink">Nothing matches &ldquo;{deferredQuery}&rdquo;</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
              className="text-link mt-2 text-[12px] text-ink-2"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
