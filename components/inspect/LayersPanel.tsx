"use client";

import { usePathname } from "next/navigation";
import { Component, File, Hash, Image as ImageIcon, Type } from "lucide-react";
import { TransitionLink as Link } from "../TransitionLink";
import { hasEdits } from "./edits";
import { useInspect } from "./InspectProvider";
import { PAGES } from "./pages";

const ICONS = { frame: Hash, text: Type, image: ImageIcon, component: Component };

/** Left panel: the site's pages, then every layer on the current board. */
export function LayersPanel() {
  const pathname = usePathname();
  const { layers, target, setTarget, selected, setSelected } = useInspect();
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <aside className="layers-panel fixed bottom-0 left-0 top-11 z-30 hidden w-60 overflow-y-auto border-r border-edge bg-canvas [scrollbar-width:none] min-[1200px]:block">
      <h2 className="px-4 pb-1.5 pt-3 text-[11px] font-medium text-ink-2">Pages</h2>
      <nav aria-label="Pages" className="px-2">
        {PAGES.map((page) => {
          const active = page.href === "/" ? pathname === "/" : pathname.startsWith(page.href);
          return (
            <Link
              key={page.href}
              href={page.href}
              aria-current={active ? "page" : undefined}
              className={`flex h-7 items-center gap-2 rounded-md px-2 text-[12px] transition-colors ${active ? "bg-canvas-raised text-ink" : "text-ink-2 hover:text-ink"}`}
            >
              <File size={12} className="text-ink-3" aria-hidden="true" />
              {page.name}
            </Link>
          );
        })}
      </nav>

      <h2 className="mt-2 border-t border-edge px-4 pb-1.5 pt-3 text-[11px] font-medium text-ink-2">Layers</h2>
      <ul className="px-2 pb-4" aria-hidden="true" onMouseLeave={() => setTarget(null)}>
        {layers.map((layer, i) => {
          const Icon = ICONS[layer.kind];
          const picked = layer.el === selected;
          const on = picked || layer.el === target;
          return (
            <li
              key={i}
              onMouseEnter={() => setTarget(layer.el)}
              // Like a design tool: clicking a layer selects it for the Inspect panel.
              onClick={() => {
                setSelected(picked ? null : layer.el);
                layer.el.scrollIntoView({ block: "center", behavior: reduce() ? "auto" : "smooth" });
              }}
              className={`flex h-[26px] cursor-default items-center gap-2 truncate rounded-md pr-2 text-[12px] transition-colors duration-150 ${picked ? "bg-accent-bg font-medium text-ink" : on ? "bg-canvas-raised text-ink" : "text-ink-2"}`}
              style={{ paddingLeft: 8 + layer.depth * 16 }}
            >
              <Icon size={12} className={`shrink-0 ${on ? "text-accent" : "text-ink-3"}`} />
              <span className="truncate">{layer.name}</span>
              {hasEdits(layer.el) && <i className="ml-auto size-1.5 shrink-0 rounded-full bg-accent" title="Edited" />}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
