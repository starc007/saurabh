import { ArrowUpRight } from "lucide-react";
import { findProject } from "@/utils/constant";
import { PRODUCTS } from "@/utils/profile";
import { getProjectMetrics } from "@/utils/project-metrics";
import { layer } from "@/utils/layer";
import { SectionLabel } from "./SectionLabel";

export function ProductList() {
  return (
    <section aria-labelledby="products">
      <SectionLabel id="products" title="Products" aside={String(PRODUCTS.length).padStart(2, "0")} delay={0.62} />
      {PRODUCTS.map((p, i) => {
        const metric = getProjectMetrics(findProject(p.title) ?? {})[0];
        return (
          <a
            key={p.title}
            href={`https://${p.domain}`}
            target="_blank"
            rel="noopener noreferrer"
            {...layer(p.title, "image", 0.68 + i * 0.06)}
            className="row-link grid grid-cols-[64px_1fr] items-center gap-3 border-t border-edge py-2 sm:grid-cols-[72px_1fr_auto]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image.src}
              alt={`${p.title} website`}
              width={p.image.width}
              height={p.image.height}
              loading="lazy"
              className="aspect-[16/10] w-full rounded-[5px] object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/0.06)]"
            />
            <div className="min-w-0">
              <h3 className="row-title text-[13px] font-medium tracking-[-0.015em] transition-colors">{p.title}</h3>
              <p className="truncate text-[12px] text-ink-2">{p.description}</p>
            </div>
            <span className="hidden items-center gap-1 whitespace-nowrap font-mono text-[10.5px] text-ink-3 sm:flex">
              {metric ?? p.domain}
              <ArrowUpRight size={12} className="work-arrow" aria-hidden="true" />
            </span>
          </a>
        );
      })}
    </section>
  );
}
