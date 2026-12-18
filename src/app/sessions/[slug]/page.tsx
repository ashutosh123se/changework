import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WEBINARS, getWebinarBySlug } from "@/data/webinars";
import { WebinarDetailClient } from "@/components/webinars/WebinarDetailClient";

export function generateStaticParams() {
  return WEBINARS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const webinar = getWebinarBySlug(slug);
  if (!webinar) return { title: "Webinar Not Found" };
  return {
    title: webinar.title,
  };
}

export default async function WebinarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const webinar = getWebinarBySlug(slug);
  if (!webinar) notFound();

  return <WebinarDetailClient webinar={webinar} />;
}
