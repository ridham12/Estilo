"use client";

import { SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";

type SortMode = "featured" | "price-low" | "price-high" | "rating";

export function CollectionExperience({ products }: { products: Product[] }) {
  const [size, setSize] = useState("all");
  const [tag, setTag] = useState("all");
  const [sort, setSort] = useState<SortMode>("featured");

  const sizes = useMemo(() => ["all", ...Array.from(new Set(products.flatMap((product) => product.sizes)))], [products]);
  const tags = useMemo(() => ["all", ...Array.from(new Set(products.flatMap((product) => product.tags))).slice(0, 10)], [products]);

  const filtered = useMemo(() => {
    const result = products
      .filter((product) => size === "all" || product.sizes.includes(size))
      .filter((product) => tag === "all" || product.tags.includes(tag));

    if (sort === "price-low") return [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high") return [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") return [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [products, size, tag, sort]);

  return (
    <>
      <div className="sticky top-[90px] z-30 mb-8 rounded-full border hairline bg-[color:var(--bg-elevated)]/88 p-2 backdrop-blur-xl">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[color:var(--accent)] text-black">
            <SlidersHorizontal size={17} aria-hidden="true" />
          </span>
          <select
            className="h-10 rounded-full border hairline bg-transparent px-3 text-sm font-bold outline-none"
            value={size}
            onChange={(event) => setSize(event.target.value)}
            aria-label="Size"
          >
            {sizes.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All sizes" : item}
              </option>
            ))}
          </select>
          <select
            className="h-10 rounded-full border hairline bg-transparent px-3 text-sm font-bold outline-none"
            value={tag}
            onChange={(event) => setTag(event.target.value)}
            aria-label="Style"
          >
            {tags.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All styles" : item}
              </option>
            ))}
          </select>
          <select
            className="h-10 rounded-full border hairline bg-transparent px-3 text-sm font-bold outline-none"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortMode)}
            aria-label="Sort"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price low</option>
            <option value="price-high">Price high</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 md:gap-5">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} compact />
        ))}
      </div>
    </>
  );
}
