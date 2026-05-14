# Amazon IQ — Personalized Service Discovery

An AI-powered adaptive quiz funnel that analyzes user behavior and recommends the most relevant Amazon services based on their answers. Features 10 branching questions, a premium dark glassmorphism UI, and AI-generated personality profiles with service recommendations.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/amazon-iq run dev` — run the frontend (port auto-assigned)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Required env: `AI_INTEGRATIONS_OPENROUTER_BASE_URL` + `AI_INTEGRATIONS_OPENROUTER_API_KEY` — auto-provisioned by Replit

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Wouter + Framer Motion + Tailwind CSS
- API: Express 5
- DB: PostgreSQL + Drizzle ORM (conversations/messages tables for OpenRouter)
- AI: OpenRouter via Replit AI Integrations (meta-llama/llama-3.3-70b-instruct)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract source of truth
- `lib/api-client-react/src/generated/` — generated React Query hooks
- `lib/api-zod/src/generated/` — generated Zod schemas for server validation
- `lib/db/src/schema/` — Drizzle ORM schema
- `artifacts/amazon-iq/src/pages/` — Landing (home.tsx), Quiz (quiz.tsx), Results (results.tsx)
- `artifacts/amazon-iq/src/lib/questions.ts` — adaptive quiz branching logic
- `artifacts/api-server/src/routes/quiz/index.ts` — AI analysis endpoint

## Architecture decisions

- Contract-first: OpenAPI spec gates codegen which gates both frontend and backend
- AI model: meta-llama/llama-3.3-70b-instruct via OpenRouter (Replit-managed, no user API key needed)
- Quiz result passed via sessionStorage from /quiz to /results page
- OpenRouter integration uses the `@workspace/integrations-openrouter-ai` shared lib
- All quiz branching logic lives client-side; only final answers are sent to the API

## Product

- Landing page with animated hero, floating service cards, "Start Your Amazon IQ" CTA
- 10-question adaptive quiz with branching paths based on prior answers
- Animated loading screen while AI analyzes results
- Results page with personality type, Amazon IQ score, top 3 service recommendations with match percentages, and behavioral insights

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After changing openapi.yaml, always run codegen before starting the frontend
- The frontend passes quiz results via sessionStorage — if /results is visited directly, it redirects to /
- AI response is expected to return pure JSON; the backend strips markdown fences before parsing

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
