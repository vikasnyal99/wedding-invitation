# Wedding invitation project handoff

Updated 24 December 2026. This file is the starting context for continuing the project in Claude. Inspect the code and current previews before changing them; this describes the verified state, not a mandate to preserve every implementation choice.

## Where this project lives

- **Local repository:** `/home/vikas/Desktop/wedding-site`
- **Git:** `main` at `https://github.com/vikasnyal99/wedding-invitation.git`
- **Live review gallery:** https://invitation.vediho.com/sv-templates
- **Live preview URLs:** append `/temple`, `/garden`, `/heirloom`, `/storybook`, `/lavender`, or `/pahadi` to the gallery URL.
- The separate Codex chat directory, `/home/vikas/Documents/Codex/2026-12-13/this-chat-is-for-the-wedding`, is **not** the website repository. Run npm and Git commands from `/home/vikas/Desktop/wedding-site`.

## Product goal and decision state

Vediho is building a reusable, path-based website for premium Indian wedding invitations. Each future couple gets a dedicated slug under `invitation.vediho.com`. Shikha and Vedant are the first client. They are currently comparing six styles at `/sv-templates`. The final `/shikha-vedant` invitation is intentionally **not published**. Create that route only after they choose a style and approve the content. Future couple pages should be independently configurable, but a backend or admin system has not been selected or built.

The user's top priority is an exceptional visual experience: detailed high-quality artwork, elegant Indian wedding aesthetics, convincing depth, crisp and smooth motion, and a polished result on both desktop and mobile web. Motion must be clearly perceptible without feeling rushed or artificially slowed down. They review from a phone frequently. Treat the existing samples as starting points; improve them creatively rather than copying reference reels.

Specific feedback already given:

- **Temple journey:** Every distinct swipe, wheel gesture, or navigation step should move the viewer perceptibly closer: wide temple view, closer approach, gate, interior, Shri Ram shrine, then an invitation card at the feet of Lord Ram with Shikha and Vedant's names. Reveal one relevant celebration or venue detail at each stage. Keep the full invitation within the immersive gesture-driven view. Avoid sliding-wall-looking copy transitions, a one-time zoom followed by an ordinary scrolling page, and a disconnected sequence of stills.
- **Pahadi wedding:** This is inspired by the user's Uttarakhand village temple, its stone architecture, raised terrace, winding path, trees, flags, smaller shrines, porch and colourful doorway. Journey from mountain-wide to temple gate in clear, continuous-feeling steps. Show Haldi, Mehendi and wedding events along the approach, with a warm final message from Shikha and Vedant. The user's temple images were references; the committed WebP art is a stylized reconstruction. If faithful detail is required, ask for the original photos again because temporary chat attachments are not a durable repo asset.
- **Heirloom:** Preserve the shaded, tactile printed-card mood. Tapping the wax seal should visibly break it, part the ribbon and open the invitation in a believable sequence. The user previously flagged a mismatch between the designed mockup and the actual mobile website.
- **Other concepts:** Garden, Storybook and Lavender should each have distinct, refined animation and responsive presentation. The user asked for real interactive sites, not static mockups or brief videos that hide the motion.
- Do not pick the final style for the couple. Keep the six review routes available while iterating.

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
- `app/page.tsx` sends visitors from `/` to `/sv-templates`. `app/sv-templates/page.tsx` is the six-concept desktop/mobile comparison gallery. `app/sv-templates/[concept]/page.tsx` statically generates the six preview routes.
- `lib/invitations.ts` defines the preview invitation model and data. Edit approved content there and verify each template, because some visual copy is also authored directly in components.
- `components/journey/useJourney.ts` and `components/journey/JourneyAtmosphere.tsx` (+ `app/sv-templates/journey.css`): the shared engine for Temple and Pahadi. `useJourney` (now used by Temple only) pulls the camera live via a `--pull` CSS variable before a step commits; one trackpad swipe (including inertia) advances exactly one step; a depth-projected canvas of petals/dust/leaves (and birds on Pahadi) rushes past on each step. Arrow keys, Page keys, Space, Home/End and on-screen arrows also work.
- `components/TempleJourney.tsx` with `app/sv-templates/temple-journey.css`: seven gesture steps through six progressively closer scenes (approach, gate, portal close-up, hall, shrine, feet/card). Scenes zoom through their focal point into the next view; a warm bloom marks each step; the right-side rail names the events. No lower scroll sections.
- `components/PahadiJourney.tsx` with `app/sv-templates/pahadi.css`: a **scroll-driven** journey (the user asked for scroll rather than slides). The page is 8 screens tall with a sticky stage; smoothed scroll progress continuously drives the camera zoom through hills → terrace → porch → door, cloud veils at each scene change, and chapter visibility (`--v`/`--t` CSS variables). The user's own illustrations of the couple (`pahadi-haldi-couple.webp`, `pahadi-mehendi-couple.webp`, `pahadi-jaimala-couple.webp`, supplied 24 Dec 2026) hang in Aipan frames on the Haldi, Mehendi and Vivaah Sanskaar chapters. The final message is a geru-red Aipan card beside the glowing doorway (its wording is sample copy). The chapter rail jumps to each chapter. The user calls this style the "Pahadi/party wedding" and likes it most.
- `components/AnimatedSample.tsx` with `app/sv-templates/animated.css`: Garden opening; it also selects the Temple journey.
- `components/NewSample.tsx` with `app/sv-templates/new-samples.css` and `heirloom.css`: Heirloom, Storybook and Lavender opening interactions. Heirloom's seal tap plays press → crack → wax chips → ribbon halves falling → card rising upright with a sheen; the opened-card copy is sized in container units (`cqw`) so it stays inside the printed arch on every screen.
- `components/InvitationSections.tsx` with `full-invitation.css`: shared lower invitation sections used by Garden, Heirloom, Storybook and Lavender. RSVP is a preview modal only and does **not** save responses.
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

