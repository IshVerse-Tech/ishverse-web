/**
 * Module: ProductCard
 * Context: See docs/design/DESIGN-SYSTEM.md (Mobile navigation) — product showcase cards.
 * Each card shows the product itself and states availability. The whole card
 * opens the product's landing page through one link.
 * Exports: LocalizedProduct, ProductCard
 */
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/site";
import { ProductDestination } from "./product-destination";
import { ProductVisual } from "./product-visual";

export type LocalizedProduct = {
  id: Product["id"];
  name: string;
  status: Product["status"];
  domain: string;
  oneLiner: string;
  href: string;
  path: string;
  availability: string;
  visit: string;
};

export function ProductCard({ product }: { product: LocalizedProduct }) {
  const wide = product.id === "rize";
  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-divider bg-surface transition-colors duration-300 hover:border-accent/50 ${
        wide ? "lg:flex-row lg:items-stretch" : ""
      }`}
    >
      <div className={`flex flex-col p-6 sm:p-8 ${wide ? "lg:w-2/5 lg:justify-center" : ""}`}>
        <p className="text-xs font-medium uppercase tracking-wider text-fg-secondary">
          {product.domain}
        </p>
        <h3 className="mt-2 text-3xl font-bold tracking-tight">{product.name}</h3>
        <p className="mt-3 max-w-prose leading-relaxed text-fg">{product.oneLiner}</p>
        <p className="mt-4 flex items-center gap-2 text-sm text-gold-text">
          <span
            aria-hidden
            className={`size-2 shrink-0 rounded-full border border-gold ${
              product.status === "live" ? "bg-gold" : ""
            }`}
          />
          {product.availability}
        </p>
        <ProductDestination
          href={product.href}
          path={product.path}
          className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-accent-text after:absolute after:inset-0 after:z-10 after:rounded-3xl"
        >
          {product.visit}
          <ArrowUpRight
            size={18}
            className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden
          />
        </ProductDestination>
      </div>
      <div className={`mt-auto min-w-0 ${wide ? "lg:my-auto lg:w-3/5" : ""}`}>
        <ProductVisual id={product.id} />
      </div>
    </article>
  );
}
