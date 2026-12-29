# EC2 deployment

The project is statically exported by `npm run build` into `out/` and served from the existing EC2 instance behind `invitation.vediho.com`.

- The outer Caddy container (`panchang-caddy-1`) owns ports 80 and 443 and proxies this host to `invitation-web:8080` on `panchang_default`.
- `invitation-web` uses the existing `caddy:2-alpine` image and serves `/opt/vediho/invitation/current` with `deploy/site.Caddyfile`.
- Build artifacts are staged through the private S3 bucket `panchang-deploy-584481982083` under `wedding-invitation/`. The EC2 instance downloads a release to `/opt/vediho/invitation/releases/` and switches the `current` symlink after inspection.
- The outer Caddyfile is `/opt/panchang/deploy/aws/Caddyfile` on the EC2 host. Back it up and validate it before reloading Caddy. Do not replace the existing domain blocks.
- The review gallery is at `/sv-templates`, with six child template routes. `/shikha-vedant` is intentionally unpublished until the couple selects a style. Future couple slugs are static: add the approved route and content, then rebuild before deployment.

Dates, venue and event details reflect the supplied wedding card and the user's corrections. Story and presentation copy remain samples. RSVP data is not submitted to a server.

## Server setup (new AWS account, 30 December 2026)

Block in the outer Caddyfile:

```
invitation.vediho.com {
	encode gzip
	reverse_proxy invitation-web:8080
}
```

Container (`site.Caddyfile` is copied to `/opt/vediho/invitation/`):

```bash
docker run -d --name invitation-web --restart unless-stopped --network panchang_default --memory 96m \
  --log-opt max-size=5m --log-opt max-file=2 \
  -v /opt/vediho/invitation/current:/srv:ro \
  -v /opt/vediho/invitation/site.Caddyfile:/etc/caddy/Caddyfile:ro caddy:2-alpine
```

After switching `current`, run `docker restart invitation-web`: the symlink is resolved only when the container starts.
