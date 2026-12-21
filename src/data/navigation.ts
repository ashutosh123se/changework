export interface NavLinkItem {
  label: string;
  href: string;
}

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: "Courses", href: "/s/store" },
  { label: "Webinars", href: "/sessions" },
  { label: "Digital Products", href: "/products" },
  { label: "Membership", href: "/memberships" },
];

export const FOOTER_LINKS: NavLinkItem[] = [
  { label: "Privacy policy", href: "/privacypolicy" },
  { label: "Terms of use", href: "/termsofuse" },
  { label: "Contact us", href: "/contactus" },
  { label: "Refund policy", href: "/refundpolicy" },
];

export const GRAPHY_URL =
  "https://graphy.com/products/create-and-sell-course-online?utm_campaign=changeworxconsulting&utm_source=gc&utm_device=website&gref=changeworxconsulting";

export const YOUTUBE_URL = "https://www.youtube.com/c/GraphyUniversity";

export const GRAPHY_LOGIN_URL =
  process.env.NEXT_PUBLIC_GRAPHY_LOGIN_URL ||
  "https://changeworxconsulting.graphy.com/t/u/activeCourses";

export const WHATSAPP_GROUP_URL =
  "https://chat.whatsapp.com/GrtLXvvjF0kLNqmqEDFikn?s=hd&p=i&ilr=4";
