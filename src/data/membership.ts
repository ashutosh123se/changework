export interface MembershipPlan {
  id: "yearly" | "quarterly";
  name: string;
  badge: string;
  discountBadge: string;
  billingLine: string;
  price: number;
  originalPrice: number;
  buttonLabel: string;
}

export const MEMBERSHIP_DATA = {
  title: "Members club",
  coverImage: "/assets/memberships/membership-default-cover.png",
  listingPriceLabel: "₹20,400",
  listingPeriodLabel: "/ yearly",
  features: [
    "Interact with instructors and peers",
    "Exclusive courses and blogs",
    "And much more",
  ],
  plans: [
    {
      id: "yearly" as const,
      name: "Yearly",
      badge: "RECOMMENDED",
      discountBadge: "15% Discount",
      billingLine: "Billed yearly - ₹20400",
      price: 20400,
      originalPrice: 24000,
      buttonLabel: "Buy Yearly Plan For ₹20400",
    },
    {
      id: "quarterly" as const,
      name: "Quarterly",
      badge: "",
      discountBadge: "10% Discount",
      billingLine: "Billed quarterly - ₹5400",
      price: 5400,
      originalPrice: 6000,
      buttonLabel: "Buy Quarterly Plan For ₹5400",
    },
  ] satisfies MembershipPlan[],
  exclusiveCourseSlug:
    "Conversational-Hypnosis-and-the-science-of-secret-influence-68fb9179ad4e8214e6cd4764",
};
