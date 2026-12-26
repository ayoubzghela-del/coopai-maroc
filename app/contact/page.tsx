import type { Metadata } from "next";
import InnerPage from "../../components/InnerPage";

export const metadata: Metadata = {
  title: "Contact CoopAI | Discuss Your AI Project",
  description: "Tell CoopAI about your business needs and start a conversation about AI agents or workflow automation via WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage(){return <InnerPage page="contact"/>}
