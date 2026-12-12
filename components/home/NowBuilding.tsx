"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { NOW_BUILDING, PRODUCTS } from "@/utils/profile";
import { layer } from "@/utils/layer";

const ITEMS = NOW_BUILDING.map((n) => ({ ...n, product: PRODUCTS.find((p) => p.title === n.label) }));

/**
 * Color stops for the comet of brand colors that runs around the open pill's border. Only the stops
 * go inline: the angle must stay in CSS (.now-item::before), or it resolves once and never moves.
 */
function sweepStops(colors: string[] = ["var(--ink)"]) {
  const tail = 40;
  const stops = colors.map((c, i) => `${c} ${tail + ((100 - tail) * (i + 1)) / colors.length}%`);
  return `transparent 0% ${tail}%, ${stops.join(", ")}`;
}
const EVERY_MS = 3200;

/**
 * A row of app icons for what I'm building. One at a time opens to show its name, moving along
 * on a timer; hovering or focusing an icon opens that one instead. Without JavaScript the first
 * stays open. The open/close is a CSS grid-column transition, so labels never get clipped mid-word.
 */
export function NowBuilding() {
  const [auto, setAuto] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? auto;

  // Opening a pill widens it and slides its neighbours under a resting cursor. So hover follows
  // real pointer movement only (not pointerenter, which fires when an icon slides underneath), and
  // waits a beat on the new icon so a quick pass over the row doesn't flick through every item.
  const pending = useRef<{ index: number; timer: number } | null>(null);
  const cancelPending = () => {
    if (pending.current) window.clearTimeout(pending.current.timer);
    pending.current = null;
  };
  const hoverIntent = (index: number) => {
    if (index === hovered) return cancelPending();
    if (pending.current?.index === index) return;
    cancelPending();
    pending.current = {
      index,
      timer: window.setTimeout(() => {
        pending.current = null;
        setHovered(index);
      }, 120),
    };
  };
  useEffect(() => cancelPending, []);

  useEffect(() => {
    if (hovered !== null) return;
    const t = setInterval(() => setAuto((i) => (i + 1) % ITEMS.length), EVERY_MS);
    return () => clearInterval(t);
  }, [hovered]);

  return (
    <div {...layer("Now building", "component", 0.5)} className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-3">Building</p>
      <ul
        className="flex items-center gap-1.5"
        onPointerLeave={() => {
          cancelPending();
          setHovered(null);
        }}
      >
        {ITEMS.map((item, i) => {
          const open = i === active;
          return (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={(e) => e.pointerType === "mouse" && hoverIntent(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                style={
                  {
                    "--brand": item.product?.brand[0] ?? "var(--ink)",
                    "--brand-stops": sweepStops(item.product?.brand),
                  } as React.CSSProperties
                }
                className={cn("now-item relative flex h-8 items-center rounded-full p-1", open && "is-open")}
              >
                {item.product && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.product.logo} alt="" width={24} height={24} className="size-6 shrink-0 rounded-full object-cover" />
                )}
                <span className="now-label grid">
                  <span className="min-w-0 overflow-hidden">
                    <span className="flex items-baseline gap-2 whitespace-nowrap pl-2 pr-2.5 text-[13px]">
                      <span className="font-medium text-ink">{item.label}</span>
                      {item.product && <span className="hidden font-mono text-[11px] text-ink-3 sm:inline">{item.product.domain}</span>}
                    </span>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
