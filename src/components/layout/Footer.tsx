"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FOOTER_LINKS, GRAPHY_URL, YOUTUBE_URL } from "@/data/navigation";

export function Footer() {
  const pathname = usePathname() || "/";

  if (pathname.startsWith("/s/preview") || pathname.startsWith("/s/checkout")) {
    return null;
  }

  return (
    <footer
      className="flex w-full flex-col items-center justify-center bg-[#F7F7F7] text-[#232228]"
      style={{ padding: "80px 10px", rowGap: "30px" }}
    >
      <a
        href={GRAPHY_URL}
        target="_blank"
        rel="nofollow noopener noreferrer"
        className="inline-flex items-center justify-center rounded bg-black px-5 py-3 text-sm font-semibold leading-5 text-white no-underline hover:bg-neutral-800 transition-colors"
      >
        <img
          src="/assets/logo/graphy-vector.svg"
          alt="Launch your Graphy"
          width={11}
          height={20}
          className="mr-3 h-5 w-[11px]"
        />
        Launch your Graphy
      </a>

      <div className="text-center text-xs font-normal leading-5 tracking-[0.015em] text-[#232228]">
        100K+ creators trust{" "}
        <a
          href={GRAPHY_URL}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="text-black underline"
        >
          Graphy
        </a>{" "}
        to teach online
      </div>

      {/* Social Icons */}
      <div className="flex items-center justify-center gap-3">
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className="flex h-6 w-6 items-center justify-center border border-[#E5E5E5] bg-white text-black hover:bg-gray-100"
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </a>
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          aria-label="Telegram"
          title="Telegram link not configured on origin site"
          className="flex h-6 w-6 items-center justify-center border border-[#E5E5E5] bg-white text-black hover:bg-gray-100"
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
          </svg>
        </a>
      </div>

      {/* Bottom Legal Links */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium leading-5 tracking-[0.015em] text-[#232228]">
        <span>Amit Pathak © 2026</span>
        <span className="text-[6px]" aria-hidden="true">●</span>
        {FOOTER_LINKS.map((link, idx) => (
          <React.Fragment key={link.href}>
            <Link href={link.href} className="text-[#232228] underline hover:text-black">
              {link.label}
            </Link>
            {idx < FOOTER_LINKS.length - 1 && (
              <span className="text-[6px]" aria-hidden="true">●</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </footer>
  );
}
