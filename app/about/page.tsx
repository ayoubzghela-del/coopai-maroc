import type { Metadata } from "next";
import InnerPage from "../../components/InnerPage";

export const metadata: Metadata = {
  title: "About CoopAI Maroc | Practical AI for Business",
  description: "Learn about CoopAI Maroc’s practical approach to designing, testing and implementing AI agents and business automations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage(){return <InnerPage page="about"/>}
