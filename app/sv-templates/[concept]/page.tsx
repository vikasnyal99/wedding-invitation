import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnimatedSample from "@/components/AnimatedSample";
import NewSample from "@/components/NewSample";
import PahadiJourney from "@/components/PahadiJourney";
import { previewInvitation } from "@/lib/invitations";

const concepts = ["temple", "garden", "heirloom", "storybook", "lavender", "pahadi"] as const;
type Concept = (typeof concepts)[number];

export function generateStaticParams() {
  return concepts.map((concept) => ({ concept }));
}

export async function generateMetadata({ params }: { params: Promise<{ concept: string }> }): Promise<Metadata> {
  const { concept } = await params;
  return { title: `${concept[0]?.toUpperCase()}${concept.slice(1)} animation sample | Vediho` };
}

export default async function ConceptPage({ params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  if (!concepts.includes(concept as Concept)) notFound();
  if (concept === "pahadi") return <PahadiJourney invitation={previewInvitation} />;
  if (concept === "heirloom" || concept === "storybook" || concept === "lavender") return <NewSample concept={concept} />;
  return <AnimatedSample concept={concept as "temple" | "garden"} />;
}
