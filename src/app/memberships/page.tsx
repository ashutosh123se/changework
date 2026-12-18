import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MEMBERSHIP_DATA } from "@/data/membership";

export const metadata: Metadata = {
  title: "Memberships",
  description: "Explore Changeworx Consulting membership plans.",
};

export default function MembershipsPage() {
  return (
    <div className="min-h-[540px] bg-white text-[#232228]">
      {/* Page Title Band */}
      <div className="bg-[#F9F9F9] py-10 px-4">
        <div className="mx-auto max-w-[1120px]">
          <h1 className="text-3xl font-bold text-[#1D2939]">Memberships</h1>
        </div>
      </div>

      {/* Membership Listing */}
      <div className="mx-auto max-w-[1120px] px-4 py-12">
        <div className="max-w-[260px]">
          <Link href="/membership" className="group block no-underline">
            <div className="overflow-hidden rounded-sm bg-slate-900">
              <img
                src={MEMBERSHIP_DATA.coverImage}
                alt={MEMBERSHIP_DATA.title}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <h2 className="mt-5 text-base font-bold text-[#1D2939] group-hover:text-[#317AE7] transition-colors">
              {MEMBERSHIP_DATA.title}
            </h2>

            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-500">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>Subscription plan</span>
            </div>

            <p className="mt-2.5 text-[#1D2939]">
              <span className="text-xl font-bold">{MEMBERSHIP_DATA.listingPriceLabel}</span>{" "}
              <span className="text-xs font-semibold text-gray-600">
                {MEMBERSHIP_DATA.listingPeriodLabel}
              </span>
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
