"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCommerce } from "./commerce-provider";
import { currency } from "@/lib/utils";

export function FloatingCta() {
  const { cartCount, subtotal } = useCommerce();

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 md:bottom-6">
      <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--line)] bg-[color:var(--bg-elevated)]/90 px-3 py-2 shadow-2xl backdrop-blur-xl">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[color:var(--accent)] text-black">
            <ShoppingBag size={18} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-black">{cartCount ? `${cartCount} item${cartCount > 1 ? "s" : ""} in bag` : "Metro Drop live"}</p>
            <p className="truncate text-xs body-muted">{cartCount ? currency(subtotal) : "Quick-add fresh streetwear now"}</p>
          </div>
        </div>
        <Link href={cartCount ? "/cart" : "/collections"} className="btn-primary min-h-10 shrink-0 px-4">
          {cartCount ? "Bag" : "Shop"}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
