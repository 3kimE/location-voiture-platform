"use client";

import { useSyncExternalStore } from "react";
import { demoBookings, type AdminBooking, type AdminBookingStatus } from "@/lib/demo-admin";
import { getDemoCar, demoCaution, demoExtras, getDemoProtection } from "@/lib/demo";
import { quote, type ExtraSelection } from "@/lib/pricing";
import type { BookingDraft } from "@/lib/booking-store";
import { brand } from "@/config/brand";
import { getSupabase } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Bookings store. When Supabase is configured it is the real backend: data is
 * read from Postgres, kept live via Realtime, and every mutation is persisted.
 * Without Supabase it falls back to a localStorage mock so the demo still works.
 *
 * Components keep using `useBookings()` / `updateBookingStatus()` etc — the
 * backend swap is invisible to them.
 */

const KEY = "atlasdrive.bookings.v2";

const SEASONS = [
  { name: "Basse", startMonth: 1, startDay: 6, endMonth: 6, endDay: 14, multiplier: 1.0 },
  { name: "Haute", startMonth: 6, startDay: 15, endMonth: 9, endDay: 15, multiplier: 1.4 },
  { name: "Fetes", startMonth: 12, startDay: 15, endMonth: 1, endDay: 5, multiplier: 1.6 },
];

const listeners = new Set<() => void>();
let cache: AdminBooking[] | null = null;
let loaded = false;

function seedData(): AdminBooking[] {
  return demoBookings.map((b) => ({ ...b }));
}

// ── Supabase row <-> app shape ──
type Row = Record<string, unknown>;
function fromRow(r: Row): AdminBooking {
  return {
    ref: String(r.ref),
    customer: String(r.customer),
    phone: String(r.phone),
    car: String(r.car),
    plate: (r.plate as string) ?? "—",
    pickupAt: String(r.pickup_at),
    returnAt: String(r.return_at),
    pickupLocation: String(r.pickup_location),
    total: Number(r.total),
    caution: Number(r.caution),
    paid: Boolean(r.paid),
    status: r.status as AdminBookingStatus,
  };
}
function toRow(b: AdminBooking): Row {
  return {
    ref: b.ref, customer: b.customer, phone: b.phone, car: b.car, plate: b.plate,
    pickup_at: b.pickupAt, return_at: b.returnAt, pickup_location: b.pickupLocation,
    total: b.total, caution: b.caution, paid: b.paid, status: b.status,
  };
}

function emit() {
  listeners.forEach((l) => l());
}

/** First client read + (if configured) live Supabase subscription. */
function ensureLoaded() {
  if (loaded || typeof window === "undefined" || !isSupabaseConfigured()) return;
  loaded = true;
  const sb = getSupabase();
  if (!sb) return;
  const refresh = async () => {
    const { data } = await sb.from("bookings").select("*").order("created_at", { ascending: false });
    if (data) { cache = (data as Row[]).map(fromRow); emit(); }
  };
  void refresh();
  sb.channel("rt-bookings")
    .on("postgres_changes", { event: "*", schema: "public", table: "bookings" }, () => void refresh())
    .subscribe();
}

function lsRead(): AdminBooking[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    const seed = seedData();
    localStorage.setItem(KEY, JSON.stringify(seed));
    return seed;
  }
  try {
    return JSON.parse(raw) as AdminBooking[];
  } catch {
    return seedData();
  }
}

function snapshot(): AdminBooking[] {
  if (cache) return cache;
  if (typeof window === "undefined") return serverSnapshot;
  // Configured: show seed instantly, Supabase load replaces it. Else: localStorage.
  cache = isSupabaseConfigured() ? seedData() : lsRead();
  return cache;
}

const serverSnapshot = seedData();

/** Apply an optimistic local change (+ persist to localStorage when not on Supabase). */
function applyLocal(rows: AdminBooking[]) {
  cache = rows;
  emit();
  if (!isSupabaseConfigured() && typeof window !== "undefined") {
    localStorage.setItem(KEY, JSON.stringify(rows));
  }
}

export function useBookings(): AdminBooking[] {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      ensureLoaded();
      return () => listeners.delete(cb);
    },
    snapshot,
    () => serverSnapshot,
  );
}

export function updateBookingStatus(ref: string, status: AdminBookingStatus) {
  applyLocal(snapshot().map((b) => (b.ref === ref ? { ...b, status } : b)));
  if (isSupabaseConfigured()) void getSupabase()?.from("bookings").update({ status }).eq("ref", ref);
}

