import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PahadiJourney from "@/components/PahadiJourney";
import PahadiKahani from "@/components/pahadi/PahadiKahani";
import PahadiRaat from "@/components/pahadi/PahadiRaat";
import { previewInvitation } from "@/lib/invitations";

const variants = {
  pahadi: "Pahadi Yatra",
  "pahadi-kahani": "Pahadi Kahani",
  "pahadi-raat": "Pahadi Deepotsav",
} as const;
type Variant = keyof typeof variants;

export function generateStaticParams() {
  return Object.keys(variants).map((concept) => ({ concept }));
}

export async function generateMetadata({ params }: { params: Promise<{ concept: string }> }): Promise<Metadata> {
  const { concept } = await params;
  const name = variants[concept as Variant] ?? "Pahadi wedding";
  return { title: `${name} · Shikha & Vedant | Vediho`, description: "A Pahadi wedding invitation for Shikha and Vedant, 23–24 February 2027." };
}

export default async function ConceptPage({ params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  if (!(concept in variants)) notFound();
  if (concept === "pahadi-kahani") return <PahadiKahani invitation={previewInvitation} />;
  if (concept === "pahadi-raat") return <PahadiRaat invitation={previewInvitation} />;
  return <PahadiJourney invitation={previewInvitation} />;
}
