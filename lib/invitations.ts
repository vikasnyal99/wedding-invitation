export type Invitation = {
  slug: string;
  bride: string;
  groom: string;
  subtitle: string;
};

// Sample content for the visual prototype. Future couples can be added here
// without changing the invitation layout.
export const invitations: Record<string, Invitation> = {
  "shikha-vedant": {
    slug: "shikha-vedant",
    bride: "Shikha",
    groom: "Vedant",
    subtitle: "Together with our families, we invite you to celebrate our wedding.",
  },
};

export function getInvitation(slug: string): Invitation | undefined {
  return invitations[slug.toLowerCase()];
}
