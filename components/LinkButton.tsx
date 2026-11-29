import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

const VARIANTS = {
  primary: "bg-accent text-canvas hover:opacity-90",
  outline: "border border-edge text-ink hover:bg-canvas-raised",
} as const;

export function LinkButton({
  href,
  variant = "outline",
  children,
  className,
}: {
  href: string;
  variant?: keyof typeof VARIANTS;
  children: ReactNode;
  className?: string;
}) {
  const external = href.startsWith("http") || href.endsWith(".pdf");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-[background-color,opacity,transform] duration-150 ease-out active:scale-[0.97]",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
