"use client";

import React, { useState } from "react";
import Link from "next/link";
import { WEBINARS } from "@/data/webinars";

type TabKey = "upcoming" | "past" | "all";

export function WebinarsClient() {
  const [activeTab, setActiveTab] = useState<TabKey>("upcoming");

  const displayed =
    activeTab === "upcoming" ? [] : WEBINARS;

  return (
    <div className="min-h-[540px] bg-white text-[#232228]">
      {/* Page Title Band */}
      <div className="bg-[#F9F9F9] py-10 px-4">
        <div className="mx-auto max-w-[1120px]">
          <h1 className="text-3xl font-bold text-[#1D2939]">Webinars</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="mx-auto max-w-[1120px] px-4 pt-6">
        <div className="flex items-center gap-8 border-b border-gray-200">
          {(
            [
              { key: "upcoming", label: "Upcoming 0" },
              { key: "past", label: "Past 2" },
              { key: "all", label: "All 2" },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`pb-3 text-sm font-medium transition-colors border-b-2 -mb-[1px] ${
                  isActive
                    ? "border-[#1D2939] text-[#1D2939] font-semibold"
                    : "border-transparent text-gray-500 hover:text-[#1D2939]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-[1120px] px-4 py-12">
        {displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <img
              src="/assets/webinars/empty-state.png"
              alt="No webinars"
              width={240}
              height={240}
              className="w-[220px] h-auto"
            />
            <p className="mt-4 text-sm text-gray-500">
              No webinar scheduled yet. Please check back later
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((webinar) => (
              <Link
                key={webinar.slug}
                href={`/sessions/${webinar.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs transition-all hover:shadow-md no-underline"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                  <img
                    src={webinar.coverImage}
                    alt={webinar.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 left-3 rounded bg-[#4A5058]/90 px-2.5 py-1 text-xs font-medium text-white">
                    {webinar.statusLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h2 className="text-base font-bold text-[#1D2939] group-hover:text-[#317AE7] transition-colors">
                      {webinar.title}
                    </h2>
                    <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="shrink-0"
                      >
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      <span>{webinar.cardDateTime}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-lg font-bold text-[#1D2939]">{webinar.priceLabel}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
