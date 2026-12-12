"use client";

import { Check, Copy, RotateCcw, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Tooltip } from "../beui/Tooltip";
import { editedWithin, resetEdits, setStyle } from "./edits";
import { readTranslate, useInspect, type Tool } from "./InspectProvider";
import { pageName } from "./pages";

interface Info {
  name: string;
  tag: string;
  /** The element the Type and Fill fields read and write. */
  text: HTMLElement;
  textTag: string;
  w: number;
  h: number;
  x: number;
  y: number;
  opacity: number;
  radius: number;
  font: string;
  size: number;
  weight: string;
  line: number;
  tracking: number;
  color: string;
  css: string;
}

// The site's own families, the way a designer would name them.
const FONTS: Record<string, string> = {
  Inter: "var(--font-ui)",
  "Plus Jakarta Sans": "var(--font-head)",
  "JetBrains Mono": "var(--font-code)",
  "Geist Pixel": "var(--font-pixel)",
};
const WEIGHTS = ["300", "400", "500", "600", "700", "800"];

const HINTS: Record<Tool, string> = {
  hand: "Browsing. Press V to select a layer and edit it.",
  select: "Click a layer to edit it. Double-click text to type. Arrows nudge.",
  text: "Click any text on the page to type over it.",
};

const toHex = (color: string) => {
  const m = color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  return m ? "#" + m.slice(1, 4).map((v) => (+v).toString(16).padStart(2, "0")).join("") : color;
};

// next/font may name families like "GeistPixelSquare"; show them the way a designer would.
const fontName = (family: string) =>
  (family.split(",")[0] ?? "").replace(/["']/g, "").replace(/^GeistPixel.*/, "Geist Pixel");

const round = (n: number) => Math.round(n * 10) / 10;

/** The first element inside `el` that holds its own text, or `el` itself if it does. */
function textOf(el: HTMLElement) {
  const own = (e: Element) => [...e.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
  if (own(el)) return el;
  return [...el.querySelectorAll<HTMLElement>("*")].find(own) ?? el;
}

function read(el: HTMLElement, board: HTMLElement, name: string): Info {
  const b = board.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const text = el === board ? el : textOf(el);
  const t = getComputedStyle(text);
  const s = getComputedStyle(el);
  const size = parseFloat(t.fontSize);
  const info = {
    name,
    tag: el.tagName.toLowerCase(),
    text,
    textTag: text.tagName.toLowerCase(),
    w: Math.round(r.width),
    h: Math.round(r.height),
    x: Math.round(r.left - b.left),
    y: Math.round(r.top - b.top),
    opacity: Math.round(parseFloat(s.opacity) * 100),
    radius: Math.round(parseFloat(s.borderTopLeftRadius) || 0),
    font: fontName(t.fontFamily),
    size,
    weight: t.fontWeight,
    line: round(t.lineHeight === "normal" ? size * 1.2 : parseFloat(t.lineHeight)),
    tracking: round(t.letterSpacing === "normal" ? 0 : parseFloat(t.letterSpacing)),
    color: toHex(t.color),
    css: "",
  };

  // A CSS snippet for the layer as it looks now, edits included.
  const lines: [string, string][] = [["display", s.display]];
  if (el.style.width) lines.push(["width", el.style.width]);
  if (el.style.height) lines.push(["height", el.style.height]);
  if (el.style.translate) lines.push(["translate", el.style.translate]);
  if (s.gap !== "normal" && s.gap !== "0px") lines.push(["gap", s.gap]);
  if (s.paddingTop !== "0px" || s.paddingLeft !== "0px") lines.push(["padding", `${s.paddingTop} ${s.paddingLeft}`]);
  if (info.radius) lines.push(["border-radius", `${info.radius}px`]);
  if (info.opacity < 100) lines.push(["opacity", String(info.opacity / 100)]);
  lines.push(["font-family", `"${info.font}"`], ["font-size", `${size}px`], ["font-weight", info.weight]);
  lines.push(["line-height", `${info.line}px`]);
  if (info.tracking) lines.push(["letter-spacing", `${info.tracking}px`]);
  lines.push(["color", info.color]);
  info.css = `${info.tag} {${lines.map(([k, v]) => `\n  ${k}: ${v};`).join("")}\n}`;
  return info;
}

const FIELD = "flex h-7 min-w-0 items-center gap-2 overflow-hidden rounded-md bg-canvas-raised px-2 font-mono text-[11px]";

/** A read-only field; its value flashes the accent when it changes. */
function Field({ label, value }: { label?: string; value: string | number }) {
  return (
    <div className={`${FIELD} whitespace-nowrap`}>
      {label && <span className="text-ink-3">{label}</span>}
      <b key={value} className="value-flash truncate font-normal text-ink">
        {value}
      </b>
    </div>
  );
}

/**
 * A number field. Type a value and press Enter, use the arrow keys (Shift for 10), or drag
 * the label left and right to scrub it, like in a design tool.
 */
function NumberField({
  label,
  value,
  onChange,
  min = -Infinity,
  max = Infinity,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const scrub = useRef<{ x: number; start: number } | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, round(n)));

  const commit = (raw: string) => {
    const n = parseFloat(raw);
    if (!Number.isNaN(n)) onChange(clamp(n));
    setDraft(null);
  };

  return (
    <label className={`${FIELD} focus-within:shadow-[inset_0_0_0_1px_var(--accent)]`}>
      <span
        className="cursor-ew-resize select-none text-ink-3"
        onPointerDown={(e) => {
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          scrub.current = { x: e.clientX, start: value };
        }}
        onPointerMove={(e) => {
          if (!scrub.current) return;
          const moved = Math.round((e.clientX - scrub.current.x) / 2);
          onChange(clamp(scrub.current.start + moved * (e.shiftKey ? 10 : 1)));
        }}
        onPointerUp={() => (scrub.current = null)}
        onPointerCancel={() => (scrub.current = null)}
      >
        {label}
      </span>
      <input
        inputMode="decimal"
        aria-label={label}
        value={draft ?? String(value)}
        onChange={(e) => setDraft(e.target.value)}
        onFocus={(e) => e.currentTarget.select()}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
          else if (e.key === "Escape") {
            setDraft(null);
            e.currentTarget.blur();
          } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            const step = (e.shiftKey ? 10 : 1) * (e.key === "ArrowUp" ? 1 : -1);
            setDraft(null);
            onChange(clamp(value + step));
          }
        }}
        className="w-full min-w-0 bg-transparent text-ink outline-none"
      />
    </label>
  );
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  const list = options.includes(value) ? options : [value, ...options];
  return (
    <label className={`${FIELD} relative focus-within:shadow-[inset_0_0_0_1px_var(--accent)]`}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-w-0 cursor-pointer appearance-none bg-transparent pr-4 text-ink outline-none"
      >
        {list.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <svg aria-hidden="true" viewBox="0 0 8 8" className="pointer-events-none absolute right-2 size-2 text-ink-3">
        <path d="M1 3l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </label>
  );
}

