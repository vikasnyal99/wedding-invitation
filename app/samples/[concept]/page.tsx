import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnimatedSample from "@/components/AnimatedSample";

const concepts = ["temple", "garden", "heirloom"] as const;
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
  return <AnimatedSample concept={concept as Concept} />;
}
