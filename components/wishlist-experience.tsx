"use client";

import Link from "next/link";
import { products } from "@/lib/products";
import { ProductCard } from "./product-card";
import { useCommerce } from "./commerce-provider";

export function WishlistExperience() {
  const { wishlist } = useCommerce();
  const saved = products.filter((product) => wishlist.includes(product.id));

  return (
    <div className="content-max">
      <div className="mb-10 max-w-4xl">
        <p className="eyebrow">Saved fits</p>
        <h1 className="display-type mt-3 text-[clamp(4rem,12vw,12rem)]">Wishlist</h1>
        <p className="mt-5 body-muted">A fast return path for pieces worth thinking about twice.</p>
      </div>
      {saved.length ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-5">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      ) : (
        <div className="panel p-8">
          <p className="text-2xl font-black">No saved pieces yet.</p>
          <Link href="/collections" className="btn-primary mt-5">Shop collections</Link>
        </div>
      )}
    </div>
  );
}
