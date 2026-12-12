/**
 * Live edits made from the Inspect panel. Every change is an inline style (or typed text) on the
 * real element, and the first touch saves what was there, so a reset puts the page back exactly.
 * Nothing is saved: a reload or a page change starts clean.
 */

interface Saved {
  style: string | null;
  /** For typed text: the element's original child nodes and each text node's original data. */
  children?: ChildNode[];
  texts?: [Text, string][];
}

const saved = new Map<HTMLElement, Saved>();

function remember(el: HTMLElement) {
  if (!saved.has(el)) saved.set(el, { style: el.getAttribute("style") });
  return saved.get(el)!;
}

/** Sets one inline CSS property, saving the element's original style first. */
export function setStyle(el: HTMLElement, prop: string, value: string) {
  remember(el);
  el.style.setProperty(prop, value);
}

/** Saves an element's text before it's typed over, so a reset can restore the same nodes React owns. */
export function rememberText(el: HTMLElement) {
  const entry = remember(el);
  if (entry.children) return;
  entry.children = [...el.childNodes];
  const texts: [Text, string][] = [];
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) texts.push([n as Text, (n as Text).data]);
  entry.texts = texts;
}

function restore(el: HTMLElement, entry: Saved) {
  if (entry.style === null) el.removeAttribute("style");
  else el.setAttribute("style", entry.style);
  if (entry.children) {
    el.replaceChildren(...entry.children);
    for (const [node, data] of entry.texts ?? []) node.data = data;
  }
  saved.delete(el);
}

/** Every edited element inside `root` (the element itself included). */
export const editedWithin = (root: HTMLElement) => [...saved.keys()].filter((el) => root.contains(el));

export const hasEdits = (root: HTMLElement) => editedWithin(root).length > 0;

/** Puts back everything edited inside `root`, or everything at all. */
export function resetEdits(root?: HTMLElement) {
  for (const [el, entry] of [...saved]) if (!root || root.contains(el)) restore(el, entry);
}

/** Forgets elements that have left the page (after a page change). */
export function pruneEdits() {
  for (const el of [...saved.keys()]) if (!el.isConnected) saved.delete(el);
}
