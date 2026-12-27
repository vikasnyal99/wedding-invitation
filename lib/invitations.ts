export type Invitation = {
  slug: string;
  bride: string;
  groom: string;
  subtitle: string;
  template?: "pahadi" | "pahadi-kahani" | "pahadi-raat";
  story?: string;
  dateLabel?: string;
  /** What the countdown runs to, with its UTC offset. */
  countdownTo?: string;
  venueLabel?: string;
  events?: { title: string; description: string; detail?: string }[];
};

// Preview content only. Publish a couple-specific route after the template and details are approved.
export const previewInvitation: Invitation = {
  slug: "sv-templates",
  bride: "Shikha",
  groom: "Vedant",
  subtitle: "Together with our families, we invite you to celebrate our wedding.",
  template: "pahadi",
  story: "Some stories feel written in the stars. Ours has led us here, and the most beautiful part is sharing what comes next with you.",
  dateLabel: "23–24 February 2027",
  // The baraat welcome: the first fixed time on the wedding day (the muhurat has no clock time).
  countdownTo: "2027-02-24T13:00:00+05:30",
  venueLabel: "Hotel Jwalpa Palace, Rudraprayag",
  events: [
    { title: "Haldi", description: "A morning of Haldi with the blessings of our families.", detail: "Tuesday, 23 February · 10:00 AM" },
    { title: "Mehendi", description: "An evening of henna, colour and celebration.", detail: "Tuesday, 23 February · 7:00 PM" },
    { title: "Baraat Welcome", description: "Join us as we welcome the baraat.", detail: "Wednesday, 24 February · 1:00 PM" },
    { title: "Vivaah Sanskaar", description: "The wedding rituals and the beginning of our next chapter.", detail: "Wednesday, 24 February · Auspicious muhurat" },
    { title: "Doli", description: "Send us into our new journey with your love and blessings.", detail: "Wednesday, 24 February · 4:00 PM" },
  ],
};
