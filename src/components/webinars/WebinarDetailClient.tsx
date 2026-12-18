"use client";

import React from "react";
import { WebinarItem } from "@/data/webinars";
import { useSite } from "@/components/providers/SiteProvider";

export function WebinarDetailClient({ webinar }: { webinar: WebinarItem }) {
  const { openLogin } = useSite();

  return (
    <div className="min-h-[600px] bg-white py-10 px-4 text-[#232228]">
      <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-[1.8fr_1fr] gap-8 items-start">
        {/* Left Main Content */}
        <div>
          <div className="overflow-hidden rounded-sm bg-gray-100">
            <img
              src={webinar.coverImage}
              alt={webinar.title}
              className="w-full h-auto object-cover block"
            />
          </div>

          <h1 className="mt-7 text-2xl md:text-[28px] font-bold text-[#1D2939]">
            {webinar.title}
          </h1>

          <h2 className="mt-8 text-xl font-medium text-[#1D2939]">Overview</h2>

          <div className="mt-4 rounded-xl bg-[#F3F4F6] p-6 text-sm leading-relaxed text-[#1D2939] space-y-2.5">
            <p className="font-bold">{webinar.overviewHeading}</p>
            {webinar.overviewParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            {webinar.overviewHighlight && (
              <p className="font-bold">{webinar.overviewHighlight}</p>
            )}
          </div>
        </div>

        {/* Right Info Sidebar Card */}
        <aside className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-[#1D2939] leading-snug">
            {webinar.title}
          </h2>

          <div className="mt-4 space-y-2.5 text-xs text-gray-600">
            <div className="flex items-center gap-2.5">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>{webinar.detailDateTime}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
              <span>{webinar.platformLabel}</span>
            </div>
          </div>

          <div className="mt-3">
            <span className="inline-block rounded bg-[#8C9197] px-2.5 py-1 text-xs font-semibold text-white">
              {webinar.statusLabel}
            </span>
          </div>

          {webinar.hasSignupCta ? (
            <div className="mt-14 space-y-3">
              <p className="text-xl font-medium text-[#1D2939]">{webinar.priceLabel}</p>
              <button
                type="button"
                onClick={() => openLogin("signup")}
                className="w-full rounded-full bg-[#5B72F2] hover:bg-[#475ee0] py-3 px-4 text-xs font-semibold text-white transition-colors"
              >
                Sign up to never miss an update
              </button>
            </div>
          ) : (
            <div className="h-24" />
          )}
        </aside>
      </div>
    </div>
  );
}
