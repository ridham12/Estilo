"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductById, products } from "@/lib/products";
import type { CartItem, Product } from "@/lib/types";

type CommerceContextValue = {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
  addToCart: (product: Product, size: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  trackRecentlyViewed: (productId: string) => void;
  clearCart: () => void;
};

const CommerceContext = createContext<CommerceContextValue | null>(null);

const CART_KEY = "estilo-cart";
const WISHLIST_KEY = "estilo-wishlist";
const RECENT_KEY = "estilo-recent";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function CommerceProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

  useEffect(() => {
    setCart(readJson<CartItem[]>(CART_KEY, []));
    setWishlist(readJson<string[]>(WISHLIST_KEY, []));
    setRecentlyViewed(readJson<string[]>(RECENT_KEY, []));
  }, []);

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const addToCart = useCallback((product: Product, size: string, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.productId === product.id && item.size === size);
      if (existing) {
        return current.map((item) =>
          item.productId === product.id && item.size === size
            ? { ...item, quantity: Math.min(item.quantity + quantity, 9) }
            : item
        );
      }
      return [...current, { productId: product.id, size, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((current) => current.filter((item) => item.productId !== productId || item.size !== size));
  }, []);

  const updateQuantity = useCallback((productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((current) => current.filter((item) => item.productId !== productId || item.size !== size));
      return;
    }
    setCart((current) =>
      current.map((item) =>
        item.productId === productId && item.size === size ? { ...item, quantity: Math.min(quantity, 9) } : item
      )
    );
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((current) =>
      current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]
    );
  }, []);

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const trackRecentlyViewed = useCallback((productId: string) => {
    if (!products.some((product) => product.id === productId)) return;
    setRecentlyViewed((current) => {
      if (current[0] === productId) return current;
      return [productId, ...current.filter((id) => id !== productId)].slice(0, 8);
    });
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const subtotal = useMemo(
    () =>
      cart.reduce((total, item) => {
        const product = getProductById(item.productId);
        return total + (product?.price ?? 0) * item.quantity;
      }, 0),
    [cart]
  );

  const value = useMemo<CommerceContextValue>(() => {
    return {
      cart,
      wishlist,
      recentlyViewed,
      cartCount: cart.reduce((total, item) => total + item.quantity, 0),
      wishlistCount: wishlist.length,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleWishlist,
      isWishlisted,
      trackRecentlyViewed,
      clearCart
    };
  }, [
    addToCart,
    cart,
    clearCart,
    isWishlisted,
    recentlyViewed,
    removeFromCart,
    subtotal,
    toggleWishlist,
    trackRecentlyViewed,
    updateQuantity,
    wishlist
  ]);

  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>;
}

export function useCommerce() {
  const context = useContext(CommerceContext);
  if (!context) throw new Error("useCommerce must be used inside CommerceProvider");
  return context;
}
