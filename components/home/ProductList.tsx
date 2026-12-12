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
      <div className="grid gap-3 pt-1.5 sm:grid-cols-2">
        {PRODUCTS.map((p, i) => {
          const metric = getProjectMetrics(findProject(p.title) ?? {})[0];
          const l = layer(p.title, "image", 0.68 + i * 0.05);
          return (
            <a
              key={p.title}
              href={`https://${p.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              {...l}
              style={{ ...l.style, ["--brand" as string]: p.brand[0] }}
              className="product-card group flex flex-col rounded-2xl p-1.5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image.src}
                alt={`${p.title} website`}
                width={p.image.width}
                height={p.image.height}
                loading="lazy"
                className="aspect-[16/9] w-full rounded-[10px] object-cover object-top shadow-[0_0_0_1px_rgb(0_0_0/0.06)]"
              />
              <div className="flex flex-1 flex-col px-2 pb-1.5 pt-3">
                <div className="flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt="" width={18} height={18} className="size-[18px] shrink-0 rounded-full object-cover" />
                  <h3 className="text-[14px] font-medium tracking-[-0.015em]">{p.title}</h3>
                  <ArrowUpRight size={14} className="work-arrow ml-auto text-ink-3" aria-hidden="true" />
                </div>
                <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.5] text-ink-2">{p.description}</p>
                <p className="mt-auto pt-3 font-mono text-[10.5px] text-ink-3">{metric ?? p.domain}</p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
