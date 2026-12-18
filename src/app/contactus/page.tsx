import React from "react";
import type { Metadata } from "next";
import { ContactFormClient } from "@/components/contact/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Changeworx Consulting and Amit Pathak.",
};

export default function ContactUsPage() {
  return <ContactFormClient />;
}
