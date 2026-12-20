# Campus ERP — Staff Desktop

Desktop-class web ERP for university staff: TechnologyOne-depth campus domains inside a Monday.com-inspired shell (workspaces, boards, status columns, item panels, student person hub).

## Run

```bash
cd web
npm install
npm run dev
```

## Cloudflare Workers

Packaged as a Workers **static assets SPA** via `@cloudflare/vite-plugin` + `cf` / Wrangler:

```bash
cd web
npm run build      # Vite client build → .cloudflare/output/
npm run preview    # local Workers-style preview
npm run deploy     # cf deploy --prebuilt (requires Cloudflare login)
```

See [`web/cloudflare.config.ts`](web/cloudflare.config.ts) and [`web/README.md`](web/README.md).

## What’s included

- Staff shell: icon rail, workplace board sidebar, workspace tabs, search (`/` / Cmd+K), inbox, My Work
- Full workplace → board map (admissions through sysadmin)
- Board views: Table, Kanban, Timeline, Calendar, Chart, Dashboard
- Worksheet actions: Validate → Approve → Post (with segregation-of-duties demo)
- Student Person Hub with holds bar and cross-domain actions
- Sample campus data (Train environment banner)

## Stack

Vite + React + TypeScript · Cloudflare Workers (static assets)
