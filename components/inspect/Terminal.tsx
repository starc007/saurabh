"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Tooltip } from "../beui/Tooltip";
import { EVERY_PROJECT, type Project } from "@/utils/constant";
import { BIO, HEADLINE, LINKS, NOW_BUILDING, PRODUCTS, ROLES, STACK, type ProductInfo } from "@/utils/profile";
import { resetEdits, setStyle } from "./edits";
import { useInspect, type Tool } from "./InspectProvider";
import { pageName } from "./pages";
import { currentTheme, setTheme, toggleTheme } from "@/utils/theme";

/** Other components open or close the terminal with this event. */
export const TOGGLE_TERMINAL = "toggle-terminal";

type Line = { kind: "in" | "out" | "err"; body: ReactNode; cwd?: string };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
const year = (p: Project) => p.date?.match(/\d{4}/)?.[0] ?? p.year ?? "";
const linkOf = (p: Project) => p.demoLink ?? p.demo ?? p.githubLink ?? p.github;

const SOCIAL: Record<string, string> = {
  github: LINKS.github,
  x: LINKS.x,
  twitter: LINKS.x,
  linkedin: LINKS.linkedin,
  resume: LINKS.resume,
  cal: LINKS.calendar,
  calendar: LINKS.calendar,
};

const HELP: [string, string][] = [
  ["whoami", "who I am"],
  ["ls [projects]", "list products, or every project"],
  ["cat <name>", "details for a product or project"],
  ["open <name>", "open a project, or github, x, linkedin, resume"],
  ["cd <page|name>", "go to a page, or into a product"],
  ["experience", "where I've worked"],
  ["stack", "tools I reach for"],
  ["now", "what I'm building"],
  ["email", "copy my email"],
  ["book", "book a 30 min call"],
  ["layers", "layers on this page"],
  ["select <layer>", "select a layer in the Inspect panel"],
  ["style <prop> <value>", "set CSS on the selected layer"],
  ["tool <select|hand|text>", "switch the canvas tool"],
  ["theme [light|dark]", "switch the site theme"],
  ["reset", "undo every edit on the page"],
  ["clear", "clear the screen"],
  ["exit", "close the terminal"],
];
const COMMANDS = [...HELP.map(([c]) => c.split(" ")[0]), "help", "about", "history", "echo", "date", "pwd"];

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#ff9a6e] underline decoration-white/20 underline-offset-2 hover:decoration-[#ff9a6e]">
    {children}
  </a>
);

/** Finds a product or project by a loose name: case, spaces and dashes don't matter. */
const WELCOME: Line[] = [
  {
    kind: "out",
    body: (
      <span className="text-white/50">
        saura3h terminal. Type <b className="font-normal text-white">help</b> to see what it can do.
      </span>
    ),
  },
];

const dirName = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Edit distance, for "did you mean" on a mistyped command. */
function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const next = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = next;
    }
  }
  return row[b.length];
}

const suggest = (cmd: string) => {
  const best = COMMANDS.map((c) => [c, distance(cmd, c)] as const).sort((x, y) => x[1] - y[1])[0];
  return best && best[1] <= 2 && cmd.length > 1 ? best[0] : null;
};

type Hit = { title: string; product?: ProductInfo; project?: Project };

function find(name: string): Hit | null {
  const s = slug(name);
  if (!s) return null;
  const all: Hit[] = [...PRODUCTS.map((p) => ({ title: p.title, product: p })), ...EVERY_PROJECT.map((p) => ({ title: p.title, project: p }))];
  return all.find((x) => slug(x.title) === s) ?? all.find((x) => slug(x.title).startsWith(s)) ?? null;
}

/**
 * A terminal docked under the canvas. Portfolio commands (ls, cat, open, cd) plus commands that
 * drive the design tool (layers, select, style, reset). Up and Down walk history; Tab completes.
 */
