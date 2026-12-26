import type { Metadata } from "next";
import InnerPage from "../../components/InnerPage";

export const metadata: Metadata = {
  title: "AI Agent & Automation Services | CoopAI Maroc",
  description: "Discover WhatsApp AI agents, social media assistants, AI customer support, sales assistants and business automation services.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage(){return <InnerPage page="services"/>}
