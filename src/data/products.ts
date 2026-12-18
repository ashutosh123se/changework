export interface DigitalProductItem {
  slug: string;
  title: string;
  badgeLabel: string;
  coverImage: string;
  priceLabel: string;
  description: string;
  faqs: { question: string; answer: string }[];
}

export const DIGITAL_PRODUCTS: DigitalProductItem[] = [
  {
    slug: "NLP-Practitioner-Exercises-Handbook-6b2133645abcc76b35de0e79",
    title: "NLP Practitioner Exercises Handbook",
    badgeLabel: "Document",
    coverImage: "/assets/products/nlp-practitioner-exercises-handbook-cover.png",
    priceLabel: "Free",
    description: "Handbook of exercises for NLP Practitioner workshop.",
    faqs: [
      {
        question: "What is the refund policy?",
        answer: "Please note that we do not currently have a return policy in place for our products.",
      },
      {
        question: "For how long can I access the content?",
        answer: "This is a one-time purchase product and you'll get a lifetime access to it.",
      },
    ],
  },
  {
    slug: "Essential-NLP-Practitioners-Manual-V41-6a9bfc62290e7963cec08384",
    title: "Essential NLP Practitioners Manual V4.1",
    badgeLabel: "Document",
    coverImage: "/assets/products/essential-nlp-practitioners-manual-cover.png",
    priceLabel: "Free",
    description:
      "This the standard courseware that is used along with the Licensed NLP Practitioner workshop.",
    faqs: [
      {
        question: "What is the refund policy?",
        answer: "Please note that we do not currently have a return policy in place for our products.",
      },
      {
        question: "For how long can I access the content?",
        answer: "This is a one-time purchase product and you'll get a lifetime access to it.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): DigitalProductItem | undefined {
  return DIGITAL_PRODUCTS.find((p) => p.slug === slug);
}