export function Terminal() {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { layers, selected, setSelected, setTool, bump } = useInspect();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [input, setInput] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  // A product or project you've cd'd into: ls, cat and open then work on it with no name.
  const [dir, setDir] = useState<Hit | null>(null);
  const cwd = dir ? `~/${dirName(dir.title)}` : pathname === "/" ? "~" : `~${pathname}`;

  // ⌘J / Ctrl+J or ` toggles it, the top bar button sends the event, Esc in the prompt closes it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el.isContentEditable || el.matches?.("input, textarea, select");
      const chord = (e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "j";
      if (chord || (e.key === "`" && !e.metaKey && !e.ctrlKey && (!typing || el === inputRef.current))) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onToggle = () => setOpen((o) => !o);
    window.addEventListener("keydown", onKey);
    window.addEventListener(TOGGLE_TERMINAL, onToggle);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(TOGGLE_TERMINAL, onToggle);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [lines]);

  const run = (raw: string): ReactNode | { err: ReactNode } | null => {
    const [cmd = "", ...args] = raw.trim().split(/\s+/);
    const arg = args.join(" ");
    switch (cmd.toLowerCase()) {
      case "":
        return null;
      case "help":
        return (
          <div className="grid grid-cols-[minmax(0,180px)_1fr] gap-x-4">
            {HELP.map(([c, d]) => (
              <div key={c} className="contents">
                <span className="text-white">{c}</span>
                <span className="text-white/50">{d}</span>
              </div>
            ))}
          </div>
        );
      case "whoami":
      case "about":
        return (
          <div>
            <p className="text-white">Saurabh Chauhan</p>
            <p className="text-[#ff9a6e]">{HEADLINE}</p>
            <p className="mt-1 max-w-[70ch] text-white/60">{BIO}</p>
          </div>
        );
      case "ls": {
        if (dir && !arg) {
          const link = dir.product ? `https://${dir.product.domain}` : dir.project && linkOf(dir.project);
          return (
            <div className="flex flex-wrap gap-x-5">
              <span className="text-white">about.md</span>
              {link && (
                <span className="text-white">
                  link <span className="text-white/40">-&gt; {link.replace(/^https?:\/\//, "")}</span>
                </span>
              )}
            </div>
          );
        }
        if (/^(projects|-a|--all)/.test(arg)) {
          return (
            <div className="grid grid-cols-[48px_1fr] gap-x-3">
              {EVERY_PROJECT.map((p) => (
                <div key={p.title} className="contents">
                  <span className="text-white/40">{year(p)}</span>
                  <span className="text-white">{p.title}</span>
                </div>
              ))}
            </div>
          );
        }
        return (
          <div>
            <div className="flex flex-wrap gap-x-5">
              {PRODUCTS.map((p) => (
                <span key={p.title} className="text-white">
                  {dirName(p.title)}/
                </span>
              ))}
            </div>
            <p className="mt-1 text-white/40">{EVERY_PROJECT.length} projects in all. ls projects to see them.</p>
          </div>
        );
      }
      case "cat": {
        const hit = dir && (!arg || /^(about|readme|link)/i.test(arg)) ? dir : find(arg);
        if (!hit) return { err: `cat: ${arg || "missing name"}: no such product or project` };
        if (hit.product) {
          const p = hit.product;
          return (
            <div>
              <p className="text-white">{p.title}</p>
              <p className="max-w-[70ch] text-white/60">{p.description}</p>
              <A href={`https://${p.domain}`}>{p.domain}</A>
            </div>
          );
        }
        const p = hit.project!;
        const stack = p.techStack ?? p.tech ?? [];
        const link = linkOf(p);
        return (
          <div>
            <p className="text-white">
              {p.title} <span className="text-white/40">{year(p)}</span>
            </p>
            <p className="max-w-[70ch] text-white/60">{p.description}</p>
            {stack.length > 0 && <p className="text-white/40">{stack.join(" · ")}</p>}
            {link && <A href={link}>{link.replace(/^https?:\/\//, "")}</A>}
          </div>
        );
      }
      case "open": {
        const key = slug(arg);
        const url = SOCIAL[key] ?? (() => {
          const hit = dir && (!arg || arg === "." || arg === "link") ? dir : find(arg);
          return hit?.product ? `https://${hit.product.domain}` : hit?.project && linkOf(hit.project);
        })();
        if (!url) return { err: `open: ${arg || "missing name"}: nothing to open` };
        window.open(url, "_blank", "noopener,noreferrer");
        return <span className="text-white/50">opening {url.replace(/^https?:\/\//, "")}</span>;
      }
      case "cd": {
        const to = slug(arg);
        if (dir && (arg === ".." || arg === "../")) {
          setDir(null);
          return null;
        }
        if (!to || to === "home" || arg === "~" || arg === "/" || arg === "..") {
          setDir(null);
          router.push("/");
          return null;
        }
        if (to === "projects") {
          setDir(null);
          router.push("/projects");
          return null;
        }
        const hit = find(arg);
        if (hit) {
          setDir(hit);
          return <span className="text-white/40">ls, cat or open. cd .. to go back.</span>;
        }
        return { err: `cd: ${arg}: no such page or folder. Try home, projects or a product name.` };
      }
      case "pwd":
        return cwd;
      case "experience":
        return (
          <div className="grid grid-cols-[96px_1fr] gap-x-3">
            {ROLES.map((r) => (
              <div key={r.company} className="contents">
                <span className="text-white/40">{r.period.replace(" – ", "-")}</span>
                <span>
                  <span className="text-white">{r.company}</span> <span className="text-white/50">{r.role}</span>
                </span>
              </div>
            ))}
          </div>
        );
      case "stack":
        return <span className="text-white">{STACK.join("  ")}</span>;
      case "now":
        return (
          <div className="grid">
            {NOW_BUILDING.map((n) => (
              <span key={n.label}>
                <span className="text-white">{n.label}</span> <A href={n.href}>{n.href.replace(/^https?:\/\//, "")}</A>
              </span>
            ))}
          </div>
        );
      case "email":
        navigator.clipboard?.writeText(LINKS.email).catch(() => {});
        return (
          <span className="text-white/60">
            copied <A href={`mailto:${LINKS.email}`}>{LINKS.email}</A>
          </span>
        );
      case "book":
        window.open(LINKS.calendar, "_blank", "noopener,noreferrer");
        return <span className="text-white/50">opening cal.com, 30 min</span>;
      case "layers":
        return (
          <div className="grid">
            {layers.map((l, i) => (
              <span key={i} style={{ paddingLeft: l.depth * 16 }} className={l.el === selected ? "text-[#ff9a6e]" : "text-white/70"}>
                {l.name}
              </span>
            ))}
          </div>
        );
      case "select": {
        const s = slug(arg);
        const layer = layers.find((l) => slug(l.name) === s) ?? layers.find((l) => slug(l.name).startsWith(s));
        if (!s || !layer) return { err: `select: ${arg || "missing name"}: no such layer. Run layers to list them.` };
        setSelected(layer.el);
        layer.el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
        return <span className="text-white/50">selected {layer.name}</span>;
      }
      case "style": {
        if (!selected) return { err: "style: nothing selected. Run select <layer> first." };
        const [prop, ...value] = args;
        if (!prop || value.length === 0) return { err: "style: usage: style <property> <value>, e.g. style color #ff7038" };
        setStyle(selected, prop, value.join(" "));
        bump();
        return <span className="text-white/50">{`${selected.dataset.layer} { ${prop}: ${value.join(" ")}; }`}</span>;
      }
      case "tool": {
        const t = arg.toLowerCase() as Tool;
        if (!["select", "hand", "text"].includes(t)) return { err: "tool: pick select, hand or text" };
        setTool(t);
        return <span className="text-white/50">tool: {t}</span>;
      }
      case "theme": {
        const want = arg.toLowerCase();
        if (want === "light" || want === "dark") setTheme(want);
        else if (want) return { err: "theme: pick light or dark" };
        else toggleTheme();
        return <span className="text-white/50">theme: {currentTheme()}</span>;
      }
      case "reset":
        resetEdits();
        bump();
        return <span className="text-white/50">page reset</span>;
      case "history":
        return <div className="grid text-white/70">{history.current.map((h, i) => <span key={i}>{h}</span>)}</div>;
      case "echo":
        return arg;
      case "date":
        return new Date().toString();
      case "sudo":
        return { err: "nice try." };
      case "exit":
        setOpen(false);
        return null;
      default: {
        const guess = suggest(cmd.toLowerCase());
        return { err: guess ? `command not found: ${cmd}. Did you mean ${guess}?` : `command not found: ${cmd}. Type help.` };
      }
    }
  };

  const submit = () => {
    const raw = input;
    setInput("");
    cursor.current = -1;
    if (raw.trim()) history.current = [...history.current.filter((h) => h !== raw.trim()), raw.trim()];
    if (raw.trim() === "clear") {
      setLines([]);
      return;
    }
    const result = run(raw);
    const next: Line[] = [{ kind: "in", body: raw, cwd }];
    if (result !== null && result !== undefined) {
      const isErr = typeof result === "object" && result !== null && "err" in (result as object);
      next.push({ kind: isErr ? "err" : "out", body: isErr ? (result as { err: ReactNode }).err : (result as ReactNode) });
    }
    setLines((l) => [...l, ...next]);
  };

  // Tab completes the command, then its argument (a name, a layer or a page).
  const complete = () => {
    const parts = input.split(" ");
    if (parts.length === 1) {
      const hits = COMMANDS.filter((c) => c.startsWith(parts[0].toLowerCase()));
      if (hits.length === 1) setInput(hits[0] + " ");
      else if (hits.length > 1) setLines((l) => [...l, { kind: "in", body: input, cwd }, { kind: "out", body: <span className="text-white/60">{hits.join("  ")}</span> }]);
      return;
    }
    const [cmd, ...rest] = parts;
    const typed = slug(rest.join(" "));
    const pool =
      cmd === "select"
        ? layers.map((l) => l.name)
        : cmd === "cd"
          ? ["home", "projects"]
          : cmd === "tool"
            ? ["select", "hand", "text"]
            : cmd === "theme"
              ? ["light", "dark"]
            : cmd === "open"
              ? [...Object.keys(SOCIAL), ...PRODUCTS.map((p) => p.title), ...EVERY_PROJECT.map((p) => p.title)]
              : [...PRODUCTS.map((p) => p.title), ...EVERY_PROJECT.map((p) => p.title)];
    const hit = [...new Set(pool)].find((n) => slug(n).startsWith(typed));
    if (hit) setInput(`${cmd} ${hit}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          aria-label="Terminal"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={reduce ? { duration: 0 } : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 flex h-[min(340px,55vh)] flex-col border-t border-black bg-[#141414] font-mono text-[12px] leading-[1.65] text-white/80 min-[1200px]:left-60 min-[1200px]:right-60"
          onMouseUp={() => {
            if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
          }}
        >
          <header className="flex h-9 shrink-0 items-center gap-2 border-b border-white/10 pl-4 pr-2 text-[11px]">
            <span className="text-white/80">Terminal</span>
            <span className="text-white/35">{pageName(pathname).toLowerCase()}</span>
            <span className="ml-auto hidden text-white/35 sm:inline">⌘J or ` to toggle</span>
            <Tooltip content="Close" side="top">
              <button
                type="button"
                aria-label="Close terminal"
                onClick={() => setOpen(false)}
                className="grid size-6 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={13} />
              </button>
            </Tooltip>
          </header>
          <div ref={logRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-3 [scrollbar-width:thin]">
            {lines.map((line, i) =>
              line.kind === "in" ? (
                <p key={i} className="mt-2 first:mt-0">
                  <Prompt cwd={line.cwd ?? cwd} /> <span className="text-white">{line.body}</span>
                </p>
              ) : (
                <div key={i} className={line.kind === "err" ? "text-[#ff8a80]" : undefined}>
                  {line.body}
                </div>
              ),
            )}
            <label className="mt-2 flex items-baseline gap-2">
              <Prompt cwd={cwd} />
              <input
                ref={inputRef}
                value={input}
                aria-label="Command"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submit();
                  else if (e.key === "Tab") {
                    e.preventDefault();
                    complete();
                  } else if (e.key === "Escape") setOpen(false);
                  else if (e.key === "l" && e.ctrlKey) {
                    e.preventDefault();
                    setLines([]);
                  } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                    e.preventDefault();
                    const h = history.current;
                    if (!h.length) return;
                    const up = e.key === "ArrowUp";
                    const at = cursor.current === -1 ? (up ? h.length - 1 : -1) : cursor.current + (up ? -1 : 1);
                    cursor.current = at < 0 ? (up ? 0 : -1) : at >= h.length ? -1 : at;
                    setInput(cursor.current === -1 ? "" : h[cursor.current]);
                  }
                }}
                className="min-w-0 flex-1 bg-transparent text-white caret-[#ff7038] outline-none"
              />
            </label>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

function Prompt({ cwd }: { cwd: string }) {
  return (
    <span className="shrink-0 select-none">
      <span className="text-[#ff7038]">saurabh</span>
      <span className="text-white/35">@saura3h</span> <span className="text-white/60">{cwd}</span> <span className="text-white/35">$</span>
    </span>
  );
}
