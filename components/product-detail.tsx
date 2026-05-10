"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { currency } from "@/lib/utils";
import { ProductCard } from "./product-card";
import { useCommerce } from "./commerce-provider";
import { getProductById } from "@/lib/products";

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { addToCart, toggleWishlist, isWishlisted, trackRecentlyViewed, recentlyViewed } = useCommerce();
  const [size, setSize] = useState(product.sizes[0]);
  const saved = isWishlisted(product.id);

  useEffect(() => {
    trackRecentlyViewed(product.id);
  }, [product.id, trackRecentlyViewed]);

  const recentProducts = useMemo(
    () =>
      recentlyViewed
        .filter((id) => id !== product.id)
        .map(getProductById)
        .filter(Boolean)
        .slice(0, 4) as Product[],
    [recentlyViewed, product.id]
  );

  return (
    <div className="content-max grid gap-10 lg:grid-cols-[1.12fr_.88fr]">
      <div className="grid gap-4 md:grid-cols-2">
        {product.images.concat(product.images).slice(0, 4).map((image, index) => (
          <div key={`${image.src}-${index}`} className={`image-frame ${index === 0 ? "md:row-span-2" : ""} aspect-[4/5]`}>
            <Image src={image.src} alt={image.alt} fill priority={index === 0} sizes="(max-width: 1024px) 48vw, 30vw" className="object-cover" />
          </div>
        ))}
      </div>

      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <p className="eyebrow">{product.collection}</p>
        <h1 className="display-type mt-3 text-[clamp(4rem,9vw,8.4rem)]">{product.name}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p className="text-2xl font-black">{currency(product.price)}</p>
          {product.compareAt ? <p className="body-muted line-through">{currency(product.compareAt)}</p> : null}
          <span className="inline-flex items-center gap-1 rounded-full border hairline px-3 py-1 text-xs font-black">
            <Star size={14} fill="currentColor" aria-hidden="true" />
            {product.rating} / {product.reviewCount}
          </span>
        </div>
        <p className="mt-5 text-lg leading-relaxed body-muted">{product.description}</p>

        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-black uppercase">Size</span>
            <span className="text-xs body-muted">{product.fit}</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {product.sizes.map((item) => {
              const soldOut = product.inventory[item] <= 0;
              return (
                <button
                  key={item}
                  type="button"
                  disabled={soldOut}
                  onClick={() => setSize(item)}
                  className={`h-12 rounded-md border text-sm font-black transition ${
                    item === size
                      ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-black"
                      : "border-[color:var(--line)] hover:border-[color:var(--accent)]"
                  } ${soldOut ? "cursor-not-allowed opacity-35" : ""}`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-[1fr_auto] gap-3">
          <button className="btn-primary min-h-14 text-base" type="button" onClick={() => addToCart(product, size)}>
            <ShoppingBag size={18} aria-hidden="true" />
            Add to cart
          </button>
          <button className="icon-btn h-14 w-14" type="button" aria-label={saved ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWishlist(product.id)}>
            <Heart size={20} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="panel p-3">
            <Truck size={18} aria-hidden="true" />
            <p className="mt-2 text-sm font-bold">Fast dispatch</p>
            <p className="text-xs body-muted">{product.delivery}</p>
          </div>
          <div className="panel p-3">
            <RotateCcw size={18} aria-hidden="true" />
            <p className="mt-2 text-sm font-bold">7-day exchange</p>
            <p className="text-xs body-muted">Pickup in eligible pin codes.</p>
          </div>
          <div className="panel p-3">
            <ShieldCheck size={18} aria-hidden="true" />
            <p className="mt-2 text-sm font-bold">Secure payment</p>
            <p className="text-xs body-muted">PCI provider-ready checkout.</p>
          </div>
        </div>

        <div className="mt-8 border-t hairline pt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm font-black uppercase">Fit</p>
              <p className="mt-2 text-sm body-muted">{product.model}</p>
              <p className="text-sm body-muted">{product.fabric}</p>
            </div>
            <div>
              <p className="text-sm font-black uppercase">Details</p>
              <ul className="mt-2 grid gap-1 text-sm body-muted">
                {product.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t hairline pt-6">
          <p className="text-sm font-black uppercase">Reviews</p>
          <div className="mt-3 grid gap-3">
            <blockquote className="panel p-4 text-sm body-muted">
              “Fit is oversized without looking sloppy. Print texture feels better than the price.”
            </blockquote>
            <blockquote className="panel p-4 text-sm body-muted">
              “Ordered at night, shipped next day. Easy exchange on size.”
            </blockquote>
          </div>
        </div>
      </aside>

      <section className="lg:col-span-2">
        <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t hairline pt-10">
          <div>
            <p className="eyebrow">Related collection logic</p>
            <h2 className="display-type mt-3 text-[clamp(3rem,7vw,7rem)]">Complete The Signal</h2>
          </div>
          <Link href={`/collections/${product.collectionSlug}`} className="btn-secondary">View collection</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-5">
          {(recentProducts.length ? recentProducts : related).map((item) => (
            <ProductCard key={item.id} product={item} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
