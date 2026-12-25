# Vediho wedding invitations

A reusable Next.js website for premium Indian wedding invitations. The Shikha and Vedant review gallery lives at `/sv-templates`. Their final `/shikha-vedant` invitation will be created only after they select a template and approve the content.

The current preview is deployed at [invitation.vediho.com/sv-templates](https://invitation.vediho.com/sv-templates).

## Preview the three Pahadi directions

The couple chose the Pahadi (village temple) style; the other five templates were removed. Run `npm install` and `npm run dev`, then open `http://localhost:3000/sv-templates`.

- `/sv-templates/pahadi` — **Pahadi Yatra**: one continuous scroll-driven walk from the hills to the temple door.
- `/sv-templates/pahadi-kahani` — **Pahadi Kahani**: an editorial parallax story on warm paper; the names stand behind the temple.
- `/sv-templates/pahadi-raat` — **Pahadi Prabhat**: the same temple in bright morning sun and mist, a sideways chapter track and a diya-lighting finale.

Shared names and event details come from `lib/invitations.ts`; there is no published couple-specific invitation yet. Dates, venue and events follow the wedding card and the user's corrections; the closing message is sample copy.

## Project structure

- `lib/invitations.ts`: preview names and event content.
- `components/PahadiJourney.tsx` (+ `app/sv-templates/pahadi.css`): Yatra.
- `components/pahadi/PahadiKahani.tsx`, `components/pahadi/PahadiRaat.tsx` (+ `pahadi-kahani.css`, `pahadi-raat.css`): Kahani and Prabhat.
- `components/pahadi/shared.tsx` (+ `pahadi-shared.css`): the scroll-progress hook, the arch-window illustration treatment, Aipan motif, rhododendron branch, marigold toran and diya.
- `components/journey/JourneyAtmosphere.tsx`: depth-projected particle canvas (`pahadi` daylight, `night` fireflies).
- `app/sv-templates/page.tsx` (+ `gallery.css`): the three-direction comparison page.

See [`CLAUDE.md`](CLAUDE.md) for the full project and deployment handoff.

## Deployment

`npm run build` creates a static export in `out/`. The EC2 deployment and reverse proxy layout are documented in [`deploy/README.md`](deploy/README.md).
