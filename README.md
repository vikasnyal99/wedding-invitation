# Vediho wedding invitations

A reusable Next.js website for premium Indian wedding invitations. Each couple has a dedicated path such as `/shikha-vedant`; their chosen visual template is stored with their content in `lib/invitations.ts`.

The current preview is deployed at [invitation.vediho.com](https://invitation.vediho.com). The sample couple route is [Shikha & Vedant](https://invitation.vediho.com/shikha-vedant).

## Preview the five templates

Run `npm install` and `npm run dev` in this directory, then open `http://localhost:3000/samples`.

- `/samples/temple` — a scroll-led temple entrance and warm architectural invitation.
- `/samples/garden` — a floral mandap journey and romantic garden invitation.
- `/samples/heirloom` — a wax seal, ribbon, and unfolding paper invitation.
- `/samples/storybook` — turning pages and an illustrated palace story.
- `/samples/lavender` — an untied bow, unfolding cover, and lavender garden.

Each route includes a complete responsive sample: opening, story, celebrations, visual moments, venue, and RSVP preview. `/shikha-vedant` demonstrates the couple-specific URL using the template configured in `lib/invitations.ts`.

The dates, venue, event details, and story text are placeholders until the client supplies approved information. The RSVP preview does not collect guest responses. Production RSVP storage, maps, media, and final content will be added once requirements are confirmed.

## Project structure

- `lib/invitations.ts`: couple-specific names, template selection, and content.
- `components/AnimatedSample.tsx`: Temple and Garden opening experiences.
- `components/NewSample.tsx`: Heirloom, Storybook, and Lavender openings.
- `components/InvitationSections.tsx`: responsive invitation sections shared across templates.
- `app/samples/`: comparison gallery and template preview routes.
- `app/[slug]/`: client path-based invitation route.

The five styles share a content model, but their colours, card shapes, framing, and animation differ. Motion respects reduced-motion settings.

## Deployment

`npm run build` creates a static export in `out/`. The EC2 deployment and reverse proxy layout are documented in [`deploy/README.md`](deploy/README.md). Real RSVP submissions are not enabled in this preview.
