import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://coopai-maroc-git-main-coopai-maroc.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: "CoopAI — AI Agents & Business Automation",
    template: "%s | CoopAI",
  },
  description:
    "CoopAI designs practical AI agents and business automations for WhatsApp, Instagram, Facebook, customer support and sales. Built around your business.",
  applicationName: "CoopAI",
  category: "technology",
  keywords: [
    "CoopAI",
    "AI agents Morocco",
    "WhatsApp automation",
    "Instagram automation",
    "Facebook automation",
    "AI customer support",
    "business automation",
  ],
  openGraph: {
    title: "CoopAI — Make your business work smarter",
    url: siteUrl,
    description:
      "Practical AI agents and business automations that help teams serve customers and streamline daily work.",
    siteName: "CoopAI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CoopAI — AI Agents & Business Automation",
    description:
      "Practical AI agents and business automations for ambitious businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
