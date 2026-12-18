import React from "react";
import type { Metadata } from "next";
import { TERMS_OF_USE_HTML } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Changeworx Consulting.",
};

export default function TermsOfUsePage() {
  return (
    <div className="bg-[#F5F5F5] py-12 px-4">
      <div className="mx-auto max-w-[980px]">
        <h1 className="text-[28px] font-black leading-[1.1] tracking-[0.16px] text-[#0A0959] mb-6">
          Terms of Use
        </h1>
        <div
          className="legal-html-body text-sm md:text-[15px] leading-relaxed"
          dangerouslySetInnerHTML={{ __html: TERMS_OF_USE_HTML }}
        />
      </div>
    </div>
  );
}
