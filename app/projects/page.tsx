"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { EVERY_PROJECT, type Project, type ProjectCategory } from "@/utils/constant";
import ProjectItem from "@/components/ProjectItem";
import { ProjectSearch } from "@/components/ProjectSearch";
import { ActivityMap } from "@/components/projects/ActivityMap";
import { layer } from "@/utils/layer";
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

const compact = (n: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 0 }).format(n).toLowerCase();

const STATS = [
  { label: "Shipped", value: String(EVERY_PROJECT.length) },
  { label: "Products", value: String(EVERY_PROJECT.filter(inFilter("product")).length) },
  { label: "Open source", value: String(EVERY_PROJECT.filter((p) => p.githubLink?.includes("github.com")).length) },
  { label: "Users", value: `${compact(EVERY_PROJECT.reduce((sum, p) => sum + (p.users ?? 0), 0))}+` },
];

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

  // Once the load has rendered, rows that appear through filtering skip the wireframe.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSettled(true), 1800);
    return () => clearTimeout(t);
  }, []);

  // From the activity map: clear anything hiding that year, then bring its group into view.
  const pickYear = (year: string) => {
    setFilter("all");
    setQuery("");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => document.getElementById(`year-${year}`)?.scrollIntoView({ behavior: "smooth", block: "start" })),
    );
  };

  const previousFilter = useRef(filter);
  useEffect(() => {
    // Record the committed filter result, skipping initial mount and reselection.
    if (previousFilter.current === filter) return;
    previousFilter.current = filter;
    trackProjectFilterApplied(filter, filtered.length);
  }, [filter, filtered.length]);

  return (
    <section aria-labelledby="projects-title">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div {...layer("Title", "text", 0.3)}>
          <h1 id="projects-title" className="flex items-baseline gap-2 text-[24px] font-medium tracking-[-0.035em] sm:text-[28px]">
            Projects
            <span className="font-mono text-[12px] font-normal tracking-normal text-ink-3">{EVERY_PROJECT.length}</span>
          </h1>
          <p className="mt-1.5 text-[14px] text-ink-2">Things I&apos;ve shipped. Products, experiments, and hackathon builds.</p>
        </div>
        <div {...layer("Search", "frame", 0.36)} className="sm:mb-0.5">
          <ProjectSearch value={query} onChange={setQuery} />
        </div>
      </div>

      <dl {...layer("Stats", "frame", 0.34)} className="mt-6 grid grid-cols-2 rounded-2xl border border-edge sm:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`px-4 py-3 ${i % 2 ? "border-l border-edge" : ""} ${i > 1 ? "border-t border-edge sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
          >
            <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-3">{s.label}</dt>
            <dd className="font-display mt-1 text-[22px] font-medium leading-none tracking-[-0.03em] tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      <ActivityMap onPickYear={pickYear} />

      <div {...layer("Filters", "frame", 0.42)} className="-mx-5 mt-6 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterValue)}>
          <TabsList>
            {FILTERS.map(({ value, label }) => (
              <TabsTrigger key={value} value={value} className="gap-1.5 px-2.5 py-1 text-[12px]">
                {label}
                <span className="font-mono text-[10px] text-ink-3">{EVERY_PROJECT.filter(inFilter(value)).length}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div aria-live="polite">
        <LayoutGroup>
          <AnimatePresence initial={false} mode="popLayout">
            {byYear.map(([year, projects], g) => (
              <motion.div
                key={year}
                data-layer={year}
                data-kind="frame"
                data-instant={settled || undefined}
                style={{ "--d": `${0.46 + g * 0.08}s` } as React.CSSProperties}
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={ROW}
                id={`year-${year}`}
                className="scroll-mt-14 pt-6"
              >
                {/* Sticks under the top bar while its year scrolls past. */}
                <h2 className="sticky top-11 z-10 -mx-1 mb-0.5 flex items-baseline justify-between bg-canvas px-1 py-2 font-mono text-[11px] uppercase tracking-[0.04em] text-ink-3">
                  {year}
                  <span>{String(projects.length).padStart(2, "0")}</span>
                </h2>
                <AnimatePresence initial={false} mode="popLayout">
                  {projects.map((project, i) => (
                    <motion.div
                      key={project.title}
                      layout="position"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={ROW}
                    >
                      <ProjectItem project={project} delay={0.5 + g * 0.08 + Math.min(i, 8) * 0.04} instant={settled} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </LayoutGroup>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={ROW}
            className="mt-8 rounded-2xl border border-dashed border-edge px-6 py-12 text-center"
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
