import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInvitation, invitations } from "@/lib/invitations";
import InvitationExperience from "@/components/InvitationExperience";

export function generateStaticParams() {
  return Object.keys(invitations).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const invitation = getInvitation(slug);
  if (!invitation) return { title: "Invitation not found" };
  return {
    title: `${invitation.bride} & ${invitation.groom} | Wedding Invitation`,
    description: invitation.subtitle,
  };
}

export default async function InvitationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const invitation = getInvitation(slug);
  if (!invitation) notFound();
  return <InvitationExperience invitation={invitation} />;
}
