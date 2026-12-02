# HomeoPath CRM — Next.js frontend

Standalone Next.js application (migrated from the Caffeine/Vite app). Open **this folder** in Cursor or VS Code for day-to-day frontend work.

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind 3 + OKLCH tokens (`app/globals.css`)
- shadcn/ui (`components/ui/`)
- Demo data in `data/` until Express + MongoDB APIs exist

## Commands

```bash
pnpm install --prefer-offline
pnpm dev          # http://localhost:3001
pnpm dev:fresh    # clean .next-* cache, then dev
pnpm typecheck
pnpm lint
pnpm build
pnpm start        # production server on :3001
```

From the monorepo root (optional convenience scripts): `pnpm dev:next`, `pnpm build:next`, `pnpm typecheck:next`.

## Demo session (development only)

Dashboard routes require a demo sign-in. See `lib/demo-session/README.md`.

1. Open `/login`
2. Use demo credentials or **Continue with demo session**

Session uses `sessionStorage` (per tab). Replace with backend auth when ready.

## API layer (planned)

Place REST clients under `lib/services/` (see `lib/services/README.md`). Types live in `types/`.

## Architecture

This package is the sole frontend for HomeoPath CRM. Demo data lives in `data/`; a future Express + MongoDB API will replace in-memory modules under `lib/services/`.