"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { GRAPHY_LOGIN_URL } from "@/data/navigation";

export interface CartItem {
  id: string;
  title: string;
  price: number;
  priceFormatted: string;
  image: string;
  href: string;
  type: "course" | "membership" | "product";
}

interface SiteContextValue {
  loginOpen: boolean;
  loginMode: "signup" | "login";
  openLogin: (mode?: "signup" | "login") => void;
  closeLogin: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const CART_STORAGE_KEY = "changeworx_cart_v1";

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginMode, setLoginMode] = useState<"signup" | "login">("signup");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) setCartItems(JSON.parse(saved));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistCart = (next: CartItem[]) => {
    setCartItems(next);
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const openLogin = (_mode: "signup" | "login" = "login") => {
    window.location.href = GRAPHY_LOGIN_URL;
  };

  const closeLogin = () => setLoginOpen(false);
  const openCart = () => setCartOpen(true);
  const closeCart = () => setCartOpen(false);

  const addToCart = (item: CartItem) => {
    const exists = cartItems.some((i) => i.id === item.id);
    const next = exists ? cartItems : [...cartItems, item];
    persistCart(next);
    setCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    persistCart(cartItems.filter((i) => i.id !== id));
  };

  return (
    <SiteContext.Provider
      value={{
        loginOpen,
        loginMode,
        openLogin,
        closeLogin,
        cartOpen,
        openCart,
        closeCart,
        cartItems,
        addToCart,
        removeFromCart,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
