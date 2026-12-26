import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoopAI Maroc — AI Agents & Business Automation",
  description: "We build intelligent AI agents and automations that help businesses serve customers, capture leads and grow faster.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
