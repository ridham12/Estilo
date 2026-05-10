"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { products } from "@/lib/products";
import { searchProducts } from "@/lib/search";
import { currency } from "@/lib/utils";

type CommandSearchProps = {
  open: boolean;
  onClose: () => void;
};

const prompts = ["oversized black tee", "campus hoodie", "cargo pants", "night market layer"];

export function CommandSearch({ open, onClose }: CommandSearchProps) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchProducts(query).slice(0, 6), [query]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] bg-black/52 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="mx-auto mt-20 w-full max-w-3xl panel p-3 shadow-2xl"
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b hairline px-3 py-3">
              <Search size={20} aria-hidden="true" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search fits, colors, drops"
                className="w-full bg-transparent text-base outline-none placeholder:text-[color:var(--muted)]"
              />
              <button className="icon-btn h-9 w-9" type="button" aria-label="Close search" onClick={onClose}>
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 px-3 py-3">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  className="rounded-full border hairline px-3 py-1 text-xs text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--text)]"
                  type="button"
                  onClick={() => setQuery(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>

            <div className="grid gap-2 p-2 sm:grid-cols-2">
              {(query ? results : products.slice(0, 6)).map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="group grid grid-cols-[72px_1fr_auto] items-center gap-3 rounded-md border border-transparent p-2 transition hover:border-[color:var(--line)] hover:bg-[color:var(--bg-soft)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-md">
                    <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="72px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{product.name}</p>
                    <p className="text-xs body-muted">{product.collection} / {product.fit}</p>
                  </div>
                  <p className="text-sm font-black text-[color:var(--accent)]">{currency(product.price)}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
