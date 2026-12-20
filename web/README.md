# Campus ERP — Staff Desktop (web)

Monday.com-inspired staff desktop ERP packaged for **Cloudflare Workers** (static assets SPA).

## Develop

```bash
npm install
npm run dev
```

## Cloudflare packaging

Config: [`cloudflare.config.ts`](./cloudflare.config.ts) (Workers name `campus-erp`, SPA `notFoundHandling`).

Vite uses `@cloudflare/vite-plugin`; builds land under `.cloudflare/output/` (gitignored).

```bash
npm run build      # client assets + Workers build output
npm run preview    # local Workers-style preview via Vite
npm run deploy     # build + cf deploy --prebuilt
```

First deploy needs Cloudflare auth (`npx wrangler login` or `cf` auth for your account).

### Optional next step

Add a Worker entry (`main` / `worker/index.ts`) later for APIs (D1, KV, etc.) while keeping this React UI as static assets.
