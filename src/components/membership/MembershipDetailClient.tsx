"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MEMBERSHIP_DATA, MembershipPlan } from "@/data/membership";
import { getCourseBySlug } from "@/data/courses";
import { useSite } from "@/components/providers/SiteProvider";

export function MembershipDetailClient() {
  const [selectedId, setSelectedId] = useState<MembershipPlan["id"]>("yearly");
  const { addToCart } = useSite();

  const selectedPlan =
    MEMBERSHIP_DATA.plans.find((p) => p.id === selectedId) || MEMBERSHIP_DATA.plans[0];
  const exclusiveCourse = getCourseBySlug(MEMBERSHIP_DATA.exclusiveCourseSlug);

  const handleBuyPlan = () => {
    addToCart({
      id: `membership-${selectedPlan.id}`,
      title: `${MEMBERSHIP_DATA.title} (${selectedPlan.name})`,
      price: selectedPlan.price,
      priceFormatted: `₹${selectedPlan.price.toLocaleString("en-IN")}`,
      image: MEMBERSHIP_DATA.coverImage,
      href: "/membership",
      type: "membership",
    });
  };

  return (
    <div className="bg-white text-[#232228]">
      <div className="mx-auto max-w-[780px] px-4 py-12 text-center">
        <div className="mx-auto max-w-[440px] overflow-hidden rounded-2xl shadow-lg">
          <img
            src={MEMBERSHIP_DATA.coverImage}
            alt={MEMBERSHIP_DATA.title}
            className="w-full h-auto object-cover block"
          />
        </div>

        <h1 className="mt-7 text-3xl md:text-4xl font-extrabold text-[#0A0959]">
          {MEMBERSHIP_DATA.title}
        </h1>

        <ul className="mx-auto mt-5 inline-flex flex-col items-start space-y-2.5 text-sm text-[#475467]">
          {MEMBERSHIP_DATA.features.map((feat) => (
            <li key={feat} className="flex items-center gap-2.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-base font-bold text-[#1D2939]">
          Choose a membership plan
        </h2>

        <div className="mx-auto mt-4 max-w-[360px] space-y-3 text-left">
          {MEMBERSHIP_DATA.plans.map((plan) => {
            const isSelected = plan.id === selectedId;
            return (
              <label
                key={plan.id}
                onClick={() => setSelectedId(plan.id)}
                className={`block cursor-pointer rounded-xl border p-4 transition-all ${
                  isSelected
                    ? "border-[#317AE7] bg-[#F5F9FF] shadow-xs"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="membershipPlan"
                      checked={isSelected}
                      onChange={() => setSelectedId(plan.id)}
                      className="mt-1 accent-[#317AE7]"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-sm font-bold text-[#1D2939]">{plan.name}</span>
                        {plan.badge && (
                          <span className="rounded-full bg-[#FADBD8] px-2 py-0.5 text-[10px] font-bold uppercase text-[#78281F]">
                            {plan.badge}
                          </span>
                        )}
                        <span className="rounded-full bg-[#2466CC] px-2 py-0.5 text-[10px] font-semibold text-white">
                          {plan.discountBadge}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-gray-500">{plan.billingLine}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-[#317AE7]">₹{plan.price}</div>
                    <div className="text-[11px] text-gray-400 line-through">
                      ₹{plan.originalPrice}
                    </div>
                  </div>
                </div>
              </label>
            );
          })}
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={handleBuyPlan}
            className="inline-flex items-center justify-center rounded-full bg-[#317AE7] hover:bg-[#2466cc] px-7 py-3 text-sm font-semibold text-white transition-colors"
          >
            {selectedPlan.buttonLabel}
          </button>
        </div>
      </div>

      {/* Exclusive courses in membership */}
      {exclusiveCourse && (
        <section className="bg-[#F4F6FA] py-14 px-4">
          <div className="mx-auto max-w-[1000px]">
            <h2 className="text-center text-lg font-bold text-[#0A0959] mb-8">
              Exclusive courses in membership
            </h2>

            <div className="max-w-[240px]">
              <Link href={`/courses/${exclusiveCourse.slug}`} className="group block no-underline">
                <div className="overflow-hidden rounded-lg bg-white shadow-xs">
                  <img
                    src={exclusiveCourse.coverImage}
                    alt={exclusiveCourse.title}
                    className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#1D2939] group-hover:text-[#317AE7] truncate">
                  {exclusiveCourse.title}
                </h3>
                <p className="mt-2 text-sm font-bold text-[#317AE7]">
                  {exclusiveCourse.priceFormatted}
                </p>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
