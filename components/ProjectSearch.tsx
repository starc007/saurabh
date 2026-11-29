"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef } from "react";

/** Search field. "/" focuses it from anywhere, Escape clears it. */
export function ProjectSearch({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof Element && e.target.closest("input, textarea, [contenteditable]");
      if (e.key !== "/" || typing) return;
      e.preventDefault();
      ref.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <label className="relative flex h-9 w-full shrink-0 items-center sm:w-52">
      <Search size={14} className="pointer-events-none absolute left-3 z-10 text-ink-3" aria-hidden="true" />
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            onChange("");
            e.currentTarget.blur();
          }
        }}
        placeholder="Search projects"
        aria-label="Search projects"
        className="h-full w-full rounded-full border border-edge bg-canvas/70 pl-8 pr-9 text-[12.5px] text-ink outline-none backdrop-blur transition-colors placeholder:text-ink-3 focus:border-ink-3 [&::-webkit-search-cancel-button]:hidden"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-2 z-10 grid size-5 place-items-center rounded-full text-ink-3 transition-colors hover:bg-canvas-raised hover:text-ink"
        >
          <X size={12} />
        </button>
      ) : (
        <kbd className="pointer-events-none absolute right-3 z-10 font-mono text-[10px] text-ink-3" aria-hidden="true">
          /
        </kbd>
      )}
    </label>
  );
}
