import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://coopai-maroc-coopai-maroc.vercel.app"),
  alternates: { canonical: "/" },
  title: {
    default: "CoopAI Maroc — AI Agents & Business Automation",
    template: "%s | CoopAI Maroc",
  },
  description:
    "CoopAI Maroc designs practical AI agents and business automations for WhatsApp, Instagram, Facebook, customer support and sales. Built around your business.",
  applicationName: "CoopAI Maroc",
  category: "technology",
  keywords: [
    "CoopAI Maroc",
    "AI agents Morocco",
    "WhatsApp automation",
    "Instagram automation",
    "Facebook automation",
    "AI customer support",
    "business automation",
  ],
  openGraph: {
    title: "CoopAI Maroc — Make your business work smarter",
    description:
      "Practical AI agents and business automations that help teams serve customers and streamline daily work.",
    siteName: "CoopAI Maroc",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "CoopAI Maroc — AI Agents & Business Automation",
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
