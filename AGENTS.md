# Campus ERP — Agent & Software Factory Guide

This repository hosts the **Campus ERP Staff Desktop** web application and its **Docker + Kubernetes** delivery pipeline.

## Repository layout

- `web/` — Vite 8 + React 19 + TypeScript SPA (`npm ci`, `npm run lint`, `npm run build`).
  - `web/Dockerfile` — Multi-stage build (`node:22-alpine` -> `nginxinc/nginx-unprivileged:1.27-alpine`, UID `101`, port `8080`).
  - `web/nginx.conf` — SPA fallback (`try_files $uri $uri/ /index.html`), `/healthz`, `/readyz`, immutable `/assets/` cache, security headers.
- `k8s/` — Kustomize manifests:
  - `k8s/base/` — `Deployment` (`campus-erp-web`), `Service`, `Ingress`, `PodDisruptionBudget`.
  - `k8s/overlays/staging/` — `campus-erp-staging` namespace (2 replicas).
  - `k8s/overlays/production/` — `campus-erp` namespace (3 replicas + HPA 3–10 at 70% CPU).
- `.github/workflows/ci.yml` — PR & `main` CI: web lint/typecheck/build, container build + runtime smoke test, Kustomize + `kubeconform` validation.
- `.github/workflows/deploy-k8s.yml` — `main` pushes & manual `workflow_dispatch`: pushes `ghcr.io/lillian-flylodemo/erp-web:sha-<commit>`, deploys to `staging`/`production` when `KUBE_CONFIG` is configured, and posts a Slack pass/fail card via `SLACK_WEBHOOK_URL`.

## Software factory workflow

1. **Branching:** Work on a lowercase `cursor/<descriptive-name>-<suffix>` branch off latest `origin/main`. Never push directly to `main`.
2. **Scoped packaging:** This repo targets **Docker + Kubernetes only**. Do not reintroduce Cloudflare Workers or other hosting adapters unless explicitly requested.
3. **Preview sign-off (`campus-erp`):**
   - The internal UX preview lives at `https://campus-erp.apps.grok.bot` (built from `web/`).
   - After committing and pushing requested UI changes to `web/`, republish the live preview app so reviewers can verify the UI before merging.
   - Do not add custom login screens or password gates — Grok Build handles viewer sign-in.
4. **PR hygiene:**
   - Fill out `.github/PULL_REQUEST_TEMPLATE.md`.
   - Never rely on or expose `KUBE_CONFIG` or `SLACK_WEBHOOK_URL` in PR workflows (`ci.yml` must remain secret-free).
   - Own the PR until all CI checks, Bugbot, and security review checks pass and review threads are resolved.
5. **Deploy & verify:**
   - Merging to `main` triggers `.github/workflows/deploy-k8s.yml` (`staging` by default; `production` via manual `workflow_dispatch` with optional `image_tag` promotion).
   - Every deploy run sends a Slack pass/fail card via `notify-slack`.

## Required local verification before opening/updating a PR

Run the checks relevant to your changes:

```bash
# 1. Frontend lint, TypeScript check, and production bundle (whenever web/ changes)
cd web && npm ci && npm run lint && npm run build

# 2. Container build + read-only non-root smoke test (whenever web/Dockerfile or web/nginx.conf changes)
docker build -t campus-erp-web:local ./web
docker run --rm -d --name erp-smoke --read-only --tmpfs /tmp --tmpfs /var/cache/nginx --user 101:101 -p 8080:8080 campus-erp-web:local
for _ in $(seq 1 20); do
  if curl -fsS http://127.0.0.1:8080/healthz >/dev/null 2>&1; then
    break
  fi
  sleep 0.5
done
curl -fsS http://127.0.0.1:8080/healthz
curl -fsS http://127.0.0.1:8080/readyz
curl -fsS http://127.0.0.1:8080/ | grep -q '<div id="root">'
docker rm -f erp-smoke

# 3. Kubernetes manifest schema validation (whenever k8s/ changes)
for overlay in staging production; do
  kubectl kustomize "k8s/overlays/${overlay}" | kubeconform -strict -summary -kubernetes-version 1.31.0
done
```

## Non-negotiable invariants

- **Kubernetes container hardening:** Keep `runAsNonRoot: true`, UID/GID `101`, `readOnlyRootFilesystem: true`, `allowPrivilegeEscalation: false`, and `capabilities.drop: [ALL]` in `k8s/base/deployment.yaml`, and preserve `/healthz` + `/readyz` on port `8080`.
- **Idempotent workspace tabs:** Keep tab creation deterministic in `web/src/context/AppContext.tsx` so React StrictMode double-renders do not collide on tab IDs.
- **No secrets in git or PR CI:** Keep `KUBE_CONFIG` scoped to GitHub Environments (`staging`, `production`) and `SLACK_WEBHOOK_URL` in repository Actions secrets.
