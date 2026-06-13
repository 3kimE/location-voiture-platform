# AtlasDrive — Web (Next.js)

Car rental system for a single agency (own fleet) in Morocco. Public site +
customer area + admin back-office in one Next.js App Router codebase, FR/AR with
automatic RTL, cash / pay-at-pickup model.

See [`../BLUEPRINT.md`](../BLUEPRINT.md) for the full system design.

## Stack

- **Next.js 15** (App Router, RSC, ISR for SEO pages)
- **next-intl** — FR (default, no prefix) + AR (`/ar/...`, RTL)
- **Tailwind CSS** — brand palette mirrors the Stitch "AtlasDrive Elite" theme
- **Prisma + PostgreSQL** — full data model in [`prisma/schema.prisma`](prisma/schema.prisma)
- **Zod** — input validation (server actions)

## Getting started

```bash
cd web
npm install
cp .env.example .env        # then set DATABASE_URL + NEXT_PUBLIC_WHATSAPP_NUMBER

# database (needs a running PostgreSQL)
npx prisma generate
npx prisma db push

npm run dev                 # http://localhost:3000
```

The home/fleet pages currently render from `src/lib/demo.ts` so the UI works
before the DB is seeded. Swap those for `prisma.car.findMany()` once the DB is up.

## Structure

```
src/
├── middleware.ts              # next-intl locale routing
├── i18n/                      # routing + request config, locale direction (RTL)
├── lib/
│   ├── prisma.ts              # Prisma singleton
│   ├── pricing.ts             # duration tiers + seasonal multipliers + extras
│   ├── availability.ts        # overlap detection (prevents double-booking)
│   ├── whatsapp.ts            # wa.me deep links
│   └── demo.ts                # demo fleet (pre-DB)
├── components/                # Header, Footer, SearchWidget, CarCard, WhatsApp...
└── app/[locale]/
    ├── layout.tsx             # sets <html dir> per locale, loads fonts
    └── (public)/              # home, voitures, services, contact ...
messages/                      # fr.json, ar.json
prisma/schema.prisma           # cars, bookings, customers, payments, inspections...
```

## Route groups (planned, per blueprint)

- `(public)` — home, fleet/search, car detail, 4-step booking funnel, SEO city
  landings, FAQ, contact, legal
- `(account)` — phone-OTP login, my bookings, profile
- `(admin)` — dashboard, **planning calendar**, bookings, fleet, check-out/in,
  pricing, customers, caisse (cash ledger), reports, settings

## Design assets

The generated UI screens (HTML + PNG) live in [`../stitch-output/`](../stitch-output/).
Use them as the visual reference when building out each route.
