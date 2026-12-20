# Campus ERP — Staff Desktop (web)

Monday.com-inspired staff desktop ERP packaged for **Docker / Kubernetes** (`dist/` served by unprivileged nginx on port `8080`).

## Develop

```bash
npm install
npm run dev
```

## Build & lint

Standard Vite builds emit static assets to `dist/` (consumed by [`Dockerfile`](./Dockerfile)):

```bash
npm run lint
npm run build
npm run preview
```

## Container & Kubernetes

```bash
# Build and run locally (from repo root)
docker build -t campus-erp-web:local ./web
docker run --rm -p 8080:8080 campus-erp-web:local
```

See the root [`README.md`](../README.md), [`k8s/`](../k8s), and [`.github/workflows/`](../.github/workflows) for Kustomize overlays (`staging`, `production`) and GitHub Actions CI/CD.
