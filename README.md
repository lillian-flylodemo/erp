# Campus ERP — Staff Desktop

Desktop-class web ERP for university staff: TechnologyOne-depth campus domains inside a Monday.com-inspired shell (workspaces, boards, status columns, item panels, student person hub).

## Run locally

```bash
cd web
npm install
npm run dev
```

## Container & Kubernetes packaging

The frontend builds into a hardened, non-root nginx container (`web/Dockerfile`, port `8080`) with SPA routing and `/healthz` + `/readyz` probes.

```bash
# Build and run container locally
docker build -t campus-erp-web:local ./web
docker run --rm -p 8080:8080 campus-erp-web:local
```

Kubernetes manifests live under `k8s/` using Kustomize:

- `k8s/base/` — `Deployment` (non-root, read-only rootfs, probes), `Service`, `Ingress`, `PodDisruptionBudget`
- `k8s/overlays/staging/` — `campus-erp-staging` namespace (2 replicas)
- `k8s/overlays/production/` — `campus-erp` namespace (3 replicas + `HorizontalPodAutoscaler`)

```bash
# Preview rendered manifests
kubectl kustomize k8s/overlays/staging
kubectl kustomize k8s/overlays/production

# Apply directly to a cluster
kubectl apply -k k8s/overlays/staging
```

## Cloudflare Workers

Also packaged as a Workers **static assets SPA** via `@cloudflare/vite-plugin` + `cf` / Wrangler:

```bash
cd web
npm run build:cloudflare    # Vite client build → .cloudflare/output/
npm run preview:cloudflare  # local Workers-style preview
npm run deploy              # build:cloudflare + cf deploy --prebuilt (requires Cloudflare login)
```

See [`web/cloudflare.config.ts`](web/cloudflare.config.ts) and [`web/README.md`](web/README.md).

## GitHub Actions CI/CD

- [`.github/workflows/ci.yml`](.github/workflows/ci.yml) — runs on PRs and pushes to `main`:
  - `web`: `npm ci`, `npm run lint`, `npm run build`
  - `docker`: verifies `web/Dockerfile` builds cleanly
  - `kubernetes`: renders both Kustomize overlays and validates them with `kubeconform`
- [`.github/workflows/deploy-k8s.yml`](.github/workflows/deploy-k8s.yml) — runs on `main` pushes (`web/**`, `k8s/**`) and manual dispatch:
  - Builds and pushes `ghcr.io/<owner>/<repo>-web:sha-<commit>` using `GITHUB_TOKEN`
  - Deploys to the `staging` or `production` GitHub Environment once `KUBE_CONFIG` (base64-encoded kubeconfig) is configured in **Settings -> Environments**

## What’s included

- Staff shell: icon rail, workplace board sidebar, workspace tabs, search (`/` / Cmd+K), inbox, My Work
- Full workplace → board map (admissions through sysadmin)
- Board views: Table, Kanban, Timeline, Calendar, Chart, Dashboard
- Worksheet actions: Validate → Approve → Post (with segregation-of-duties demo)
- Student Person Hub with holds bar and cross-domain actions
- Sample campus data (Train environment banner)

## Stack

Vite + React + TypeScript · Docker (unprivileged nginx) · Kubernetes (Kustomize) · Cloudflare Workers · GitHub Actions
