import Link from "next/link";
import { ArrowUpRight, Camera, Mail } from "lucide-react";
import { collections } from "@/lib/products";

export function Footer() {
  return (
    <footer className="border-t hairline px-5 py-10 md:px-10 md:py-14">
      <div className="content-max grid gap-10 md:grid-cols-[1.4fr_.8fr_.8fr]">
        <div>
          <p className="display-type text-[clamp(4rem,14vw,13rem)]">ESTILO</p>
          <p className="max-w-xl body-muted">
            Affordable streetwear drops, editorial campaigns, and fast-moving fits built for city routines.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-black uppercase text-[color:var(--accent)]">Drops</p>
          <div className="grid gap-3">
            {collections.map((collection) => (
              <Link key={collection.slug} href={`/collections/${collection.slug}`} className="flex items-center gap-2 font-bold hover:text-[color:var(--accent)]">
                {collection.title}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-black uppercase text-[color:var(--accent)]">Signal</p>
          <div className="grid gap-3">
            <Link href="/search" className="font-bold hover:text-[color:var(--accent)]">Search</Link>
            <Link href="/wishlist" className="font-bold hover:text-[color:var(--accent)]">Wishlist</Link>
            <Link href="/checkout" className="font-bold hover:text-[color:var(--accent)]">Checkout</Link>
            <span className="mt-3 flex gap-2">
              <Link className="icon-btn" href="https://www.instagram.com/" aria-label="Instagram">
                <Camera size={17} aria-hidden="true" />
              </Link>
              <Link className="icon-btn" href="mailto:studio@estilo.example" aria-label="Email">
                <Mail size={17} aria-hidden="true" />
              </Link>
            </span>
          </div>
        </div>
      </div>
      <div className="content-max mt-10 flex flex-wrap justify-between gap-4 border-t hairline pt-5 text-xs body-muted">
        <span>© 2026 ESTILO Streetwear Operating System</span>
        <span>Secure checkout architecture / CSP / RBAC-ready admin</span>
      </div>
    </footer>
  );
}
