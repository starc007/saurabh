export const PAGES = [
  { href: "/", name: "Home" },
  { href: "/projects", name: "Projects" },
] as const;

export const pageName = (pathname: string) =>
  [...PAGES].reverse().find((p) => (p.href === "/" ? pathname === "/" : pathname.startsWith(p.href)))?.name ?? "Home";
