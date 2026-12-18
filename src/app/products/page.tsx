import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { DIGITAL_PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Digital Products",
  description: "Free NLP handbooks and manuals from Changeworx Consulting.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-[540px] bg-white text-[#232228]">
      {/* Page Title Band */}
      <div className="bg-[#F9F9F9] py-10 px-4">
        <div className="mx-auto max-w-[1120px]">
          <h1 className="text-3xl font-bold text-[#1D2939]">Digital Products</h1>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mx-auto max-w-[1120px] px-4 py-10">
        <h2 className="text-lg font-bold text-[#1D2939] mb-5">All digital products</h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-[920px]">
          {DIGITAL_PRODUCTS.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group flex flex-col no-underline"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-gray-900">
                <img
                  src={product.coverImage}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded bg-black/75 px-2.5 py-1 text-xs font-medium text-white">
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

              <h3 className="mt-3 text-[15px] font-semibold text-[#1D2939] group-hover:text-[#317AE7] transition-colors">
                {product.title}
              </h3>

              <p className="mt-1.5 text-lg font-bold text-[#1D2939]">{product.priceLabel}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
