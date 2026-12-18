export interface WebinarItem {
  slug: string;
  title: string;
  coverImage: string;
  statusLabel: "Webinar lapsed" | "Webinar conducted";
  cardDateTime: string;
  detailDateTime: string;
  platformLabel: string;
  priceLabel: string;
  isPast: boolean;
  hasSignupCta?: boolean;
  overviewHeading: string;
  overviewParagraphs: string[];
  overviewHighlight?: string;
}

export const WEBINARS: WebinarItem[] = [
  {
    slug: "WANT-TO-PRACTICE-NLP-TECHNIQUES-6afbedc9b8bd4747fd736c79",
    title: "WANT TO PRACTICE NLP TECHNIQUES?",
    coverImage: "/assets/webinars/nlp-masterclass-cover.png",
    statusLabel: "Webinar lapsed",
    cardDateTime: "19 Nov 2026 08:30 PM to 10:30 PM",
    detailDateTime: "19 Nov 2026, 08:30 PM",
    platformLabel: "Graphy Live Meeting",
    priceLabel: "Free",
    isPast: true,
    overviewHeading: "Want to solve personal issues?",
    overviewParagraphs: [
      "If there is one thing that every NLP Practitioner wants, it is the opportunity to practice. People are looking for organized forums to try techniques in a safe and supervised environment.",
      "NLP MasterClass is your monthly 'practice group'. We take up a NLP concept and practice it.",
      "MasterClasses are a great way to introduce your friends to NLP… or bring someone along who has an issue that can be fixed by one of our members.",
      "Nov 19, 8:30pm to 10.30 pm, online MasterClass.",
    ],
    overviewHighlight: "Limited seats, first come only.",
  },
  {
    slug: "Workshop-on-NLP-Join-and-Learn-68f3b24fec3d70255c9e6d49",
    title: "Workshop on NLP: Join and Learn",
    coverImage: "/assets/webinars/workshop-nlp-cover.jpg",
    statusLabel: "Webinar conducted",
    cardDateTime: "19 Oct 2025 10:30 AM to 10:59 AM",
    detailDateTime: "19 Oct 2025, 10:30 AM",
    platformLabel: "Graphy Live Meeting",
    priceLabel: "Free",
    isPast: true,
    hasSignupCta: true,
    overviewHeading: "Your mind holds the blueprint of your success — NLP helps you rewrite it!",
    overviewParagraphs: [
      "Come, learn and experience the power of Neuro Linguistic Programming — the science of how language, thoughts, and behavior shape your reality.",
      "Discover how simple shifts in your mindset can break old patterns, dissolve fears, and awaken the confidence, clarity, and motivation to achieve super success in every area of life.",
      "Every minute of this magical session will bring golden drops of learning and motivation. Come, join this FREE talk and understand how NLP can transform your life !! Ready? Dont miss a single moment of magic.",
    ],
  },
];

export function getWebinarBySlug(slug: string): WebinarItem | undefined {
  return WEBINARS.find((w) => w.slug === slug);
}
