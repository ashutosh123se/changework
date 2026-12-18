import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/shared/LoginModal";

export const metadata: Metadata = {
  title: "Log In",
  description: "Sign in or create an account to complete your Changeworx checkout.",
};

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-12">
      <div className="w-full max-w-[420px] rounded-xl border border-gray-100 shadow-xl">
        <AuthCard initialMode="signup" />
      </div>
      <Link
        href="/s/store"
        className="mt-6 text-xs font-medium text-gray-500 hover:text-[#317AE7]"
      >
        ← Back to Store
      </Link>
    </div>
  );
}
