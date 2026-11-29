"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarDays,
  Copy,
  CornerDownLeft,
  FileText,
  FolderClosed,
  Github,
  House,
  Link2,
  Search,
  SunMoon,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePageTransition } from "./PageTransitions";
import { useTheme } from "./ThemeProvider";
import { Toast } from "./Toast";
import { EVERY_PROJECT } from "@/utils/constant";
import { LINKS } from "@/utils/profile";
import { EASE_OUT } from "@/utils/motion";

/** Other components open the menu by dispatching this event on window. */
export const OPEN_COMMAND_MENU = "open-command-menu";

interface Item {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon: LucideIcon;
  run: () => void;
}

const openUrl = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

/** Clipboard API first; a hidden textarea where the API is blocked or missing. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const navigate = usePageTransition();
  const { toggle } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast((t) => (t === message ? null : t)), 1800);
  }, []);

  const items = useMemo<Item[]>(
    () => [
      { id: "home", group: "Go to", label: "Home", icon: House, run: () => navigate?.("/") },
      { id: "projects", group: "Go to", label: "Projects", icon: FolderClosed, run: () => navigate?.("/projects") },
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email",
        hint: LINKS.email,
        keywords: "mail contact",
        icon: Copy,
        run: () => {
          copyText(LINKS.email).then((ok) => notify(ok ? "Email copied" : `Email: ${LINKS.email}`));
        },
      },
      { id: "call", group: "Actions", label: "Book a call", keywords: "meet calendar cal", icon: CalendarDays, run: () => openUrl(LINKS.calendar) },
      { id: "theme", group: "Actions", label: "Switch theme", keywords: "dark light mode", icon: SunMoon, run: () => toggle() },
      { id: "github", group: "Links", label: "GitHub", hint: "starc007", icon: Github, run: () => openUrl(LINKS.github) },
      { id: "x", group: "Links", label: "X", hint: "@saurra3h", keywords: "twitter", icon: Link2, run: () => openUrl(LINKS.x) },
      { id: "linkedin", group: "Links", label: "LinkedIn", icon: Link2, run: () => openUrl(LINKS.linkedin) },
      { id: "resume", group: "Links", label: "Résumé", keywords: "resume cv pdf", icon: FileText, run: () => openUrl(LINKS.resume) },
      ...EVERY_PROJECT.filter((p) => p.demoLink || p.githubLink).map<Item>((p) => ({
        id: `project-${p.title}`,
        group: "Projects",
        label: p.title,
        hint: p.year,
        keywords: [p.description, ...(p.techStack ?? p.tech ?? [])].join(" "),
        icon: ArrowUpRight,
        run: () => openUrl((p.demoLink || p.githubLink)!),
      })),
    ],
    [navigate, notify, toggle],
  );

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items;
    return items.filter((item) => {
      const text = `${item.label} ${item.hint ?? ""} ${item.keywords ?? ""} ${item.group}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }, [items, query]);

  const run = useCallback(
    (item: Item | undefined) => {
      if (!item) return;
      setOpen(false);
      item.run();
    },
    [],
  );

  // ⌘K / Ctrl+K toggles; other components can open it with the custom event.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_MENU, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_MENU, onOpen);
    };
  }, []);

  // Reset on open, lock page scroll, and hand focus back on close.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuery("");
    setActive(0);
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      root.style.overflow = previous;
      returnFocus.current?.focus?.();
    };
  }, [open]);

  // Keep the highlighted row in view while moving with the keyboard.
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[60] flex items-start justify-center bg-black/30 px-4 pt-[14vh] backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              className="command-panel w-full max-w-[500px] overflow-hidden rounded-2xl"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              onKeyDown={onKeyDown}
            >
              <div className="flex items-center gap-2.5 px-4">
                <Search size={14} className="shrink-0 text-ink-3" aria-hidden="true" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  placeholder="Search pages, projects, links…"
                  aria-label="Search commands"
                  aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
                  aria-controls="command-list"
                  className="h-11 w-full bg-transparent text-[13.5px] text-ink outline-none placeholder:text-ink-3"
                />
                <kbd className="command-key shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] text-ink-3">Esc</kbd>
              </div>

              {/* No dividers: the list fades out at its top and bottom edges instead. */}
              <div
                ref={listRef}
                id="command-list"
                role="listbox"
                className="command-list max-h-[min(52vh,340px)] overflow-y-auto overscroll-contain px-1.5 py-2"
              >
                {results.length === 0 && (
                  <p className="px-3 py-8 text-center text-[13px] text-ink-3">No results for &ldquo;{query}&rdquo;</p>
                )}
                {results.map((item, index) => {
                  const showGroup = index === 0 || results[index - 1].group !== item.group;
                  const Icon = item.icon;
                  const selected = index === active;
                  return (
                    <div key={item.id}>
                      {showGroup && <p className="px-3 pb-0.5 pt-2.5 text-[10.5px] text-ink-3 first:pt-0.5">{item.group}</p>}
                      <div
                        id={`cmd-${item.id}`}
                        role="option"
                        aria-selected={selected}
                        data-index={index}
                        onMouseMove={() => setActive(index)}
                        onClick={() => run(item)}
                        className="relative flex cursor-pointer items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-[13px]"
                      >
                        {selected && (
                          <motion.span
                            layoutId="command-active"
                            className="command-active absolute inset-0 rounded-[10px]"
                            transition={{ duration: 0.16, ease: EASE_OUT }}
                          />
                        )}
                        <span className="command-key relative grid size-6 shrink-0 place-items-center rounded-full text-ink-2">
                          <Icon size={13} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="relative min-w-0 flex-1 truncate text-ink">{item.label}</span>
                        {item.hint && <span className="relative shrink-0 font-mono text-[10.5px] text-ink-3">{item.hint}</span>}
                        {selected && <CornerDownLeft size={12} className="relative shrink-0 text-ink-3" aria-hidden="true" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between px-4 pb-2.5 pt-1 text-[10.5px] text-ink-3">
                <span>↑↓ to move · ↵ to open</span>
                <span className="font-mono">⌘K</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Toast message={toast} />
    </>
  );
}
