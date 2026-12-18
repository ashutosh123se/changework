import React from "react";
import type { Metadata } from "next";
import { MembershipDetailClient } from "@/components/membership/MembershipDetailClient";

export const metadata: Metadata = {
  title: "Membership",
  description: "Join the Members club and access exclusive NLP courses and community.",
};

export default function MembershipDetailPage() {
  return <MembershipDetailClient />;
}
