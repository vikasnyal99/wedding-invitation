# EC2 deployment

The project is statically exported by `npm run build` into `out/` and served from the existing EC2 instance behind `invitation.vediho.com`.

- The outer Caddy container (`monitoring-service-caddy-1`) owns ports 80 and 443 and proxies this host to `invitation-web:8080` on `monitoring-service_default`.
- `invitation-web` uses the existing `caddy:2-alpine` image and serves `/opt/vediho/invitation/current` with `deploy/site.Caddyfile`.
- Build artifacts are staged through the private S3 bucket `pulse-start-deploy-124310609508` under `wedding-invitation/`. The EC2 instance downloads a release to `/opt/vediho/invitation/releases/` and switches the `current` symlink after inspection.
- The outer Caddyfile is `/opt/pulse/infrastructure/docker-compose/Caddyfile` on the EC2 host. Back it up and validate it before reloading Caddy. Do not replace the existing domain blocks.
- The review gallery is at `/sv-templates`, with six child template routes. `/shikha-vedant` is intentionally unpublished until the couple selects a style. Future couple slugs are static: add the approved route and content, then rebuild before deployment.

Dates, venue and event details reflect the supplied wedding card and the user's corrections. Story and presentation copy remain samples. RSVP data is not submitted to a server.
