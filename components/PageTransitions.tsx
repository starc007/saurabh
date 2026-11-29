"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";

type Navigate = (href: string) => void;
const PageTransitionContext = createContext<Navigate | null>(null);

/**
 * Wraps client navigation in a View Transition so pages animate out and in
 * (CSS in globals.css under html[data-vt="page"]). The transition waits for
 * the new route to render before it captures the incoming page.
 */
export function PageTransitions({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef<(() => void) | null>(null);

  // The new route has rendered: let the transition capture it.
  useEffect(() => {
    pending.current?.();
    pending.current = null;
  }, [pathname]);

  const navigate = useCallback<Navigate>(
    (href) => {
      const root = document.documentElement;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduce) {
        router.push(href);
        return;
      }
      root.dataset.vt = "page";
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            pending.current = resolve;
            router.push(href);
            // Never hold the page frozen if the route doesn't change.
            setTimeout(resolve, 1500);
          }),
      );
      transition.finished.finally(() => delete root.dataset.vt);
    },
    [router],
  );

  return <PageTransitionContext.Provider value={navigate}>{children}</PageTransitionContext.Provider>;
}

export const usePageTransition = () => useContext(PageTransitionContext);
