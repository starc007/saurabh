"use client";

import type { ReactNode } from "react";
import { rememberText } from "./edits";
import { useInspect } from "./InspectProvider";
import { SelectionBox } from "./SelectionBox";

const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** The innermost element under the pointer that holds its own text, so typing never wipes markup. */
function textElement(from: HTMLElement, board: HTMLElement) {
  for (let el: HTMLElement | null = from; el && el !== board; el = el.parentElement) {
    const ownText = [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
    if (ownText && [...el.children].every((c) => c instanceof HTMLBRElement || !c.textContent?.trim())) return el;
  }
  return null;
}

/** Makes one piece of copy typeable in place. Enter or Esc, or clicking away, finishes. */
function editText(el: HTMLElement, onDone: () => void) {
  rememberText(el);
  el.contentEditable = "plaintext-only";
  el.spellcheck = false;
  el.dataset.editing = "";
  el.focus();
  const range = document.createRange();
  range.selectNodeContents(el);
  window.getSelection()?.removeAllRanges();
  window.getSelection()?.addRange(range);
  const finish = () => {
    el.removeAttribute("contenteditable");
    delete el.dataset.editing;
    el.removeEventListener("keydown", onKey);
    onDone();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      el.blur();
    }
  };
  el.addEventListener("keydown", onKey);
  el.addEventListener("blur", finish, { once: true });
}

/** The page itself: a light frame on the desk. Hovering a layer outlines it; the tools decide what a click does. */
export function Board({ children }: { children: ReactNode }) {
  const { board, setTarget, setSelected, tool, setTool, bump } = useInspect();
  const root = () => board.current;

  return (
    <article
      ref={board}
      data-tool={tool}
      className="board relative mx-auto w-full max-w-160 bg-canvas px-5 pb-6 pt-7 shadow-[0_0_0_1px_rgb(0_0_0/0.05)] sm:px-10 sm:pb-8 sm:pt-9"
      onPointerMove={(e) => {
        if (!canHover()) return;
        const el = (e.target as HTMLElement).closest<HTMLElement>("[data-layer]");
        setTarget(el && root()?.contains(el) ? el : null);
      }}
      onPointerLeave={() => setTarget(null)}
      // With Select or Text on, a click edits instead of following links.
      onClickCapture={(e) => {
        const board = root();
        if (tool === "hand" || !board) return;
        const from = e.target as HTMLElement;
        if (from.isContentEditable) return;
        e.preventDefault();
        e.stopPropagation();
        const layer = from.closest<HTMLElement>("[data-layer]");
        setSelected(layer && board.contains(layer) ? layer : null);
        if (tool === "text") {
          const text = textElement(from, board);
          if (text) editText(text, bump);
        }
      }}
      onDoubleClickCapture={(e) => {
        const board = root();
        if (tool !== "select" || !board) return;
        const text = textElement(e.target as HTMLElement, board);
        if (!text) return;
        e.preventDefault();
        setTool("text");
        editText(text, bump);
      }}
      onInput={bump}
    >
      {children}
      <SelectionBox />
    </article>
  );
}
