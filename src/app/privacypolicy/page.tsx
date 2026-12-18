import React from "react";
import type { Metadata } from "next";
import { PRIVACY_POLICY_HTML } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Changeworx Consulting.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F5F5F5] py-12 px-4">
      <div className="mx-auto max-w-[980px]">
        <h1 className="text-[28px] font-black leading-[1.1] tracking-[0.16px] text-[#0A0959] mb-6">
          Privacy Policy
        </h1>
        <div
          className="legal-html-body text-sm md:text-[15px] leading-relaxed"
          dangerouslySetInnerHTML={{ __html: PRIVACY_POLICY_HTML }}
        />
      </div>
    </div>
  );
}
