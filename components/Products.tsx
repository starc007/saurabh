import CustomSection from "./CustomSection";
import { ProductCard, type Product } from "./ProductCard";
import { Reveal } from "./Reveal";
import { Spotlight } from "./Spotlight";
import { findProject } from "@/utils/constant";
import { getProjectMetrics } from "@/utils/project-metrics";

const metricsFor = (title: string) => getProjectMetrics(findProject(title) ?? {});

const PRODUCTS: Product[] = [
  {
    title: "Tracwell",
    domain: "tracwell.app",
    description: "Agent-first product analytics. Ask your agent which traffic brings signups and payments.",
    metrics: metricsFor("Tracwell"),
    image: { src: "/projects/tracwell.png", width: 1600, height: 900 },
    wide: true,
  },
  {
    title: "beUI",
    domain: "beui.dev",
    description: "Free, open-source motion components for React and React Native.",
    metrics: metricsFor("beUI"),
    image: { src: "/projects/beui.png", width: 1600, height: 900 },
  },
  {
    title: "beUI Pro",
    domain: "pro.beui.dev",
    description: "Production-ready blocks, pages, and templates, with lifetime access.",
    metrics: metricsFor("beUI Pro"),
    image: { src: "/projects/beui-pro.png", width: 1600, height: 900 },
  },
  {
    title: "dotsafe",
    domain: "dotsafe.dev",
    description:
      "A local-first secret manager for developers. Your .env files stay encrypted on your machine, and AI agents run with your keys without seeing them.",
    metrics: [],
    image: { src: "/projects/dotsafe.png", width: 1600, height: 900 },
    wide: true,
  },
];

export default function Products() {
  return (
    <CustomSection title="Products" id="products">
      <div className="grid gap-3 sm:grid-cols-2">
        {PRODUCTS.map((product, i) => (
          <Reveal key={product.title} delay={i * 0.05} className={product.wide ? "sm:col-span-2" : undefined}>
            <Spotlight>
              <ProductCard product={product} />
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </CustomSection>
  );
}
