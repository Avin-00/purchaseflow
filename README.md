# PurchaseFlow (PWA)

Track purchases from request to delivery. Next.js 15 App Router · TypeScript · Tailwind · Radix/shadcn pattern · Prisma · PostgreSQL · Auth.js v5.

## Run
1. `cp .env.example .env` and set `DATABASE_URL` and `AUTH_SECRET` (`npx auth secret`)
2. `npm install`
3. `npx prisma migrate dev --name init`
4. Development: `npm run dev`. To test install/offline/update, use `npm run build && npm start` (the service worker registers in production only). PWA install requires HTTPS or localhost.

## Architecture
- `src/lib/auth.ts`: credentials auth, JWT sessions, bcrypt hashing
- `src/app/actions.ts`: all mutations, each scoped to the signed-in user, validated with zod
- `public/sw.js`: caches only public static assets. HTML, API and authenticated responses are never stored; offline navigation falls back to `/offline.html`
- Business logic lives in server actions and `lib/`, so a native or desktop client can later reuse Prisma/Auth behind route handlers

Shortcuts: `Ctrl/Cmd+K` or `/` search and commands, `N` new purchase.
