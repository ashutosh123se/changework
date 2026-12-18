"use client";

import React from "react";
import Link from "next/link";
import { useSite } from "@/components/providers/SiteProvider";

export function CartModal() {
  const { cartOpen, closeCart, cartItems, removeFromCart } = useSite();

  if (!cartOpen) return null;

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div className="fixed inset-0" onClick={closeCart} />
      <div className="relative z-10 w-full max-w-[800px] rounded-lg bg-white p-6 shadow-2xl text-[#232228]">
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <h3 className="text-lg font-bold text-[#0A0959]">Your Cart</h3>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close"
            className="text-gray-500 hover:text-gray-900 p-1"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="py-6">
          {cartItems.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-gray-500 mb-6">Your cart is currently empty.</p>
              <Link
                href="/s/store"
                onClick={closeCart}
                className="inline-block rounded-md bg-[#317AE7] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2466cc]"
              >
                Add More
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-md border border-gray-200 p-3"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-14 w-24 rounded object-cover"
                    />
                    <div>
                      <Link
                        href={item.href}
                        onClick={closeCart}
                        className="text-sm font-semibold text-[#0A0959] hover:text-[#317AE7]"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-gray-500 mt-1">{item.priceFormatted}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs font-medium text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <span className="text-sm font-semibold text-gray-600">Total</span>
                <span className="text-lg font-bold text-[#0A0959]">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
          <Link
            href="/s/store"
            onClick={closeCart}
            className="rounded border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Add More
          </Link>
          <Link
            href="/s/checkout"
            onClick={closeCart}
            className="rounded bg-[#317AE7] px-6 py-2 text-sm font-semibold text-white hover:bg-[#2466cc]"
          >
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
