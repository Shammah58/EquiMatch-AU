# EquiMatch AU

**Smart horse matching for Australian buyers.** AI-powered recommendations based on breed, purpose, budget, and your natural language description.

## Project Structure (Turborepo Monorepo)

```
EquiMatch-AU/
├── apps/
│   ├── web/          # Next.js 14+ (Pages Router), PWA-ready
│   └── mobile/       # Expo SDK 52+ (React Native)
├── packages/
│   └── shared/       # Types, Zod schemas, API client, matching prompt
├── backend/          # FastAPI (Python)
└── prisma/           # (schema in apps/web/prisma)
```

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.11+
- Supabase account
- Clerk account

### 1. Install dependencies

```bash
npm install
cd backend && pip install -r requirements.txt
```

### 2. Environment setup

```bash
cp .env.example .env
# Edit .env with your Supabase, Clerk, and API keys
```

### 3. Database (Supabase)

1. Create a project at [supabase.com](https://supabase.com)
2. Copy the connection string to `DATABASE_URL` in `.env`
3. Run migrations:

```bash
cd apps/web && npx prisma db push
```

### 4. Run development servers

**Web + Mobile (from root):**

```bash
npm run dev
```

**Web only:**

```bash
npm run dev:web
```

**Mobile only:**

```bash
npm run dev:mobile
```

**Backend (separate terminal):**

```bash
cd backend
python run.py
# Or: uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 5. Seed sample data (backend)

```bash
cd backend
# Trigger scrape to add sample listings
curl -X POST http://localhost:8000/api/scrape/trigger
```

## Clerk Setup

1. Create an application at [clerk.com](https://clerk.com)
2. Add keys to `.env`:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` (web)
   - `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` (mobile)
   - `CLERK_SECRET_KEY` (backend)

## Deployment

### Web (Vercel)

```bash
cd apps/web
vercel
```

Set env vars in Vercel: `DATABASE_URL`, `NEXT_PUBLIC_CLERK_*`, `NEXT_PUBLIC_API_URL` (your backend URL).

### Backend (Railway / Render)

1. Deploy the `backend/` folder
2. Set `DATABASE_URL`, `CLERK_SECRET_KEY`, `OPENAI_API_KEY` (or `GROQ_API_KEY`)
3. Configure a cron job to hit `/api/scrape/trigger` daily

### Mobile (Expo EAS Build)

```bash
cd apps/mobile
npx eas build --platform ios
npx eas build --platform android
```

**App Store names:**

- **Android:** EquiMatch AU
- **iOS:** EquiMatch Australia (if "EquiMatch AU" is taken)

**Submission:**

```bash
npx eas submit --platform ios --latest
npx eas submit --platform android --latest
```

## Features

- **Multi-breed + "Any"** – Full breed list in shared constants
- **Purpose (multi-select)** – Dressage, Eventing, Show Jumping, Pony Club, etc.
- **Buyer Profile** – Natural language + structured fields (identical on web & mobile)
- **Matching Engine** – Hard filters + LLM soft scoring (purpose & breed heavily weighted)
- **PWA** – Add to Home Screen, offline support (web)
- **Push Notifications** – Daily digest via Expo Notifications + Clerk webhooks (mobile)

## Subscription Tiers

| Tier | Matches/day | Vision | Export |
|------|-------------|--------|--------|
| Free | 3 | ❌ | ❌ |
| Paid ($9.95/mo) | Unlimited | ✅ | ✅ |

## Tech Stack

- **Web:** Next.js 14, TypeScript, Tailwind, shadcn/ui, React Hook Form + Zod, PWA
- **Mobile:** Expo 52, Expo Router, NativeWind, Clerk Expo
- **Backend:** FastAPI, SQLAlchemy, Playwright (scraping), OpenAI/Groq (matching)
- **Database:** Supabase (Postgres) – Prisma (web) + SQLAlchemy (backend)
- **Auth:** Clerk (web + Expo + Python SDK)

## License

Proprietary.
