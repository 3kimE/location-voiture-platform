# 🚗 Location Voiture — System Blueprint
**Client:** Single agency, own fleet — Morocco — FR + AR (RTL) — Cash on delivery / pay at pickup
**Stack:** React + Next.js (App Router)

---

## 1. How many "sides" does the system need? → **3 sides, 1 codebase**

| Side | Who | What |
|------|-----|------|
| **1. Public site** | Visitors / customers | Browse fleet, check availability, book, content/SEO pages |
| **2. Customer area** | Logged-in customers (optional account) | My bookings, documents, modify/cancel |
| **3. Admin back-office** | Owner + staff | Fleet, bookings calendar, pricing, customers, contracts, reports |

**Yes, you absolutely need the admin side.** Without it the agency manages bookings by phone/Excel and the site is just a brochure. The admin is where the real value is: availability calendar, preventing double-bookings, contracts, and cash tracking.

> One Next.js project: `/(public)`, `/(account)`, `/(admin)` route groups. No need for separate apps at this scale.
> **Note:** Customer accounts should be OPTIONAL — guest booking is the #1 conversion rule in car rental. Forcing signup kills bookings.

---

## 2. Public Site — Page Inventory (≈ 20 pages)

### Core funnel
| # | Page | Route | Notes |
|---|------|-------|-------|
| 1 | Home | `/` | Hero + search widget (dates, pickup/return location), featured cars, trust signals, reviews, WhatsApp button |
| 2 | Fleet / Search results | `/voitures` | Filterable grid: category (citadine, SUV, luxe…), gearbox, fuel, price. Availability-aware when dates set |
| 3 | Car detail | `/voitures/[slug]` | Gallery, specs, price table (1-3j / 4-7j / 8-15j / 15j+), conditions, similar cars, "Réserver" CTA |
| 4 | Booking — Step 1: Dates & lieux | `/reservation` | Pickup/return date+time, pickup/return location (agence, aéroport, hôtel, livraison) |
| 5 | Booking — Step 2: Extras | `/reservation/options` | Siège bébé, GPS, conducteur additionnel, assurance tous risques, livraison aéroport |
| 6 | Booking — Step 3: Conducteur | `/reservation/conducteur` | Name, phone (WhatsApp), email, CIN/passport, permis number, age check (21+/23+ per category), flight number if airport |
| 7 | Booking — Step 4: Récap & confirmation | `/reservation/confirmation` | Price summary, deposit info (caution en espèces/empreinte), CGV checkbox, confirm → **no online payment, COD** |
| 8 | Booking success | `/reservation/merci` | Ref number, WhatsApp confirmation link, what-to-bring checklist (permis, CIN, caution) |

### Content & SEO (critical in Morocco — people search "location voiture marrakech pas cher")
| # | Page | Route |
|---|------|-------|
| 9 | À propos | `/a-propos` |
| 10 | Nos services | `/services` (livraison aéroport, longue durée, avec chauffeur si offert) |
| 11 | Landing par ville/aéroport | `/location-voiture-[ville]` (Marrakech, Casablanca, Agadir, Aéroport RAK/CMN…) — **the SEO money pages** |
| 12 | Landing par catégorie | `/location-[categorie]` (SUV, pas-cher, luxe, automatique) |
| 13 | FAQ | `/faq` (caution, documents, kilométrage, carburant, frontière) |
| 14 | Blog | `/blog` + `/blog/[slug]` (conduire au Maroc, conseils…) |
| 15 | Contact | `/contact` (map, phone, WhatsApp deep link, form) |
| 16 | Avis clients | `/avis` (Google reviews embed) |

### Legal / utility
| # | Page | Route |
|---|------|-------|
| 17 | CGV / Conditions de location | `/conditions` |
| 18 | Politique de confidentialité (Loi 09-08) | `/confidentialite` |
| 19 | Mentions légales | `/mentions-legales` |
| 20 | 404 / erreur | custom |

### Customer area (lightweight, ~4 pages)
| # | Page | Route |
|---|------|-------|
| 21 | Mes réservations | `/compte/reservations` |
| 22 | Détail réservation (modifier / annuler / prolonger) | `/compte/reservations/[ref]` |
| 23 | Mon profil + documents | `/compte/profil` |
| 24 | Login / OTP | `/connexion` — **phone OTP via WhatsApp/SMS, not email-password** (Moroccan users) |

---

## 3. Admin Back-Office — Modules (≈ 15 screens)

| # | Module | Key features |
|---|--------|-------------|
| 1 | **Dashboard** | Today's pickups/returns, revenue MTD, fleet utilization %, overdue returns, pending requests |
| 2 | **Calendrier / Planning** ⭐ | Gantt view: cars × days. Drag bookings, see conflicts, block periods. **The most important screen** |
| 3 | **Réservations — liste** | Filter by status, search by ref/name/phone |
| 4 | **Réservation — détail** | Full lifecycle actions: confirm, modify, check-out (départ), check-in (retour), cancel, no-show |
| 5 | **Check-out (départ véhicule)** | État des lieux: photos, fuel level, km, deposit collected (cash amount / cheque), contract generation → print/PDF |
| 6 | **Check-in (retour véhicule)** | Compare état des lieux, fuel diff, km driven, late hours, damages → extra charges, deposit refund record |
| 7 | **Flotte — véhicules** | CRUD: photos, specs, immatriculation, category, status (disponible / loué / maintenance / hors service) |
| 8 | **Maintenance & documents véhicule** | Vidange (by km), assurance expiry, visite technique expiry, vignette — with alerts |
| 9 | **Tarification** | Per car/category: daily rate tiers by duration, saisons (haute: été + fêtes religieuses, basse), weekend, extras pricing |
| 10 | **Clients** | CRM-lite: history, documents (CIN/permis scans), blacklist flag |
| 11 | **Contrats** | Generated PDF contracts (FR/AR), templates, signature |
| 12 | **Caisse / Paiements** | Cash received per booking, deposits held/returned, expenses — essential for COD model |
| 13 | **Rapports** | Revenue by period/car/category, utilization, top clients |
| 14 | **Contenu** | Manage SEO landing pages, blog, FAQ, reviews moderation |
| 15 | **Paramètres & utilisateurs** | Agency info, locations, staff roles (Owner / Agent), notification templates |

