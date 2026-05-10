"use client";

import { useMemo } from "react";
import { getProductById, products, trendingSlugs, getProductsBySlugs } from "@/lib/products";
import { ProductCard } from "./product-card";
import { useCommerce } from "./commerce-provider";

export function SmartRecommendations() {
  const { recentlyViewed, wishlist } = useCommerce();

  const recommended = useMemo(() => {
    const signalProducts = [...recentlyViewed, ...wishlist].map(getProductById).filter(Boolean);
    const tags = new Set(signalProducts.flatMap((product) => product?.tags ?? []));

    if (!tags.size) return getProductsBySlugs(trendingSlugs);

    return products
      .filter((product) => !recentlyViewed.includes(product.id))
      .map((product) => ({
        product,
        score: product.tags.filter((tag) => tags.has(tag)).length + product.rating / 10
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(({ product }) => product);
  }, [recentlyViewed, wishlist]);

  return (
    <section className="section-pad pt-0">
      <div className="content-max">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Smart recommendation layer</p>
            <h2 className="display-type mt-3 text-[clamp(3.2rem,8vw,8rem)]">For Your Next Fit</h2>
          </div>
          <p className="max-w-md body-muted">Signals come from recently viewed products, wishlist saves, collection affinity, and product tags.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-5">
          {recommended.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
