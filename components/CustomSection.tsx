import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export default function CustomSection({
  title,
  action,
  children,
  id,
  className = "",
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section className={`mb-16 scroll-mt-6 ${className}`} id={id} aria-label={title}>
      <Reveal>
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="text-[12px] text-ink-3">{title}</h2>
          {action}
        </div>
        {children}
      </Reveal>
    </section>
  );
}
