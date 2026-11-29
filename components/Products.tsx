import CustomSection from "./CustomSection";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";
import { Spotlight } from "./Spotlight";
import { findProject } from "@/utils/constant";
import { PRODUCTS } from "@/utils/profile";
import { getProjectMetrics } from "@/utils/project-metrics";

export default function Products() {
  return (
    <CustomSection title="Products" id="products">
      <div className="grid gap-3 sm:grid-cols-2">
        {PRODUCTS.map((product, i) => (
          <Reveal key={product.title} delay={i * 0.05} className={product.wide ? "sm:col-span-2" : undefined}>
            <Spotlight>
              <ProductCard product={{ ...product, metrics: getProjectMetrics(findProject(product.title) ?? {}) }} />
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </CustomSection>
  );
}
