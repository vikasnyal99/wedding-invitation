# Vediho wedding invitations

A reusable Next.js website for premium Indian wedding invitations. The Shikha and Vedant review gallery lives at `/sv-templates`. Their final `/shikha-vedant` invitation will be created only after they select a template and approve the content.

The current preview is deployed at [invitation.vediho.com/sv-templates](https://invitation.vediho.com/sv-templates).

## Preview the five templates

Run `npm install` and `npm run dev` in this directory, then open `http://localhost:3000/sv-templates`.

- `/sv-templates/temple` — a scroll-led temple entrance and warm architectural invitation.
- `/sv-templates/garden` — a floral mandap journey and romantic garden invitation.
- `/sv-templates/heirloom` — a wax seal, ribbon, and unfolding paper invitation.
- `/sv-templates/storybook` — turning pages and an illustrated palace story.
- `/sv-templates/lavender` — an untied bow, unfolding cover, and lavender garden.

Each route includes a complete responsive sample: opening, story, celebrations, visual moments, venue, and RSVP preview. The preview names and details come from `lib/invitations.ts`; there is no published couple-specific invitation yet.

The dates, venue, event details, and story text are placeholders until the client supplies approved information. The RSVP preview does not collect guest responses. Production RSVP storage, maps, media, and final content will be added once requirements are confirmed.

## Project structure

- `lib/invitations.ts`: preview names and sample content; later, approved couple content.
- `components/AnimatedSample.tsx`: Temple and Garden opening experiences.
- `components/NewSample.tsx`: Heirloom, Storybook, and Lavender openings.
- `components/InvitationSections.tsx`: responsive invitation sections shared across templates.
- `app/sv-templates/`: Shikha and Vedant's comparison gallery and template preview routes.

The five styles share a content model, but their colours, card shapes, framing, and animation differ. Motion respects reduced-motion settings.

## Deployment

`npm run build` creates a static export in `out/`. The EC2 deployment and reverse proxy layout are documented in [`deploy/README.md`](deploy/README.md). Real RSVP submissions are not enabled in this preview.
