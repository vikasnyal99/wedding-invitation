# Wedding invitation website

A reusable website for premium Indian wedding invitations. Each couple will have a dedicated URL, such as `https://invitation.vediho.com/shikha-vedant`.

## Current prototype

The first visual prototype is available at `/shikha-vedant`. It demonstrates an invitation opening, a scroll-led temple approach, and the reveal of the invitation message. The names and wording are sample content; no wedding date or venue has been assumed.

Run it locally:

```bash
npm install
npm run dev
```

Open `http://localhost:3000/samples` to compare three desktop and mobile visual directions. Each style has a **Play animation sample** link:

- `/samples/temple` — scroll through a temple approach.
- `/samples/garden` — scroll through a floral mandap reveal.
- `/samples/heirloom` — tap the seal to open the card.

The earlier motion sketch remains at `http://localhost:3000/shikha-vedant`.

The style samples are short interactive motion studies using the existing artwork. The full invitation will be developed after a direction is chosen.

The couple-specific content is in `lib/invitations.ts`. The shared experience is in `components/InvitationExperience.tsx`.

## Project direction

- Mobile-first invitation experience with polished, accessible animation.
- A reusable page system with couple-specific content, media, colours, and event details.
- Clean URL slugs using lowercase names and hyphens.
- Visual direction and page structure to be chosen after reviewing reference videos.

## Decisions to make

1. Review reference videos and agree on the visual direction and motion style.
2. Define the information and features each invitation needs (events, venue maps, RSVP, gallery, language, etc.).
3. Extend the chosen Next.js and TypeScript prototype into the full invitation after the visual direction is approved.
4. Choose content management and hosting based on the number of clients and required features.
