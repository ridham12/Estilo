"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { currency, percentageOff } from "@/lib/utils";
import { useCommerce } from "./commerce-provider";

export function ProductCard({ product, priority = false, compact = false }: { product: Product; priority?: boolean; compact?: boolean }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCommerce();
  const [size, setSize] = useState(product.sizes[0]);
  const [hovered, setHovered] = useState(false);
  const off = useMemo(() => percentageOff(product.price, product.compareAt), [product]);
  const saved = isWishlisted(product.id);

  return (
    <motion.article
      className="group relative"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="FIT"
    >
      <div className="image-frame scanline aspect-[4/5] bg-[color:var(--bg-soft)]">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <Image
            src={hovered && product.images[1] ? product.images[1].src : product.images[0].src}
            alt={hovered && product.images[1] ? product.images[1].alt : product.images[0].alt}
            fill
            priority={priority}
            sizes={compact ? "(max-width: 768px) 48vw, 22vw" : "(max-width: 768px) 86vw, 26vw"}
            className="object-cover transition duration-500 group-hover:scale-[1.035]"
          />
        </Link>
        <div className="absolute left-2 top-2 flex flex-wrap gap-2">
          {product.badge ? (
            <span className="rounded-full bg-[color:var(--bg)] px-2.5 py-1 text-[10px] font-black uppercase text-[color:var(--text)]">
              {product.badge}
            </span>
          ) : null}
          {off ? (
            <span className="rounded-full bg-[color:var(--accent)] px-2.5 py-1 text-[10px] font-black uppercase text-black">
              {off}% off
            </span>
          ) : null}
        </div>
        <button
          className="absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/42 text-white backdrop-blur-md transition hover:border-[color:var(--accent)] hover:bg-[color:var(--accent)] hover:text-black"
          type="button"
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
        </button>
        <div className="absolute inset-x-2 bottom-2 hidden translate-y-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <div className="flex min-w-0 overflow-x-auto rounded-full border border-white/15 bg-black/55 p-1 backdrop-blur-md no-scrollbar">
              {product.sizes.map((item) => (
                <button
                  key={item}
                  className={`min-w-9 rounded-full px-2 py-1 text-xs font-black transition ${
                    item === size ? "bg-white text-black" : "text-white hover:bg-white/14"
                  }`}
                  type="button"
                  onClick={() => setSize(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              className="grid h-11 w-11 place-items-center rounded-full bg-[color:var(--accent)] text-black transition hover:scale-105"
              type="button"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => addToCart(product, size)}
              data-cursor="ADD"
            >
              <Plus size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-[1fr_auto] gap-3">
        <div className="min-w-0">
          <Link href={`/product/${product.slug}`} className="block truncate font-black uppercase leading-tight hover:text-[color:var(--accent)]">
            {product.name}
          </Link>
          <p className="mt-1 truncate text-xs body-muted">{product.color} / {product.fit}</p>
        </div>
        <div className="text-right">
          <p className="font-black">{currency(product.price)}</p>
          {product.compareAt ? <p className="text-xs body-muted line-through">{currency(product.compareAt)}</p> : null}
        </div>
      </div>

      {!compact ? (
        <button className="btn-secondary mt-3 w-full md:hidden" type="button" onClick={() => addToCart(product, size)}>
          <ShoppingBag size={16} aria-hidden="true" />
          Add
        </button>
      ) : null}
    </motion.article>
  );
}
