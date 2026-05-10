"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { getProductById } from "@/lib/products";
import { currency } from "@/lib/utils";
import { useCommerce } from "./commerce-provider";

export function CartExperience() {
  const { cart, subtotal, updateQuantity, removeFromCart } = useCommerce();
  const delivery = subtotal > 1499 || subtotal === 0 ? 0 : 99;
  const total = subtotal + delivery;

  return (
    <div className="content-max">
      <div className="mb-10 grid gap-4 md:grid-cols-[1fr_.7fr] md:items-end">
        <div>
          <p className="eyebrow">Secure bag</p>
          <h1 className="display-type mt-3 text-[clamp(4rem,12vw,12rem)]">Cart</h1>
        </div>
        <p className="body-muted">Fast checkout stays familiar, trustworthy, and clean.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="grid gap-3">
          {cart.length ? (
            cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;

              return (
                <article key={`${item.productId}-${item.size}`} className="grid grid-cols-[96px_1fr] gap-4 border-b hairline py-4 md:grid-cols-[124px_1fr_auto]">
                  <Link href={`/product/${product.slug}`} className="image-frame aspect-[4/5]">
                    <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="124px" className="object-cover" />
                  </Link>
                  <div className="min-w-0">
                    <Link href={`/product/${product.slug}`} className="font-black uppercase hover:text-[color:var(--accent)]">{product.name}</Link>
                    <p className="mt-1 text-sm body-muted">{product.color} / {item.size}</p>
                    <p className="mt-2 font-black">{currency(product.price)}</p>
                    <div className="mt-4 inline-flex items-center rounded-full border hairline">
                      <button className="grid h-9 w-9 place-items-center" type="button" aria-label="Decrease quantity" onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}>
                        <Minus size={15} aria-hidden="true" />
                      </button>
                      <span className="grid h-9 min-w-9 place-items-center text-sm font-black">{item.quantity}</span>
                      <button className="grid h-9 w-9 place-items-center" type="button" aria-label="Increase quantity" onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}>
                        <Plus size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <button className="icon-btn self-start justify-self-end" type="button" aria-label="Remove item" onClick={() => removeFromCart(item.productId, item.size)}>
                    <Trash2 size={17} aria-hidden="true" />
                  </button>
                </article>
              );
            })
          ) : (
            <div className="panel p-8">
              <p className="text-2xl font-black">Your bag is empty.</p>
              <Link href="/collections" className="btn-primary mt-5">Shop drops</Link>
            </div>
          )}
        </div>

        <aside className="panel h-fit p-5 lg:sticky lg:top-28">
          <div className="flex items-center gap-2">
            <ShieldCheck size={19} aria-hidden="true" />
            <p className="font-black uppercase">Order summary</p>
          </div>
          <div className="mt-5 grid gap-3 border-y hairline py-5 text-sm">
            <div className="flex justify-between"><span className="body-muted">Subtotal</span><span>{currency(subtotal)}</span></div>
            <div className="flex justify-between"><span className="body-muted">Delivery</span><span>{delivery ? currency(delivery) : "Free"}</span></div>
            <div className="flex justify-between text-lg font-black"><span>Total</span><span>{currency(total)}</span></div>
          </div>
          <Link href="/checkout" className={`btn-primary mt-5 w-full ${cart.length ? "" : "pointer-events-none opacity-45"}`}>Checkout</Link>
          <p className="mt-4 text-xs body-muted">Secure payment provider-ready checkout with server validation and fraud controls in the production architecture.</p>
        </aside>
      </div>
    </div>
  );
}
