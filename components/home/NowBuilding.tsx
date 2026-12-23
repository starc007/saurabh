"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/utils/cn";
import { NOW_BUILDING, PRODUCTS } from "@/utils/profile";
import { layer } from "@/utils/layer";

const ITEMS = NOW_BUILDING.map((n) => ({ ...n, product: PRODUCTS.find((p) => p.title === n.label) }));
const EVERY_MS = 3200;

/**
 * A row of app icons for what I'm building. The icons never move: a ring glides to the active one
 * and its name shows in one place at the end of the row. It steps along on a timer until you hover
 * or focus an icon. Each name sits inside its own link, so it is clickable and read with the icon.
 */
export function NowBuilding() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((i) => (i + 1) % ITEMS.length), EVERY_MS);
    return () => clearInterval(t);
  }, [paused]);

  const pick = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  return (
    <div {...layer("Now building", "component", 0.5)} className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-3">Building</p>
      <ul
        className="now-row relative -ml-1.5 flex w-fit items-center sm:ml-0"
        style={{ "--i": active, "--brand": ITEMS[active]?.product?.brand[0] ?? "var(--ink)" } as CSSProperties}
        onPointerLeave={() => setPaused(false)}
      >
        {ITEMS.map((item, i) => (
          <li key={item.label}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
              onFocus={() => pick(i)}
              onBlur={() => setPaused(false)}
              className={cn("now-item block", i === active && "is-active")}
            >
              <span className="now-icon grid h-8 w-9 place-items-center">
                {item.product && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.product.logo} alt="" width={24} height={24} className="size-6 rounded-full object-cover" />
                )}
              </span>
              <span className="now-label absolute inset-y-0 left-full flex items-center gap-2 whitespace-nowrap pl-2.5 text-[13px]">
                <span className="font-medium text-ink">{item.label}</span>
                {item.product && <span className="hidden font-mono text-[11px] text-ink-3 sm:inline">{item.product.domain}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
