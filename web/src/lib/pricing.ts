/**
 * Pricing engine — single source of truth for how a booking total is computed.
 * Mirrors the blueprint: duration tiers (price/day drops with longer rentals),
 * seasonal multipliers (haute/basse saison), and extras (per-day or flat).
 *
 * Everything is in whole MAD (no decimals) and computed server-side; the UI only
 * ever displays what this returns.
 */

export type RateTier = {
  minDays: number;
  maxDays: number | null;
  pricePerDay: number;
};

export type Season = {
  name: string;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
  multiplier: number;
};

export type ExtraSelection = {
  name: string;
  priceType: "PER_DAY" | "FLAT";
  price: number;
  quantity?: number;
};

/** Inclusive day count, billed per started day (a 7-night rental = 7 days). */
export function rentalDays(pickup: Date, dropoff: Date): number {
  const ms = dropoff.getTime() - pickup.getTime();
  return Math.max(1, Math.ceil(ms / (1000 * 60 * 60 * 24)));
}

/** Pick the tier whose [minDays, maxDays] range contains the rental length. */
export function pickTier(tiers: RateTier[], days: number): RateTier | null {
  const sorted = [...tiers].sort((a, b) => a.minDays - b.minDays);
  let chosen: RateTier | null = null;
  for (const t of sorted) {
    const withinMin = days >= t.minDays;
    const withinMax = t.maxDays == null || days <= t.maxDays;
    if (withinMin && withinMax) chosen = t;
    else if (withinMin && t.maxDays != null && days > t.maxDays) chosen = t; // fall through to widest matched
  }
  return chosen ?? sorted[sorted.length - 1] ?? null;
}

/**
 * Average season multiplier across the rental period. A booking that straddles
 * two seasons is weighted by how many days fall in each.
 */
export function seasonMultiplier(pickup: Date, days: number, seasons: Season[]): number {
  if (!seasons.length) return 1;
  let sum = 0;
  for (let i = 0; i < days; i++) {
    const d = new Date(pickup);
    d.setDate(d.getDate() + i);
    sum += multiplierForDate(d, seasons);
  }
  return sum / days;
}

function multiplierForDate(date: Date, seasons: Season[]): number {
  const md = (date.getMonth() + 1) * 100 + date.getDate();
  for (const s of seasons) {
    const start = s.startMonth * 100 + s.startDay;
    const end = s.endMonth * 100 + s.endDay;
    const inRange =
      start <= end ? md >= start && md <= end : md >= start || md <= end; // wraps year-end
    if (inRange) return s.multiplier;
  }
  return 1;
}

export type Quote = {
  days: number;
  pricePerDay: number; // après saison
  basePrice: number; // location seule
  extrasPrice: number;
  deliveryFee: number;
  total: number;
  cautionAmount: number;
  lines: { label: string; amount: number }[];
};

export function quote(params: {
  pickup: Date;
  dropoff: Date;
  tiers: RateTier[];
  seasons: Season[];
  cautionAmount: number;
  extras?: ExtraSelection[];
  deliveryFee?: number;
}): Quote {
  const { pickup, dropoff, tiers, seasons, cautionAmount } = params;
  const days = rentalDays(pickup, dropoff);
  const tier = pickTier(tiers, days);
  const baseRate = tier?.pricePerDay ?? 0;
  const mult = seasonMultiplier(pickup, days, seasons);
  const pricePerDay = Math.round(baseRate * mult);
  const basePrice = pricePerDay * days;

  const lines: { label: string; amount: number }[] = [
    { label: `${days} jour(s) × ${pricePerDay} MAD`, amount: basePrice },
  ];

  let extrasPrice = 0;
  for (const e of params.extras ?? []) {
    const qty = e.quantity ?? 1;
    const amount = e.priceType === "PER_DAY" ? e.price * days * qty : e.price * qty;
    extrasPrice += amount;
    lines.push({ label: e.name, amount });
  }

  const deliveryFee = params.deliveryFee ?? 0;
  if (deliveryFee > 0) lines.push({ label: "Livraison", amount: deliveryFee });

  const total = basePrice + extrasPrice + deliveryFee;
  return { days, pricePerDay, basePrice, extrasPrice, deliveryFee, total, cautionAmount, lines };
}
