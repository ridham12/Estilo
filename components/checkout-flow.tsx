"use client";

import { CreditCard, LockKeyhole, ShieldCheck, Truck } from "lucide-react";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useCommerce } from "./commerce-provider";
import { currency } from "@/lib/utils";

export function CheckoutFlow() {
  const { cartCount, subtotal, clearCart } = useCommerce();
  const [complete, setComplete] = useState(false);
  const delivery = subtotal > 1499 || subtotal === 0 ? 0 : 99;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setComplete(true);
    clearCart();
  };

  if (complete) {
    return (
      <div className="content-max">
        <div className="panel max-w-2xl p-8">
          <p className="eyebrow">Order locked</p>
          <h1 className="display-type mt-3 text-[clamp(4rem,10vw,9rem)]">Confirmed</h1>
          <p className="mt-5 body-muted">Demo order placed. Production checkout would hand payment to a PCI-compliant provider and persist the order server-side.</p>
          <Link href="/collections" className="btn-primary mt-6">Shop more</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="content-max">
      <div className="mb-10 max-w-4xl">
        <p className="eyebrow">Trust-first checkout</p>
        <h1 className="display-type mt-3 text-[clamp(4rem,12vw,12rem)]">Checkout</h1>
      </div>

      <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="grid gap-5">
          <section className="panel p-5">
            <div className="mb-5 flex items-center gap-2">
              <Truck size={19} aria-hidden="true" />
              <h2 className="font-black uppercase">Delivery</h2>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <input required placeholder="Full name" className="rounded-md border hairline bg-transparent px-4 py-3 outline-none" />
              <input required type="email" placeholder="Email" className="rounded-md border hairline bg-transparent px-4 py-3 outline-none" />
              <input required placeholder="Phone" className="rounded-md border hairline bg-transparent px-4 py-3 outline-none" />
              <input required placeholder="PIN code" className="rounded-md border hairline bg-transparent px-4 py-3 outline-none" />
              <input required placeholder="Address" className="rounded-md border hairline bg-transparent px-4 py-3 outline-none md:col-span-2" />
            </div>
          </section>

          <section className="panel p-5">
            <div className="mb-5 flex items-center gap-2">
              <CreditCard size={19} aria-hidden="true" />
              <h2 className="font-black uppercase">Payment</h2>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <label className="rounded-md border hairline p-4">
                <input name="payment" type="radio" defaultChecked className="mr-2 accent-[color:var(--accent)]" />
                UPI
              </label>
              <label className="rounded-md border hairline p-4">
                <input name="payment" type="radio" className="mr-2 accent-[color:var(--accent)]" />
                Card
              </label>
              <label className="rounded-md border hairline p-4">
                <input name="payment" type="radio" className="mr-2 accent-[color:var(--accent)]" />
                COD
              </label>
            </div>
          </section>
        </div>

        <aside className="panel h-fit p-5 lg:sticky lg:top-28">
          <div className="flex items-center gap-2">
            <LockKeyhole size={19} aria-hidden="true" />
            <p className="font-black uppercase">Secure summary</p>
          </div>
          <div className="mt-5 grid gap-3 border-y hairline py-5 text-sm">
            <div className="flex justify-between"><span className="body-muted">Items</span><span>{cartCount}</span></div>
            <div className="flex justify-between"><span className="body-muted">Subtotal</span><span>{currency(subtotal)}</span></div>
            <div className="flex justify-between"><span className="body-muted">Delivery</span><span>{delivery ? currency(delivery) : "Free"}</span></div>
            <div className="flex justify-between text-lg font-black"><span>Total</span><span>{currency(subtotal + delivery)}</span></div>
          </div>
          <button className="btn-primary mt-5 w-full" type="submit" disabled={!cartCount}>
            <ShieldCheck size={17} aria-hidden="true" />
            Place order
          </button>
          <p className="mt-4 text-xs body-muted">Branded, but intentionally familiar. Sensitive data belongs with the payment provider.</p>
        </aside>
      </form>
    </div>
  );
}
