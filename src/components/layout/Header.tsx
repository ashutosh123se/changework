"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { HEADER_NAV_LINKS } from "@/data/navigation";
import { useSite } from "@/components/providers/SiteProvider";

export function Header() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { openLogin, openCart, cartItems, searchQuery, setSearchQuery } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Preview player and checkout use dedicated standalone shells on changeworx.in
  if (pathname.startsWith("/s/preview") || pathname.startsWith("/s/checkout")) {
    return null;
  }

  const showSearch =
    pathname === "/" ||
    pathname.startsWith("/s/store") ||
    pathname.startsWith("/courses") ||
    pathname.startsWith("/membership") && !pathname.startsWith("/memberships") ||
    pathname.startsWith("/contactus") ||
    pathname.startsWith("/privacypolicy") ||
    pathname.startsWith("/termsofuse") ||
    pathname.startsWith("/refundpolicy");

  const showCart =
    pathname === "/" ||
    pathname.startsWith("/s/store") ||
    pathname.startsWith("/courses");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (pathname.startsWith("/s/store")) return;
    router.push(q ? `/s/store?q=${encodeURIComponent(q)}` : "/s/store");
  };

  return (
    <header className="cw-site-header">
      <div className="cw-site-navbar">
        {/* Left: Logo + Desktop Search */}
        <div className="flex items-center gap-5">
          <Link href="/" className="shrink-0 flex items-center" aria-label="Changeworx Home">
            <img
              src="/assets/logo/yourlogohere.jpg"
              alt="Changeworx logo"
              width={44}
              height={44}
              className="h-[44px] w-[44px] rounded-[6px] object-cover"
            />
          </Link>

          {showSearch && (
            <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search courses"
                className="w-[260px] xl:w-[290px] rounded-full border border-gray-200 bg-white py-2 pl-4 pr-10 text-sm text-gray-800 placeholder-gray-400 focus:border-[#317AE7] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-3 text-[#317AE7] hover:text-[#1d5ec4]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>
            </form>
          )}
        </div>

        {/* Right: Desktop Nav Links + Cart + Login */}
        <nav className="hidden lg:flex items-center gap-2 xl:gap-4" aria-label="Main navigation">
          {HEADER_NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href === "/s/store" && pathname.startsWith("/courses")) ||
              (item.href === "/memberships" && pathname.startsWith("/membership")) ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`cw-nav-link ${isActive ? "active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}

          {showCart && (
            <button
              type="button"
              onClick={openCart}
              aria-label="Shopping Cart"
              className="relative p-2 text-[#0A0959] hover:text-[#317AE7] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              {cartItems.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#317AE7] text-[10px] font-bold text-white">
                  {cartItems.length}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => openLogin("signup")}
            className="cw-login-btn ml-1"
          >
            Login
          </button>
        </nav>

        {/* Mobile/Tablet Right: Cart + Hamburger */}
        <div className="flex lg:hidden items-center gap-3">
          {showCart && (
            <button
              type="button"
              onClick={openCart}
              aria-label="Shopping Cart"
              className="relative p-2 text-[#0A0959]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              {cartItems.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#317AE7] text-[10px] font-bold text-white">
                  {cartItems.length}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            id="header-collapse-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="p-2 text-[#317AE7]"
          >
            {mobileOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet Dropdown Navigation */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-gray-200 bg-white px-4 py-5 flex flex-col items-center gap-4"
        >
          {HEADER_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-[#0A0959] hover:text-[#317AE7]"
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openLogin("signup");
            }}
            className="text-base font-medium text-[#317AE7]"
          >
            Login
          </button>
        </div>
      )}

      {/* Mobile/Tablet Search Row */}
      {showSearch && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-2.5">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search courses"
              className="w-full rounded-full border border-gray-200 bg-white py-2 pl-4 pr-10 text-sm text-gray-800 placeholder-gray-400 focus:border-[#317AE7] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#317AE7]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
