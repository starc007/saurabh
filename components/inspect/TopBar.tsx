"use client";

import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Command, FolderClosed, Hash, House, MousePointer2, Type } from "lucide-react";
import { usePathname } from "next/navigation";
import { useId } from "react";
import { Tooltip } from "../beui/Tooltip";
import { LinkButton } from "../LinkButton";
import { OPEN_COMMAND_MENU } from "../CommandMenu";
import { TransitionLink as Link } from "../TransitionLink";
import { LINKS } from "@/utils/profile";
import { pageName } from "./pages";

const NAV = [
  { href: "/", label: "Home", icon: House },
  { href: "/projects", label: "Projects", icon: FolderClosed },
];

/** The design tool's top bar: mark, tools, file name, pages and actions. */
export function TopBar() {
  const pathname = usePathname();
  const navigationId = useId();
  const reducedMotion = useReducedMotion();

  return (
    <header className="tool-bar fixed inset-x-0 top-0 z-40 flex h-11 items-center gap-2 border-b border-edge bg-canvas px-2.5">
      <Link href="/" aria-label="Saurabh Chauhan, home" className="px-1.5 font-pixel text-[15px] leading-none">
        saura3h<span className="text-accent">.</span>
      </Link>
      {/* Tool icons are decoration: the board is always in select mode. */}
      <div aria-hidden="true" className="hidden items-center gap-0.5 md:flex">
        <span className="grid size-7 place-items-center rounded-full bg-canvas-raised text-ink">
          <MousePointer2 size={14} strokeWidth={1.75} />
        </span>
        <span className="grid size-7 place-items-center rounded-full text-ink-3">
          <Hash size={14} strokeWidth={1.75} />
        </span>
        <span className="grid size-7 place-items-center rounded-full text-ink-3">
          <Type size={14} strokeWidth={1.75} />
        </span>
      </div>

      <p className="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 text-[12px] text-ink-2 sm:block">
        Saurabh Chauhan / <span className="text-ink">{pageName(pathname)}</span>
      </p>

      <nav aria-label="Main navigation" className="ml-auto flex items-center gap-1.5">
        <LayoutGroup id={navigationId}>
          <div className="nav-tabs">
            {NAV.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Tooltip key={item.href} content={item.label} side="bottom">
                  <Link href={item.href} className="nav-tab" aria-label={item.label} aria-current={active ? "page" : undefined}>
                    {active && (
                      <motion.span
                        className="nav-tab-indicator"
                        aria-hidden="true"
                        layoutId="active-navigation"
                        initial={false}
                        transition={reducedMotion ? { duration: 0 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                    <item.icon className="nav-tab-label" size={14} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </Tooltip>
              );
            })}
          </div>
        </LayoutGroup>
        <Tooltip content="Search ⌘K" side="bottom">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_MENU))}
            className="icon-button"
            aria-label="Open command menu"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <Command size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </Tooltip>
        <LinkButton href={LINKS.calendar} variant="primary" className="h-7 px-3 text-[12px]">
          Book a call
        </LinkButton>
      </nav>
    </header>
  );
}