function ColorField({ value, onChange }: { value: string; onChange: (hex: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = (raw: string) => {
    const hex = raw.trim().replace(/^#?/, "#");
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) onChange(hex.toLowerCase());
    setDraft(null);
  };
  return (
    <div className={`${FIELD} focus-within:shadow-[inset_0_0_0_1px_var(--accent)]`}>
      <label className="relative size-3.5 shrink-0 cursor-pointer rounded-[3px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]" style={{ background: value }}>
        <input type="color" aria-label="Pick fill color" value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" />
      </label>
      <input
        aria-label="Fill hex"
        value={draft ?? value}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        className="w-full min-w-0 bg-transparent text-ink outline-none"
      />
    </div>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <Tooltip content={label} side="bottom">
      <button type="button" aria-label={label} onClick={onClick} className="grid size-6 place-items-center rounded-full text-ink-3 transition-colors hover:bg-canvas-raised hover:text-ink">
        {children}
      </button>
    </Tooltip>
  );
}

function Section({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="grid gap-1.5">
      <h3 className="flex items-center justify-between text-[11px] text-ink-3">
        {title}
        {aside}
      </h3>
      {children}
    </section>
  );
}

/**
 * Right panel. Reads real measured values for the selected layer (else the hovered one, else the
 * whole board). With a layer selected every field is live: changes apply to the page as you make them.
 */
export function InspectPanel() {
  const pathname = usePathname();
  const { board, target, selected, setSelected, tool, setTool, version, bump } = useInspect();
  const [info, setInfo] = useState<Info | null>(null);
  const [copied, setCopied] = useState(false);
  const subject = selected ?? target;

  // A passive effect: the board's ref is attached after this panel's layout effects run.
  useEffect(() => {
    const root = board.current;
    if (!root) return;
    const el = subject ?? root;
    const update = () => setInfo(read(el, root, subject ? (el.dataset.layer ?? "") : pageName(pathname)));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [board, subject, pathname, version]);

  const root = board.current;
  const edit = selected && info;
  const editedHere = selected ? editedWithin(selected).length > 0 : false;
  const editedCount = root ? editedWithin(root).length : 0;

  const apply = (el: HTMLElement, prop: string, value: string) => {
    setStyle(el, prop, value);
    bump();
  };
  const move = (axis: 0 | 1, to: number) => {
    if (!selected || !info) return;
    const t = readTranslate(selected);
    t[axis] += to - (axis ? info.y : info.x);
    apply(selected, "translate", `${t[0]}px ${t[1]}px`);
  };
  const copyCss = async () => {
    if (!info) return;
    await navigator.clipboard?.writeText(info.css).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <aside
      aria-label="Inspect"
      className="inspect-panel fixed bottom-0 right-0 top-11 z-30 hidden w-60 overflow-y-auto border-l border-edge bg-canvas [scrollbar-width:none] min-[1200px]:block"
    >
      <div className="flex items-center justify-between px-4 pb-1.5 pt-3">
        <h2 className="text-[11px] font-medium text-ink-2">Inspect</h2>
        {!selected && editedCount > 0 && (
          <button
            type="button"
            onClick={() => {
              resetEdits();
              bump();
            }}
            className="text-[11px] text-ink-3 transition-colors hover:text-ink"
          >
            Reset {editedCount} {editedCount === 1 ? "change" : "changes"}
          </button>
        )}
      </div>
      <p className="px-4 pb-3 text-[11px] leading-[1.5] text-ink-3">
        {tool === "hand" ? (
          <>
            Browsing.{" "}
            <button type="button" onClick={() => setTool("select")} className="text-ink-2 underline decoration-edge underline-offset-2 hover:text-ink">
              Press V
            </button>{" "}
            to select a layer and edit it.
          </>
        ) : (
          HINTS[tool]
        )}
      </p>
      {info && (
        <div className="grid gap-4 border-t border-edge px-4 pb-4 pt-3">
          <div className="flex items-center justify-between gap-2">
            <b className="truncate text-[13px] font-medium">{info.name}</b>
            {selected ? (
              <div className="-mr-1.5 flex shrink-0 items-center">
                {editedHere && (
                  <IconButton
                    label="Reset changes"
                    onClick={() => {
                      resetEdits(selected);
                      bump();
                    }}
                  >
                    <RotateCcw size={12} />
                  </IconButton>
                )}
                <IconButton label="Deselect (Esc)" onClick={() => setSelected(null)}>
                  <X size={13} />
                </IconButton>
              </div>
            ) : (
              <span className="font-mono text-[11px] text-ink-3">{subject ? (subject.dataset.kind === "component" ? "component" : info.tag) : "frame"}</span>
            )}
          </div>

          <Section title="Layout">
            <div className="grid grid-cols-2 gap-1.5">
              {edit ? (
                <>
                  <NumberField label="W" value={info.w} min={1} onChange={(n) => apply(selected, "width", `${n}px`)} />
                  <NumberField label="H" value={info.h} min={1} onChange={(n) => apply(selected, "height", `${n}px`)} />
                  <NumberField label="X" value={info.x} onChange={(n) => move(0, n)} />
                  <NumberField label="Y" value={info.y} onChange={(n) => move(1, n)} />
                </>
              ) : (
                <>
                  <Field label="W" value={info.w} />
                  <Field label="H" value={info.h} />
                  <Field label="X" value={info.x} />
                  <Field label="Y" value={info.y} />
                </>
              )}
            </div>
          </Section>

          {edit && (
            <Section title="Appearance">
              <div className="grid grid-cols-2 gap-1.5">
                <NumberField label="%" value={info.opacity} min={0} max={100} onChange={(n) => apply(selected, "opacity", String(n / 100))} />
                <NumberField label="R" value={info.radius} min={0} onChange={(n) => apply(selected, "border-radius", `${n}px`)} />
              </div>
            </Section>
          )}

          <Section title="Type" aside={edit && <span className="font-mono">{info.textTag}</span>}>
            {edit ? (
              <>
                <SelectField label="Font" value={info.font} options={Object.keys(FONTS)} onChange={(v) => apply(info.text, "font-family", FONTS[v] ?? v)} />
                <div className="grid grid-cols-2 gap-1.5">
                  <NumberField label="Size" value={info.size} min={1} onChange={(n) => apply(info.text, "font-size", `${n}px`)} />
                  <SelectField label="Weight" value={info.weight} options={WEIGHTS} onChange={(v) => apply(info.text, "font-weight", v)} />
                  <NumberField label="LH" value={info.line} min={0} onChange={(n) => apply(info.text, "line-height", `${n}px`)} />
                  <NumberField label="LS" value={info.tracking} onChange={(n) => apply(info.text, "letter-spacing", `${n}px`)} />
                </div>
              </>
            ) : (
              <>
                <Field value={info.font} />
                <div className="grid grid-cols-2 gap-1.5">
                  <Field label="Size" value={info.size} />
                  <Field label="Weight" value={info.weight} />
                </div>
              </>
            )}
          </Section>

          <Section title="Fill">
            {edit ? (
              <ColorField value={info.color} onChange={(hex) => apply(info.text, "color", hex)} />
            ) : (
              <div className={FIELD}>
                <span className="size-3 shrink-0 rounded-[3px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]" style={{ background: info.color }} />
                <b key={info.color} className="value-flash font-normal">
                  {info.color}
                </b>
              </div>
            )}
          </Section>

          <Section
            title="CSS"
            aside={
              <span className="-my-1 -mr-1.5">
                <IconButton label={copied ? "Copied" : "Copy CSS"} onClick={copyCss}>
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                </IconButton>
              </span>
            }
          >
            <pre className="m-0 whitespace-pre-wrap rounded-md bg-canvas-raised p-2 font-mono text-[11px] leading-[1.7] text-ink-2">
              <span className="text-accent">{info.tag}</span>
              {info.css.slice(info.tag.length)}
            </pre>
          </Section>
        </div>
      )}
    </aside>
  );
}