export function markPaid(ref: string, paid = true) {
  applyLocal(snapshot().map((b) => (b.ref === ref ? { ...b, paid } : b)));
  if (isSupabaseConfigured()) void getSupabase()?.from("bookings").update({ paid }).eq("ref", ref);
}

/** Check-out: vehicle leaves the agency — payment collected, deposit taken. */
export function checkOut(ref: string) {
  applyLocal(snapshot().map((b) => (b.ref === ref ? { ...b, status: "IN_PROGRESS", paid: true } : b)));
  if (isSupabaseConfigured()) void getSupabase()?.from("bookings").update({ status: "IN_PROGRESS", paid: true }).eq("ref", ref);
}

/** Check-in: vehicle returned — booking closed. Extra fees recorded on the total. */
export function checkIn(ref: string, extraFees = 0) {
  const current = snapshot().find((b) => b.ref === ref);
  const newTotal = (current?.total ?? 0) + extraFees;
  applyLocal(snapshot().map((b) => (b.ref === ref ? { ...b, status: "COMPLETED", total: newTotal } : b)));
  if (isSupabaseConfigured()) void getSupabase()?.from("bookings").update({ status: "COMPLETED", total: newTotal }).eq("ref", ref);
}

export function getBooking(ref: string): AdminBooking | undefined {
  return snapshot().find((b) => b.ref === ref);
}

function nextRef(): string {
  const year = new Date().getFullYear();
  const seq = snapshot().length + 460;
  return `AD-${year}-${String(seq).padStart(4, "0")}`;
}

export type CreateResult = { ok: true; ref: string } | { ok: false; error: string };

/** Create a PENDING booking from the funnel draft (Supabase when configured, else mock). */
export async function createBookingMock(draft: BookingDraft): Promise<CreateResult> {
  if (!draft.carSlug || !draft.pickupAt || !draft.returnAt || !draft.driver || !draft.pricePerDay) {
    return { ok: false, error: "Informations de réservation incomplètes." };
  }
  const pickup = new Date(draft.pickupAt);
  const dropoff = new Date(draft.returnAt);
  if (!(dropoff > pickup)) return { ok: false, error: "La date de retour doit être après la prise." };

  const car = getDemoCar(draft.carSlug);
  if (!car) return { ok: false, error: "Véhicule introuvable." };

  const overlap = snapshot().some(
    (b) =>
      b.car === car.name &&
      ["PENDING", "CONFIRMED", "IN_PROGRESS"].includes(b.status) &&
      new Date(b.pickupAt) < dropoff &&
      new Date(b.returnAt) > pickup,
  );
  if (overlap) return { ok: false, error: "Ce véhicule n'est plus disponible sur cette période." };

  const selectedExtras: ExtraSelection[] = demoExtras
    .filter((e) => draft.extras.includes(e.slug))
    .map((e) => ({ name: e.name, priceType: e.priceType, price: e.price }));

  const protection = getDemoProtection(draft.protection);
  if (protection && protection.pricePerDay > 0) {
    selectedExtras.push({ name: `Assurance — ${protection.name}`, priceType: "PER_DAY", price: protection.pricePerDay });
  }

  const caution = demoCaution[car.category] ?? 5000;
  const q = quote({
    pickup,
    dropoff,
    tiers: [{ minDays: 1, maxDays: null, pricePerDay: draft.pricePerDay }],
    seasons: SEASONS,
    cautionAmount: caution,
    extras: selectedExtras,
  });

  const ref = nextRef();
  const booking: AdminBooking = {
    ref,
    customer: `${draft.driver.firstName} ${draft.driver.lastName}`,
    phone: `+212${draft.driver.phone}`,
    car: car.name,
    plate: "—",
    pickupAt: draft.pickupAt,
    returnAt: draft.returnAt,
    pickupLocation: draft.pickupLocation ?? brand.locations[0],
    total: q.total,
    caution: q.cautionAmount,
    paid: false,
    status: "PENDING",
  };

  if (isSupabaseConfigured()) {
    const sb = getSupabase();
    const { error } = (await sb?.from("bookings").insert(toRow(booking))) ?? { error: { message: "no client" } };
    if (error) return { ok: false, error: "Une erreur est survenue. Réessayez." };
  }
  applyLocal([booking, ...snapshot()]);
  return { ok: true, ref };
}
