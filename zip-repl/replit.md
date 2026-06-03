# CropLink

Agricultural supply chain intelligence platform — connects large buyers with Indian smallholder farmers through pre-harvest contracts, locking in fair prices before planting.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/croplink run dev` — run the React frontend (proxied at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string (auto-set by Replit DB)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite 7 + Tailwind v4 + shadcn/ui + Framer Motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Fonts: Outfit (display headings) + DM Sans (body)

## Where things live

- `lib/api-spec/openapi.yaml` — source of truth for all API contracts
- `lib/api-client-react/src/generated/` — auto-generated React Query hooks (do not edit)
- `lib/api-zod/src/generated/` — auto-generated Zod schemas (do not edit)
- `lib/db/src/schema/demands.ts` — demands table schema
- `artifacts/api-server/src/routes/demands.ts` — decision engine + demand routes
- `artifacts/croplink/src/pages/` — frontend pages (landing, input, results, dashboard, how-it-works)
- `artifacts/croplink/src/index.css` — CropLink theme (CSS vars, Google Fonts)

## Architecture decisions

- **OpenAPI-first**: API contract in `openapi.yaml` → Orval generates React Query hooks + Zod validators. Never write fetch calls by hand in the frontend.
- **Decision engine is rule-based**: Per-crop logic returns price range, risk level, confidence, and recommended regions. Architecture is ML-ready (ARIMA/LSTM noted in the UI).
- **sessionStorage for result passing**: Input page stores the recommendation JSON in `sessionStorage["lastPrediction"]`; results page reads it. This avoids React Router state and keeps the pattern simple.
- **queryClient lives in api-client-react**: Exported from `lib/api-client-react/src/query-client.ts` so all consumers share the same instance and default options.
- **Fonts via Google Fonts `@import`**: Top of `index.css`, not in `<head>`, to keep font loading co-located with other CSS.

## Product

- **Landing page** (`/`): Full-screen farming video hero, scenario simulation widget, price stability comparison, risk breakdown, impact metrics, footer
- **Decision Engine** (`/input`): Crop selector (Tomato / Onion / Potato), quantity, delivery window, region — submits to `POST /api/demands`
- **Results** (`/results`): Price range, risk card (color-coded Low/Medium/High), supply confidence bar, recommended clusters, risk handling points, farmer protection protocol
- **Dashboard** (`/dashboard`): Mock procurement contracts and farmer partner cards (static demo data)
- **How it Works** (`/how-it-works`): 5-step flow diagram, decision engine internals, judge/investor note

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Run `pnpm --filter @workspace/api-spec run codegen` after any change to `openapi.yaml` — it rebuilds both the React hooks and the Zod validators.
- Run `pnpm --filter @workspace/db run push` after any schema change in `lib/db/src/schema/`.
- Do **not** edit files in `lib/api-client-react/src/generated/` or `lib/api-zod/src/generated/` — they are overwritten by codegen.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
