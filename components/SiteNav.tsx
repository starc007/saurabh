"use client";

import { LayoutGroup, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Command, House, FolderClosed } from "lucide-react";
import { Tooltip } from "./beui/Tooltip";
import { OPEN_COMMAND_MENU } from "./CommandMenu";
import { useId } from "react";
import { TransitionLink as Link } from "./TransitionLink";
import { ThemeToggle } from "./ThemeToggle";
import { usePathname } from "next/navigation";

// Scroll distance over which the header compacts. Everything is tied to scroll
// position, so it plays back exactly when scrolling up.
const RANGE = [0, 96];

export default function SiteNav() {
  const pathname = usePathname();
  const navigationId = useId();
  const reducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, RANGE, [0, 1], { clamp: true });
  // Only transform and opacity change, so the header keeps its box and nothing below shifts.
  const avatarScale = useTransform(progress, [0, 1], [1, 0.7]);
  const nameX = useTransform(progress, [0, 1], [0, -13]);
  const nameY = useTransform(progress, [0, 1], [0, 8]);
  const roleOpacity = useTransform(progress, [0, 0.5], [1, 0]);
  const glassOpacity = useTransform(progress, [0.2, 1], [0, 1]);
  const glassScale = useTransform(progress, [0.2, 1], [0.97, 1]);

  return (
    <header className="profile-header">
      <motion.div
        aria-hidden="true"
        className="nav-glass pointer-events-none absolute -inset-x-2 -inset-y-0.5 rounded-full"
        style={{ opacity: glassOpacity, scale: glassScale }}
      />
      <Link href="/" aria-label="Saurabh home" className="profile-avatar relative">
        <motion.img
          src="/profile.png"
          alt=""
          width={44}
          height={44}
          style={{ scale: avatarScale, originX: 0 }}
        />
      </Link>
      <motion.div className="relative" style={{ x: nameX, y: nameY }}>
        <Link href="/" className="profile-name">Saurabh</Link>
        <motion.p className="profile-role" style={{ opacity: roleOpacity }}>
          Design / Frontend Engineer
        </motion.p>
      </motion.div>
      <nav aria-label="Main navigation" className="profile-nav relative">
        <LayoutGroup id={navigationId}>
          <div className="nav-tabs">
            {[{ href: "/", label: "Home", icon: House }, { href: "/projects", label: "Projects", icon: FolderClosed }].map(item => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href} className="nav-tab" aria-label={item.label} title={item.label} aria-current={active ? "page" : undefined}>
                  {active && <motion.span
                    className="nav-tab-indicator"
                    aria-hidden="true"
                    layoutId="active-navigation"
                    initial={false}
                    transition={reducedMotion ? { duration: 0 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  />}
                  <item.icon className="nav-tab-label" size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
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
            <Command size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </Tooltip>
        <ThemeToggle />
      </nav>
    </header>
  );
}
