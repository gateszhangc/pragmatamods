# Pragmata Mods Production Deployment

GitHub repository -> branch -> Dokploy project:
`gateszhangc/pragmatamods` -> `main` -> `none`

This site does not use Dokploy. Production delivery is:
GitHub Actions -> Kubernetes build Job -> GHCR -> `gateszhangc/k8s-fleet` `tenants/pragmatamods/kustomization.yaml` `images.newTag` -> ArgoCD auto-sync.

## Runtime

- App: Astro static site
- Container: multi-stage build to `nginx:alpine`
- Production image: `ghcr.io/gateszhangc/pragmatamods:<git-sha>`
- Fleet repo tenant: `tenants/pragmatamods`
- ArgoCD application: `pragmatamods`
- Namespace: `pragmatamods`

## Domain And DNS

- Canonical host: `https://pragmatamods.lol/`
- Redirect host: `https://www.pragmatamods.lol/`
- Preview host: `https://pragmatamods.144.91.77.245.sslip.io/`

Cloudflare target records:

- `A @` -> ingress IPs, proxied
- `CNAME www` -> `@`, proxied
- `TXT @` -> `google-site-verification=...`, DNS only

Cloudflare should also enable:

- SSL/TLS Full (strict)
- Always Use HTTPS
- Brotli
- Auto Minify HTML/CSS/JS

## Fleet Resources

The tenant should include:

- namespace
- deployment
- service
- preview ingress
- live certificate
- live ingress
- www redirect ingress

`kustomization.yaml` owns the image tag via `images.newTag`.

## Release Flow

1. Push to `main` in `gateszhangc/pragmatamods`.
2. GitHub Actions runs `npm ci`, `npm run build`, and `npm run test:browser`.
3. Actions submits a Kaniko job to namespace `build-jobs`.
4. The job clones `gateszhangc/pragmatamods` at the pushed SHA and builds `ghcr.io/gateszhangc/pragmatamods:<sha>`.
5. Actions updates `gateszhangc/k8s-fleet` `tenants/pragmatamods/kustomization.yaml`.
6. ArgoCD auto-syncs the new tag.

## Rollback

Rollback is GitOps-only:

1. Change `tenants/pragmatamods/kustomization.yaml` `images.newTag` back to the previous SHA.
2. Push to `gateszhangc/k8s-fleet`.
3. Wait for ArgoCD to return to `Synced` and `Healthy`.

Do not patch Deployments manually in production.

## Verification Checklist

- `npm run build`
- `npm run test:browser`
- `docker build -t pragmatamods:test .`
- local container responds on `/`, `/robots.txt`, `/sitemap-index.xml`, `/healthz`
- `https://pragmatamods.lol/` returns 200
- `https://www.pragmatamods.lol/` returns 301 to apex
- GSC Domain property `pragmatamods.lol` verifies
- sitemap submission succeeds for `https://pragmatamods.lol/sitemap-index.xml`