The live site is a **static export on the existing shared AWS EC2 instance**, not a Vercel deployment. The configured AWS account is `124310609508`; instance `i-0afa5311a28d6d635` is in `ap-south-1`. The Hostinger DNS A record for `invitation.vediho.com` points to `65.1.226.15` as of this handoff. Confirm DNS/IP again before infrastructure changes.

The existing outer Caddy container, `monitoring-service-caddy-1`, owns ports 80/443 and terminates HTTPS. Its Caddyfile is `/opt/pulse/infrastructure/docker-compose/Caddyfile` on EC2. The `invitation.vediho.com` host proxies to `invitation-web:8080` over the shared `monitoring-service_default` Docker network. `invitation-web` is a `caddy:2-alpine` container serving exported files from `/opt/vediho/invitation/current` using `deploy/site.Caddyfile`. The `current` symlink points to a versioned folder under `/opt/vediho/invitation/releases/` for release switching and rollback.

On 24 December 2026, the live `/sv-templates/pahadi` route returned HTTP 200; the invitation container was running; Caddy configuration validated; and `current` resolved to `/opt/vediho/invitation/releases/20261220-ce739ba` (Git commit `ce739ba`). Check the release again before deploying because this state can change.

Deployment flow: build locally; package the contents of `out/`; upload the archive to the private S3 bucket `pulse-start-deploy-124310609508` under `wedding-invitation/`; use AWS Systems Manager to download and unpack it into a new release folder on EC2; inspect the release; switch the `current` symlink; restart/reload the invitation container if required; verify the gallery and all preview routes over HTTPS on desktop/mobile. `deploy/README.md` describes the deployment layout. An SSM helper used previously is outside the repo at `/home/vikas/Documents/Codex/2026-12-13/this-chat-is-for-the-wedding/work/ssm_exec.py`; it is not required if you use AWS CLI SSM directly. AWS CLI credentials were configured on this laptop at the time of handoff. Do not put credentials or private configuration in Git.

This EC2 instance also hosts other applications and domain blocks, including Kundli API and TechWatch. Preserve all unrelated containers, Caddy entries, data and volumes. Back up, validate and reload Caddy safely if its outer configuration needs changing; normal invitation content releases should not require editing it. Do not run broad server cleanup as part of deploying this website.

## Immediate continuation

1. Open all six actual previews, especially `/temple`, `/pahadi` and the mobile `/heirloom` sequence. Compare their motion to the design intent above.
2. Improve the most visible gaps in artwork continuity, forward camera movement, timing, transitions, typography, and mobile composition. Make changes to working interaction code and assets, not just a concept note.
3. Keep the approved event facts intact. Ask for missing original temple photos or couple photos only when they materially improve the next result.
4. Run a production build and visually check real mobile and desktop viewports. Fix issues found. Share preview links or captures for review.
5. Keep `/sv-templates` as the review area. Publish `/shikha-vedant` only after the couple selects and approves a final template.
