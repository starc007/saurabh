export type Theme = "light" | "dark";

/** The theme on screen: the saved choice if there is one, else the system's. */
export function currentTheme(): Theme {
  const saved = document.documentElement.dataset.theme;
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Sets and saves the theme. Transitions are paused for a frame so every surface flips together. */
export function setTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.themeSwitching = "";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
  requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.themeSwitching));
}

export const toggleTheme = () => setTheme(currentTheme() === "dark" ? "light" : "dark");
