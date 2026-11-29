"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

type Theme = "dark" | "light";
type Origin = { x: number; y: number };
const ThemeContext = createContext<{ theme: Theme; toggle: (origin?: Origin) => void }>({ theme: "light", toggle: () => {} });

function subscribe(callback: () => void) {
  const sync = (event: StorageEvent) => {
    if (event.key !== "theme" && event.key !== null) return;
    document.documentElement.classList.toggle("dark", event.newValue === "dark");
    callback();
  };
  window.addEventListener("themechange", callback);
  window.addEventListener("storage", sync);
  return () => {
    window.removeEventListener("themechange", callback);
    window.removeEventListener("storage", sync);
  };
}

function snapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme() {
  const next = snapshot() === "dark" ? "light" : "dark";
  document.documentElement.classList.toggle("dark", next === "dark");
  try { localStorage.setItem("theme", next); } catch { /* Theme still works when storage is unavailable. */ }
  window.dispatchEvent(new Event("themechange"));
}

/**
 * Flips the theme. Where View Transitions exist, the new theme is revealed as a
 * circle growing from `origin` (the toggle button); otherwise it switches instantly.
 */
function toggle(origin?: Origin) {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) return applyTheme();

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  root.dataset.vt = "theme";
  const transition = document.startViewTransition(applyTheme);
  transition.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 560, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
  transition.finished.finally(() => delete root.dataset.vt);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, snapshot, () => "light" as const);
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
