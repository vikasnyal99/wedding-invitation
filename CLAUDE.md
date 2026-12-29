# Wedding invitation project handoff

Updated 24 December 2026 (three Pahadi directions). This file is the starting context for continuing the project in Claude. Inspect the code and current previews before changing them; this describes the verified state, not a mandate to preserve every implementation choice.

## Where this project lives

- **Local repository:** `/home/vikas/Desktop/wedding-site`
- **Git:** `main` at `https://github.com/vikasnyal99/wedding-invitation.git`
- **Live review gallery:** https://invitation.vediho.com/sv-templates
- **Live preview URLs:** append `/pahadi` (Yatra), `/pahadi-kahani` (Kahani) or `/pahadi-raat` (Prabhat; the URL kept its old name) to the gallery URL.
- The separate Codex chat directory, `/home/vikas/Documents/Codex/2026-12-13/this-chat-is-for-the-wedding`, is **not** the website repository. Run npm and Git commands from `/home/vikas/Desktop/wedding-site`.

## Product goal and decision state

Vediho is building a reusable, path-based website for premium Indian wedding invitations. Each future couple gets a dedicated slug under `invitation.vediho.com`. Shikha and Vedant are the first client. On 24 December 2026 the user selected the Pahadi ("party wedding") style and asked to remove the other five templates; `/sv-templates` now compares three Pahadi directions with different motion styles. The final `/shikha-vedant` invitation is intentionally **not published**. Create that route only after they choose a style and approve the content. Future couple pages should be independently configurable, but a backend or admin system has not been selected or built.

The user's top priority is an exceptional visual experience: detailed high-quality artwork, elegant Indian wedding aesthetics, convincing depth, crisp and smooth motion, and a polished result on both desktop and mobile web. Motion must be clearly perceptible without feeling rushed or artificially slowed down. They review from a phone frequently. Treat the existing samples as starting points; improve them creatively rather than copying reference reels.

Specific feedback already given:

- **Pahadi wedding (chosen style):** Inspired by the user's Uttarakhand village temple: stone architecture, raised terrace, winding path, trees, flags, smaller shrines, porch and colourful doorway. Use only this temple. The committed WebP art is a stylized reconstruction of the user's reference photos; ask for the originals again if faithful detail is required. The venue photo (Hotel Jwalpa Palace) was supplied on 24 Dec 2026; at the user's request it was repainted with ChatGPT (in the user's "Wedding-invitation" ChatGPT project) in the same golden-hour style, decorated for the baraat: `pahadi-venue.webp` (+ `pahadi-venue-night.webp`). It is the Baraat Welcome art in all three directions.
- **Couple photographs:** Real photos supplied on 24 and 28 Dec 2026, warm-graded as `sv-photo-*.webp`. `couplePhotos` in `shared.tsx` is keyed by name; prints are cropped 4:5 around both faces with bystanders, cables and vehicles left out (keep doing this). `togetherPhoto` has separate wide and tall pictures for Kahani's full-screen reveal; the photo scales up with its arch so neither face is cut at any point. Prints appear in Yatra's "Us" chapter (six), Kahani's collage (five) and Prabhat's two marigold strings (eight). Not used on purpose: the "I miss you" collage, lift and birthday selfies, a near-duplicate canal photo, the carved-mirror selfie. Captions are sample wording.
- **Family gate:** The user's house gate (28 Dec 2026) is `pahadi-home-gate.webp`, the Doli art in all three directions via `eventArt`. The temple remains everywhere else. In Yatra a soft-focus porch (`pahadi-porch-soft.webp`) sits behind it so two doorways do not overlap. Do not state in copy that the Doli takes place at the house; that has not been confirmed.
- **Countdown:** `components/pahadi/Countdown.tsx`, on all three opening views, runs to `countdownTo` in `lib/invitations.ts`: the Baraat welcome, 24 Feb 2027 1:00 PM IST, because the muhurat has no clock time.
- **Couple illustrations:** The user supplied Haldi, Mehendi and Jaimala illustrations and said the framed version "popped out too much" and did not fit the theme. They are now colour-graded (`pahadi-*-warm.webp`, `pahadi-*-night.webp`) and shown through a feathered temple-door arch (`ArchArt` in `components/pahadi/shared.tsx`) with the door's yellow/red/blue bands drawn on, shared scene light, paper grain and mist. Keep that integrated treatment; avoid hard frames and cream captions.
- **Reference reels studied (24 Dec 2026):** travel parallax (foreground rocks faster than the title, rising staggered photo cards); a Japanese temple site (giant letters layered behind the temple, numbered chapters, foreground blossom branches parting, a night grade); a wedding studio site (clip reveals, big italic serif headings, floating collage with depth, giant footer wordmark). These ideas are distributed across the three directions.
- Do not pick the final direction for the couple. Keep the three review routes available while iterating.

