export type Invitation = {
  slug: string;
  bride: string;
  groom: string;
  subtitle: string;
  template?: "temple" | "garden" | "heirloom" | "storybook" | "lavender";
  story?: string;
  dateLabel?: string;
  venueLabel?: string;
  events?: { title: string; description: string; detail?: string }[];
};

// Preview content only. Publish a couple-specific route after the template and details are approved.
export const previewInvitation: Invitation = {
  slug: "sv-templates",
  bride: "Shikha",
  groom: "Vedant",
  subtitle: "Together with our families, we invite you to celebrate our wedding.",
  template: "temple",
  story: "Some stories feel written in the stars. Ours has led us here, and the most beautiful part is sharing what comes next with you.",
  dateLabel: "Date to be announced",
  venueLabel: "Venue details coming soon",
  events: [
    { title: "Mehendi", description: "An afternoon of colour, laughter and little traditions.", detail: "Details to follow" },
    { title: "Sangeet", description: "An evening made for music, dancing and togetherness.", detail: "Details to follow" },
    { title: "Wedding", description: "The moment we begin our next chapter together.", detail: "Details to follow" },
  ],
};
