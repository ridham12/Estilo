"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { collections } from "@/lib/products";
import { useCommerce } from "./commerce-provider";
import { CommandSearch } from "./command-search";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlistCount } = useCommerce();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
        <motion.nav
          className={cn(
            "mx-auto flex h-[var(--nav-height)] max-w-[1480px] items-center justify-between border px-3 transition-colors md:px-5",
            scrolled ? "rounded-full border-[color:var(--line)] bg-[color:var(--bg-elevated)]/88 shadow-xl backdrop-blur-xl" : "rounded-md border-transparent bg-transparent"
          )}
          animate={{ y: scrolled ? 0 : 4 }}
        >
          <div className="flex items-center gap-3">
            <button className="icon-btn md:hidden" type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu size={19} aria-hidden="true" />
            </button>
            <Link href="/" className="display-type text-2xl md:text-3xl" data-cursor="HOME">
              ESTILO
            </Link>
          </div>

          <div className="hidden items-center gap-1 md:flex">
            <Link className="rounded-full px-4 py-2 text-sm font-bold transition hover:bg-[color:var(--accent-soft)]" href="/collections">
              Collections
            </Link>
            {collections.map((collection) => (
              <Link
                key={collection.slug}
                className="rounded-full px-4 py-2 text-sm text-[color:var(--muted)] transition hover:bg-[color:var(--accent-soft)] hover:text-[color:var(--text)]"
                href={`/collections/${collection.slug}`}
              >
                {collection.title}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button className="icon-btn" type="button" aria-label="Search" onClick={() => setSearchOpen(true)} data-cursor="SEARCH">
              <Search size={18} aria-hidden="true" />
            </button>
            <button className="icon-btn hidden sm:inline-flex" type="button" aria-label="Switch theme" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
            <Link className="icon-btn hidden sm:inline-flex" href="/account" aria-label="Account">
              <User size={18} aria-hidden="true" />
            </Link>
            <Link className="icon-btn relative" href="/wishlist" aria-label="Wishlist" data-cursor="SAVE">
              <Heart size={18} aria-hidden="true" />
              {wishlistCount > 0 ? <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[color:var(--accent)] px-1 text-[10px] font-black text-black">{wishlistCount}</span> : null}
            </Link>
            <Link className="icon-btn relative" href="/cart" aria-label="Cart" data-cursor="BAG">
              <ShoppingBag size={18} aria-hidden="true" />
              {cartCount > 0 ? <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[color:var(--accent)] px-1 text-[10px] font-black text-black">{cartCount}</span> : null}
            </Link>
          </div>
        </motion.nav>
      </header>

      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence>
        {menuOpen ? (
          <motion.div className="fixed inset-0 z-[70] bg-black/50 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.aside
              className="ml-auto h-full w-[86vw] max-w-sm bg-[color:var(--bg-elevated)] p-5 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              <div className="flex items-center justify-between">
                <span className="display-type text-3xl">ESTILO</span>
                <button className="icon-btn" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <div className="mt-10 grid gap-3">
                <Link className="border-b hairline py-4 text-2xl font-black" href="/collections">Collections</Link>
                {collections.map((collection) => (
                  <Link key={collection.slug} className="border-b hairline py-4 text-xl font-bold" href={`/collections/${collection.slug}`}>
                    {collection.title}
                  </Link>
                ))}
                <Link className="border-b hairline py-4 text-xl font-bold" href="/search">Search</Link>
                <Link className="border-b hairline py-4 text-xl font-bold" href="/account">Account</Link>
              </div>
              <button className="btn-secondary mt-8 w-full" type="button" onClick={toggleTheme}>
                {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
                Theme
              </button>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
