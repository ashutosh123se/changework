import React from "react";
import type { Metadata } from "next";
import { WebinarsClient } from "@/components/webinars/WebinarsClient";

export const metadata: Metadata = {
  title: "Webinars",
  description: "Live webinars and past NLP masterclasses by Amit Pathak.",
};

export default function SessionsPage() {
  return <WebinarsClient />;
}