## Approved facts from the wedding card

The shared preview data is in `lib/invitations.ts`. Names: **Shikha and Vedant**. Dates: **23–24 February 2027**. Venue: **Hotel Jwalpa Palace, Rudraprayag**. Event schedule currently represented in the site:

| Event | Date and time | Source/handling |
| --- | --- | --- |
| Haldi | Tuesday, 23 February, 10:00 AM | The printed card says Mangal Snan; the user explicitly said to present it as Haldi. |
| Mehendi | Tuesday, 23 February, 7:00 PM | From the card. |
| Baraat Welcome | Wednesday, 24 February, 1:00 PM | From the card. |
| Vivaah Sanskaar | Wednesday, 24 February, auspicious muhurat | The printed card does not give a precise clock time; do not invent one. The user explicitly wants this wording for the wedding rituals. |
| Doli | Wednesday, 24 February, 4:00 PM | From the card. |

The user explicitly said to **omit Preeti Bhoj**. Exact family names, addresses, map location, RSVP workflow, bride/groom photographs and final prose have not been approved/provided. The `story` and some invitation wording in the repo are sample copy and may be refined. The Pahadi temple is a visual/theme reference; the actual event venue remains Hotel Jwalpa Palace unless the user changes it.

## Current code and interaction structure

- Next.js 16 App Router, React 19, TypeScript and GSAP. `next.config.ts` sets `output: "export"`; `npm run build` creates a static `out/` directory. There is no application server, API, database or CMS in this repo.
- `app/page.tsx` sends visitors from `/` to `/sv-templates`. `app/sv-templates/page.tsx` (+ `gallery.css`) compares the three directions. `app/sv-templates/[concept]/page.tsx` statically generates `pahadi`, `pahadi-kahani` and `pahadi-raat`.
- `lib/invitations.ts` defines the preview invitation model and data. Edit approved content there and verify each direction, because some copy (closing message, intro sentence) is authored in components.
- `components/PahadiJourney.tsx` with `app/sv-templates/pahadi.css` — **Yatra**: scroll-driven walk (the user asked for scroll rather than slides). 9 screens tall with a sticky stage; smoothed progress drives camera zoom through hills → terrace → porch → door, cloud veils at scene changes, chapter visibility via `--v`/`--t`, foreground rhododendron branches that part, a winding path line that draws itself (desktop; bottom rail on phones) and a marigold toran at the door. The final card wording is sample copy.
- `components/pahadi/PahadiKahani.tsx` with `pahadi-kahani.css` — **Kahani**: layered hero (names between the terrace painting and a clip-path cut-out of the main temple, `TEMPLE_SILHOUETTE`; on phones the names come forward), word-by-word inked intro, five pinned chapters whose doorway opens from a slit, rising doorway cards, floating collage, final card and giant wordmark.
- `components/pahadi/PahadiRaat.tsx` with `pahadi-raat.css` — **Prabhat** (was Deepotsav): on 25 Dec 2026 the user said the night version was too dim and asked for a morning theme with everything else the same. Same paintings brightened with morning mist (`.pr-scene`), a rising sun with slow rays, dark ink on cream haze, warm `ArchArt`, a marigold string for the photos, and a finale that lights one aarti diya per event before revealing the card. Keep it bright and clearly visible; do not return it to night.
- `components/pahadi/shared.tsx` (+ `pahadi-shared.css`): `useScrollScene` (one smoothed rAF loop that sets `--p` on the root and `--sp`/`--pp` on every `[data-scroll]` element), `ArchArt`, `AipanMotif`, `BuranshBranch`, `MarigoldToran`, `Diya`. In Chrome, avoid `vector-effect: non-scaling-stroke` together with `pathLength` dashes (they draw only partly).
- `components/pahadi/ScrollGuide.tsx` (styles in `pahadi-shared.css`), used by all three directions: on 25 Dec 2026 the user asked that older guests understand they must scroll **without any written instruction**. It combines (1) the top of the painted temple doorway with a swaying bell peeking up from the bottom edge, (2) an idle nudge — after 3 s without input the page glides ~16% of a screen down and back, up to 4 times, (3) tap anywhere (not on links/buttons) to glide to the next stop: Yatra uses chapter midpoints, the others use sections, one stop per screen in pinned sections, or the fractions a section names in `data-guide`. The doorway and nudge disappear after the guest's first own scroll. Do not add "scroll"/"swipe" text hints.
- `components/pahadi/useSidewaysTrack.ts` (Prabhat's sideways event track): on 28 Dec 2026 the user found it odd that scrolling down moves panels right-to-left with no direct control. Scrolling down still drives the track, and guests can also swipe left/right (finger drag that follows the finger and settles on the nearest panel), swipe sideways on a trackpad or use Shift+wheel, or use the ‹ › arrows and tappable progress bars. All of these are mapped onto the page's vertical scroll so everything stays in sync. Any future sideways-moving section should get the same controls.
- `components/journey/JourneyAtmosphere.tsx` (+ `journey.css`): depth-projected particle canvas, variants `pahadi` (motes, leaves, petals, birds) and `night` (blinking fireflies, embers), sped up by scroll velocity.
- High-resolution committed art is in `public/images/concepts/`. Use the repo WebP files as the available working assets. Original reference uploads from chat were in temporary attachment paths and may no longer be available.
- Respect reduced-motion preferences, readable text contrast, touch controls and sensible behaviour when viewport proportions differ. Test the actual interaction on narrow and wide screens, not only the gallery frames.

`AGENTS.md` contains a project-specific Next.js warning: read the relevant documentation from the installed `node_modules/next/dist/docs/` before changing Next.js APIs or conventions. It may be regenerated by `next dev`; keep it in the repository. Standard local commands:

```bash
cd /home/vikas/Desktop/wedding-site
npm install
npm run dev
# open http://localhost:3000/sv-templates
npm run build
```

## Hosting and deployment

The live site is a **static export on the existing shared AWS EC2 instance**, not a Vercel deployment. On 30 December 2026 it moved to AWS account `584481982083` (the laptop's default AWS CLI profile), instance `i-04abb01b8bb759eda` (`panchang`, ARM) in `ap-south-1`. The Hostinger DNS A record for `invitation.vediho.com` points to its Elastic IP `13.206.153.22`. The old account and `65.1.226.15` are no longer used. Confirm DNS/IP again before infrastructure changes.

The existing outer Caddy container, `panchang-caddy-1`, owns ports 80/443 and terminates HTTPS. Its Caddyfile is `/opt/panchang/deploy/aws/Caddyfile` on EC2 (a single-file bind mount: write into it, never replace the file). A Panchang redeploy that overwrites this file removes the invitation block; add it back from `deploy/README.md`. The `invitation.vediho.com` host proxies to `invitation-web:8080` over the shared `panchang_default` Docker network. `invitation-web` is a `caddy:2-alpine` container serving exported files from `/opt/vediho/invitation/current` using `deploy/site.Caddyfile`. The `current` symlink points to a versioned folder under `/opt/vediho/invitation/releases/` for release switching and rollback.

On 30 December 2026, release `20261230-03e0d21` was deployed to the new server and all pages and files were verified over HTTPS. Check the release again before deploying because this state can change.

Deployment flow: build locally; package the contents of `out/`; upload the archive to the private S3 bucket `panchang-deploy-584481982083` under `wedding-invitation/`; use AWS Systems Manager (with a short-lived presigned URL) to download and unpack it into a new release folder on EC2; inspect the release; switch the `current` symlink; restart/reload the invitation container if required; verify the gallery and all preview routes over HTTPS on desktop/mobile. `deploy/README.md` describes the deployment layout. An SSM helper used previously is outside the repo at `/home/vikas/Documents/Codex/2026-12-13/this-chat-is-for-the-wedding/work/ssm_exec.py`; it is not required if you use AWS CLI SSM directly. AWS CLI credentials were configured on this laptop at the time of handoff. Do not put credentials or private configuration in Git.

This EC2 instance also hosts other applications and domain blocks, including Panchang and TechWatch. Preserve all unrelated containers, Caddy entries, data and volumes. Back up, validate and reload Caddy safely if its outer configuration needs changing; normal invitation content releases should not require editing it. Do not run broad server cleanup as part of deploying this website.

## Immediate continuation

1. Open the three Pahadi previews on a phone and desktop and compare their motion to the design intent above. Ask for the venue photo if it would improve the next iteration.
2. Improve the most visible gaps in artwork continuity, forward camera movement, timing, transitions, typography, and mobile composition. Make changes to working interaction code and assets, not just a concept note.
3. Keep the approved event facts intact. Ask for missing original temple photos or couple photos only when they materially improve the next result.
4. Run a production build and visually check real mobile and desktop viewports. Fix issues found. Share preview links or captures for review.
5. Keep `/sv-templates` as the review area. Publish `/shikha-vedant` only after the couple selects and approves a final template.
