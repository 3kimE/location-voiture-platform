"use client";

import { useSyncExternalStore } from "react";

/**
 * Lightweight client store for the booking funnel, persisted to sessionStorage so
 * the selection survives navigation between the 4 steps. No external dependency.
 */
export type BookingDraft = {
  carSlug?: string;
  carName?: string;
  pricePerDay?: number;
  pickupLocation?: string;
  returnLocation?: string;
  pickupAt?: string; // ISO-ish (datetime-local value)
  returnAt?: string;
  protection?: string; // protection tier slug
  extras: string[]; // extra slugs
  driver?: {
    firstName: string;
    lastName: string;
    phone: string;
    hasWhatsapp: boolean;
    email?: string;
    idNumber?: string;
    licenseNumber?: string;
    flightNumber?: string;
    comment?: string;
  };
};

const KEY = "atlasdrive.booking";
const empty: BookingDraft = { extras: [] };

function read(): BookingDraft {
  if (typeof window === "undefined") return empty;
  try {
    return { ...empty, ...JSON.parse(sessionStorage.getItem(KEY) || "{}") };
  } catch {
    return empty;
  }
}

const listeners = new Set<() => void>();
let cache: BookingDraft | null = null;

function emit() {
  cache = null;
  listeners.forEach((l) => l());
}

export function getDraft(): BookingDraft {
  if (cache) return cache;
  cache = read();
  return cache;
}

export function setDraft(patch: Partial<BookingDraft>) {
  const next = { ...read(), ...patch };
  sessionStorage.setItem(KEY, JSON.stringify(next));
  emit();
}

export function clearDraft() {
  sessionStorage.removeItem(KEY);
  emit();
}

export function useBookingDraft(): BookingDraft {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getDraft,
    () => empty,
  );
}
