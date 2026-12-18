import type { Metadata } from "next";
import "@/styles/fonts.css";
import "@/styles/globals.css";
import { SiteProvider } from "@/components/providers/SiteProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LoginModal } from "@/components/shared/LoginModal";
import { CartModal } from "@/components/shared/CartModal";

export const metadata: Metadata = {
  title: {
    default: "Amit Pathak — Changeworx Consulting",
    template: "%s — Changeworx Consulting",
  },
  description:
    "India's one of only 4 Licensed NLP Trainers with 30 years of corporate leadership experience — transforming lives across 18 countries through the science of Neuro-Linguistic Programming.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <LoginModal />
          <CartModal />
        </SiteProvider>
      </body>
    </html>
  );
}
