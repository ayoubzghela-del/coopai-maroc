import type { Metadata } from "next";
import InnerPage from "../../components/InnerPage";

export const metadata: Metadata = {
  title: "AI Solutions for Businesses | CoopAI Maroc",
  description: "Explore AI customer conversations, lead qualification and business workflow solutions for WhatsApp, Instagram and Facebook.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage(){return <InnerPage page="solutions"/>}
