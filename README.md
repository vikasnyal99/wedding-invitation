# Vediho wedding invitations

A reusable Next.js website for premium Indian wedding invitations. The Shikha and Vedant review gallery lives at `/sv-templates`. Their final `/shikha-vedant` invitation will be created only after they select a template and approve the content.

The current preview is deployed at [invitation.vediho.com/sv-templates](https://invitation.vediho.com/sv-templates).

## Preview the six templates

Run `npm install` and `npm run dev` in this directory, then open `http://localhost:3000/sv-templates`.

- `/sv-templates/temple` — a scroll-led temple entrance and warm architectural invitation.
- `/sv-templates/garden` — a floral mandap journey and romantic garden invitation.
- `/sv-templates/heirloom` — a wax seal, ribbon, and unfolding paper invitation.
- `/sv-templates/storybook` — turning pages and an illustrated palace story.
- `/sv-templates/lavender` — an untied bow, unfolding cover, and lavender garden.
- `/sv-templates/pahadi` — a gesture-led journey toward an Uttarakhand village temple.

Each route is responsive. Temple and Pahadi present the invitation in a single gesture-driven journey; the other four include opening interactions and lower invitation sections. Shared preview names and event details come from `lib/invitations.ts`; there is no published couple-specific invitation yet.

The dates, venue and event details are based on the supplied wedding card and the user's corrections. The story text and some presentation copy remain samples. The RSVP preview does not collect guest responses. Production RSVP storage, maps, media and final copy can be added when their requirements are confirmed.

## Project structure

- `lib/invitations.ts`: preview names and sample content; later, approved couple content.
- `components/TempleJourney.tsx` and `components/PahadiJourney.tsx`: gesture-driven temple invitations, built on the shared engine in `components/journey/`.
- `components/AnimatedSample.tsx`: Garden opening and Temple route selection.
- `components/NewSample.tsx`: Heirloom, Storybook, and Lavender openings.
- `components/InvitationSections.tsx`: responsive invitation sections shared across templates.
- `app/sv-templates/`: Shikha and Vedant's comparison gallery and template preview routes.

The six styles share preview content, but their colours, card shapes, framing and animation differ. See [`CLAUDE.md`](CLAUDE.md) for the full project and deployment handoff.

## Deployment

`npm run build` creates a static export in `out/`. The EC2 deployment and reverse proxy layout are documented in [`deploy/README.md`](deploy/README.md). Real RSVP submissions are not enabled in this preview.
