import React from "react";
import type { Metadata } from "next";
import { REFUND_POLICY } from "@/data/legal";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund Policy for Changeworx Consulting.",
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-[480px] bg-[#F5F5F5] py-14 px-4">
      <div className="mx-auto max-w-[1020px]">
        <h1 className="text-[28px] font-black leading-[1.1] text-[#0A0959] mb-6">
          {REFUND_POLICY.title}
        </h1>

        <p className="text-lg font-normal leading-[1.6] tracking-[0.16px] text-[#040339] mb-7">
          {REFUND_POLICY.intro}
        </p>

        <ul className="list-disc pl-5 space-y-7 mb-8">
          {REFUND_POLICY.bullets.map((b) => (
            <li
              key={b}
              className="text-lg font-normal leading-[1.6] tracking-[0.16px] text-[#040339]"
            >
              {b}
            </li>
          ))}
        </ul>

        <h2 className="text-lg font-bold text-[#040339] mb-4">
          {REFUND_POLICY.contactHeading}
        </h2>

        <p className="text-lg font-normal leading-[1.6] tracking-[0.16px] text-[#040339]">
          {REFUND_POLICY.contactText}{" "}
          <a
            href={`mailto:${REFUND_POLICY.contactEmail}`}
            className="text-[#317AE7] hover:underline"
          >
            {REFUND_POLICY.contactEmail}
          </a>
        </p>
      </div>
    </div>
  );
}