---

## 4. Booking State Machine — ALL scenarios

```
DEMANDE (pending) ──confirm──► CONFIRMÉE ──check-out──► EN COURS ──check-in──► TERMINÉE
    │                            │    │                    │  │
    │ reject/expire              │    │ no-show            │  │ late return → frais retard
    ▼                            │    ▼                    │  ▼
  REFUSÉE / EXPIRÉE              │  NO-SHOW                │ LITIGE (damage/impayé) ──► TERMINÉE
                                 │                         │
                                 ▼                         ▼
                              ANNULÉE              PROLONGÉE (extension → back to EN COURS)
```

**Every case handled:**
- **Pending → Confirm:** COD model = every booking starts as a *request*; agent confirms by phone/WhatsApp within X hours (auto-expire after 24h)
- **Availability:** real-time check against calendar + buffer time between rentals (e.g. 2h cleaning)
- **Modification:** dates/car/extras change → recalculate price, re-check availability
- **Cancellation:** free (no prepayment) but track repeat offenders → blacklist
- **No-show:** auto-flag after pickup time + grace period; car released back to inventory
- **Late return:** grace 1h, then charge per-hour/day; planning shows conflict alert if next booking affected
- **Extension (prolongation):** customer requests via WhatsApp/account → check next booking conflict → new contract addendum
- **Damage at return:** photos comparison, deduct from cash deposit, dispute state
- **Deposit (caution):** cash or cheque de garantie recorded at check-out, returned at check-in — fully tracked in Caisse
- **Underage / license < 2 years:** validation rule per category at booking step 3
- **Airport delivery:** flight number field → staff sees flight in planning
- **Out-of-hours pickup:** surcharge option

---

## 5. Pricing model

- **Duration tiers:** 1–3j / 4–7j / 8–15j / 16–29j / 30j+ (monthly) — price per day decreases
- **Seasons:** haute saison (juin–sept, Aïd, fin d'année), moyenne, basse — multiplier per season
- **Extras:** flat/day (siège bébé, GPS, conducteur additionnel) or flat/booking (livraison aéroport)
- **Kilométrage:** illimité (the Moroccan standard, advertise it) or 250km/day + DH/km
- **Fuel policy:** plein/plein (full-to-full) — the only fair one, advertise it
- **Caution:** per category (e.g. 5 000 DH citadine, 10 000 DH SUV) — displayed clearly BEFORE booking (top trust factor)

---

## 6. Next.js Architecture

```
app/
├── (public)/           # SSG/ISR — SEO pages, fleet, car details
│   ├── page.tsx                    # Home
│   ├── voitures/ [slug]/
│   ├── location-voiture-[ville]/   # ISR SEO landings
│   ├── reservation/                # client-side funnel, server actions
│   └── blog/ faq/ contact/ ...
├── (account)/compte/   # auth (phone OTP), SSR
├── (admin)/admin/      # role-protected, client-heavy (calendar)
└── api/                # availability, bookings, webhooks (WhatsApp)
```

- **i18n:** `next-intl` — routes `/fr/*` & `/ar/*`, `dir="rtl"` per locale, Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`) so RTL is automatic
- **DB:** PostgreSQL + Prisma. Core tables: `cars, categories, rate_tiers, seasons, bookings, booking_extras, customers, contracts, inspections (checkout/checkin), payments (cash ledger), maintenances, blocks`
- **Availability engine:** one query — overlapping date ranges per car + status + buffer; UNIQUE constraint/transaction to prevent double-booking
- **Rendering:** ISR for SEO pages (revalidate on admin content change), dynamic for search/booking, streaming for admin
- **Auth:** NextAuth/Auth.js — phone OTP for customers, credentials+2FA for admin roles
- **Notifications:** WhatsApp Business API (or wa.me deep links day 1) + email fallback — booking received, confirmed, reminder J-1, return reminder
- **PDF contracts:** server-generated (react-pdf / puppeteer), FR/AR templates

---

## 7. What makes it CONVERT (Morocco-specific)

1. **WhatsApp everywhere** — floating button, booking confirmation via WhatsApp, OTP via WhatsApp
2. **Prices in MAD, all-inclusive** — no surprise fees; show caution amount upfront
3. **Guest checkout** — no forced account
4. **Trust signals** — Google reviews score, real photos of real cars (not stock), "agence physique" address + map
5. **Mobile-first** — 80%+ of Moroccan traffic is mobile
6. **"Kilométrage illimité" + "Annulation gratuite"** badges — top decision factors
7. **City/airport SEO landing pages** — where the organic traffic comes from
8. **Fast availability answer** — request → response SLA shown ("confirmation en moins de 30 min")
9. **FR default, AR toggle** — full RTL, not machine-translated
10. **Speed:** ISR + image optimization → LCP < 2.5s (Google ranks it)

---

## Build order (proposed)

1. **Phase 1 — UI design (Stitch):** all public pages + booking funnel + admin core screens
2. **Phase 2 — Public site + booking request flow** (no account yet)
3. **Phase 3 — Admin:** calendar, bookings, fleet, check-out/check-in, caisse
4. **Phase 4 — Customer area + WhatsApp automation + SEO landings**
