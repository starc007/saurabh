"use client";

import { useMemo, useState } from "react";
import { EVERY_PROJECT, projectSortKey, type Project } from "@/utils/constant";
import { layer } from "@/utils/layer";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type Cell = { year: number; month: number; projects: Project[] };

/**
 * One row per year, one cell per month, shaded by how many projects shipped that month.
 * Hovering a month names its projects; clicking jumps to that year in the list below.
 */
export function ActivityMap({ onPickYear }: { onPickYear: (year: string) => void }) {
  const [hover, setHover] = useState<Cell | null>(null);

  const { years, cells, max } = useMemo(() => {
    const map = new Map<string, Project[]>();
    let min = Infinity;
    let top = -Infinity;
    for (const p of EVERY_PROJECT) {
      const key = projectSortKey(p);
      const year = Math.floor(key / 100);
      const month = (key % 100) - 1; // -1 when the date has no month
      if (!year) continue;
      min = Math.min(min, year);
      top = Math.max(top, year);
      if (month < 0) continue;
      const k = `${year}-${month}`;
      map.set(k, [...(map.get(k) ?? []), p]);
    }
    const years: number[] = [];
    for (let y = top; y >= min; y--) years.push(y);
    const cells = new Map<string, Cell>();
    let max = 1;
    for (const [k, projects] of map) {
      const [y, m] = k.split("-").map(Number);
      cells.set(k, { year: y, month: m, projects });
      max = Math.max(max, projects.length);
    }
    return { years, cells, max };
  }, []);

  const countFor = (year: number) => EVERY_PROJECT.filter((p) => Math.floor(projectSortKey(p) / 100) === year).length;

  return (
    <div {...layer("Activity", "frame", 0.4)} className="mt-6">
      <div className="grid grid-cols-[36px_repeat(12,1fr)_28px] gap-1">
        <span />
        {MONTHS.map((m) => (
          <span key={m} className="text-center font-mono text-[9px] uppercase text-ink-3">
            {m[0]}
          </span>
        ))}
        <span />
        {years.map((year) => (
          <div key={year} className="contents">
            <button
              type="button"
              onClick={() => onPickYear(String(year))}
              className="text-left font-mono text-[10.5px] text-ink-3 transition-colors hover:text-ink"
            >
              {year}
            </button>
            {MONTHS.map((_, month) => {
              const cell = cells.get(`${year}-${month}`);
              const n = cell?.projects.length ?? 0;
              const strength = n === 0 ? 0 : 30 + Math.round((70 * n) / max);
              return (
                <button
                  key={month}
                  type="button"
                  disabled={!cell}
                  aria-label={cell ? `${MONTHS[month]} ${year}: ${cell.projects.map((p) => p.title).join(", ")}` : undefined}
                  onPointerEnter={() => cell && setHover(cell)}
                  onPointerLeave={() => setHover(null)}
                  onFocus={() => cell && setHover(cell)}
                  onBlur={() => setHover(null)}
                  onClick={() => onPickYear(String(year))}
                  className="activity-cell h-3.5 rounded-[3px] disabled:cursor-default"
                  style={
                    n
                      ? { background: `color-mix(in srgb, var(--accent) ${strength}%, var(--canvas))` }
                      : { background: "var(--canvas-sunken)" }
                  }
                  data-on={hover === cell && cell ? "" : undefined}
                />
              );
            })}
            <span className="text-right font-mono text-[10px] text-ink-3">{String(countFor(year)).padStart(2, "0")}</span>
          </div>
        ))}
      </div>
      <p className="mt-2.5 h-4 truncate text-[12px] text-ink-2" aria-live="polite">
        {hover ? (
          <>
            <span className="font-mono text-[10.5px] text-ink-3">
              {MONTHS[hover.month]} {hover.year} · {hover.projects.length}
            </span>
            <span className="ml-2 text-ink">{hover.projects.map((p) => p.title).join(", ")}</span>
          </>
        ) : (
          <span className="text-ink-3">Hover a month to see what shipped.</span>
        )}
      </p>
    </div>
  );
}
