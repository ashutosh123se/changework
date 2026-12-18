"use client";

import React, { useState } from "react";
import { DigitalProductItem } from "@/data/products";
import { useSite } from "@/components/providers/SiteProvider";

export function ProductDetailClient({ product }: { product: DigitalProductItem }) {
  const { openLogin } = useSite();
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({});

  return (
    <div className="min-h-[580px] bg-white text-[#232228]">
      <div className="mx-auto max-w-[740px] px-4 pt-8 pb-6">
        <div className="relative overflow-hidden rounded-sm bg-gray-900">
          <img
            src={product.coverImage}
            alt={product.title}
            className="w-full h-auto object-cover block"
          />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded bg-black/80 px-3 py-1.5 text-xs font-medium text-white">
            <img
              src="/assets/icons/FileIcon.svg"
              alt="Document icon"
              width={14}
              height={14}
              className="h-3.5 w-3.5 invert"
            />
            {product.badgeLabel}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <h1 className="text-xl md:text-2xl font-bold text-[#1D2939]">{product.title}</h1>
          <button
            type="button"
            onClick={() => openLogin("signup")}
            className="shrink-0 rounded bg-[#317AE7] hover:bg-[#2466cc] px-6 py-2.5 text-xs font-semibold text-white transition-colors"
          >
            {product.priceLabel}
          </button>
        </div>
      </div>

      <hr className="border-gray-200" />

      <div className="mx-auto max-w-[740px] px-4 py-6">
        <p className="text-sm text-[#475467]">{product.description}</p>

        <h2 className="mt-8 text-xl font-bold text-[#1D2939]">FAQs</h2>

        <div className="mt-4 divide-y divide-gray-200 rounded border border-gray-200">
          {product.faqs.map((faq, idx) => {
            const isOpen = !!openFaq[idx];
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#1D2939] hover:bg-gray-50"
                >
                  <span>{faq.question}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#475467]">{faq.answer}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
