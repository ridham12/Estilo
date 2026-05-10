import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";

export function ProductStrip({ title, eyebrow, products }: { title: string; eyebrow: string; products: Product[] }) {
  return (
    <section className="section-pad">
      <div className="content-max">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="display-type mt-3 text-[clamp(3.2rem,8vw,8rem)]">{title}</h2>
          </div>
          <p className="max-w-md body-muted">Quick-add sizing, image swap, wishlist, and collection-aware product logic.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-5">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 2} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
