import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { ParallaxShot } from "./ParallaxShot";

export interface Product {
  title: string;
  domain: string;
  description: string;
  metrics: string[];
  image?: { src: string; width: number; height: number };
  icon?: LucideIcon;
  wide?: boolean;
}

export function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon;
  return (
    <a
      href={`https://${product.domain}`}
      target="_blank"
      rel="noopener noreferrer"
      className="product-card group flex h-full flex-col rounded-2xl border border-edge p-2 transition-colors duration-200 ease-out"
    >
      {product.image ? (
        <div
          className={cn(
            "overflow-hidden rounded-lg bg-canvas-raised",
            product.wide ? "px-6 pt-6 sm:px-10 sm:pt-8" : "px-5 pt-5",
          )}
        >
          {/* The shot hangs below the clipped frame, so the parallax never opens a gap. */}
          <ParallaxShot distance={10}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image.src}
              alt={`${product.title} website`}
              width={product.image.width}
              height={product.image.height}
              loading="lazy"
              className="product-shot -mb-4 block aspect-[16/9] w-full rounded-t-md border border-b-0 border-edge-subtle object-cover object-top"
            />
          </ParallaxShot>
        </div>
      ) : (
        Icon && (
          <span className="m-2 grid size-9 place-items-center rounded-full bg-canvas-raised text-ink-2" aria-hidden="true">
            <Icon size={16} strokeWidth={1.75} />
          </span>
        )
      )}
      <div className="flex flex-1 flex-col px-2 pb-1.5 pt-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[14px] font-medium tracking-[-0.02em] text-ink">{product.title}</h3>
          <span className="flex items-center gap-1 font-mono text-[10px] text-ink-3">
            {product.domain}
            <ArrowUpRight size={12} className="product-arrow" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-1 text-[12px] leading-[1.6] text-ink-2">{product.description}</p>
        {product.metrics.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-2 text-[11px] text-accent">
            {product.metrics.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}
