import React, { Suspense } from "react";
import type { Metadata } from "next";
import { StoreCatalog } from "@/components/store/StoreCatalog";

export const metadata: Metadata = {
  title: "Store",
  description: "Explore Changeworx Consulting NLP & coaching courses.",
};

export default function StorePage() {
  return (
    <Suspense fallback={<div className="min-h-[520px] bg-white" />}>
      <StoreCatalog />
    </Suspense>
  );
}
