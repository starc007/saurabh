import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/** A link styled as a button. Styles live in globals.css (.btn) so plain buttons can share them. */
export function LinkButton({
  href,
  variant = "outline",
  children,
  className,
}: {
  href: string;
  variant?: "primary" | "outline";
  children: ReactNode;
  className?: string;
}) {
  const external = href.startsWith("http") || href.endsWith(".pdf");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn("btn", variant === "primary" ? "btn-primary" : "btn-outline", className)}
    >
      {children}
    </a>
  );
}
