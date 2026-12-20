# Campus ERP — Staff Desktop (web)

Monday.com-inspired staff desktop ERP packaged for **Docker / Kubernetes** (`dist/` + unprivileged nginx) and **Cloudflare Workers** (static assets SPA).

## Develop

```bash
npm install
npm run dev
```

## Standard / Docker build

Standard builds emit to `dist/` (used by `Dockerfile` and static hosts):

```bash
npm run build
npm run preview
```

## Cloudflare packaging

Config: [`cloudflare.config.ts`](./cloudflare.config.ts) (Workers name `campus-erp`, SPA `notFoundHandling`).

Cloudflare builds enable `@cloudflare/vite-plugin` and emit under `.cloudflare/output/` (gitignored):

```bash
npm run build:cloudflare      # client assets + Workers build output
npm run preview:cloudflare    # local Workers-style preview via Vite
npm run deploy                # build:cloudflare + cf deploy --prebuilt
```

First deploy needs Cloudflare auth (`npx wrangler login` or `cf` auth for your account).
