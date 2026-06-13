/**
 * ───────────────────────────────────────────────────────────────────────────
 *  WHITE-LABEL CONFIG — change these values per client. Nothing else needs editing.
 * ───────────────────────────────────────────────────────────────────────────
 * This is the single source of truth for every client-specific value: name,
 * contact, city, map location, hours. Deploy one instance per agency and just
 * edit this file (+ the colors in tailwind.config.ts and NEXT_PUBLIC_* in .env).
 */

export const brand = {
  /** Product / agency name shown in the header, footer, titles. */
  name: "DriveNow",
  /** Optional second word styled in the accent color (set to "" to disable). */
  nameAccent: "",

  /** Legal entity for the legal pages. */
  legalName: "DriveNow SARL",

  /** The agency's home city — woven into hero copy and SEO. */
  city: "Marrakech",

  /** Contact details. */
  phone: "+212 5 24 00 00 00",
  whatsapp: "212600000000", // international format, digits only (used for wa.me)
  email: "contact@drivenow.example",
  address: "Avenue Mohammed V, Guéliz, Marrakech",
  hoursFr: "Lun-Dim : 8h - 22h",
  hoursAr: "الإثنين-الأحد: 8ص - 10م",

  /** Map: any address or "lat,lng" string — used by the embedded map (no API key). */
  mapQuery: "Avenue Mohammed V, Guéliz, Marrakech, Maroc",

  /** Pickup locations offered (used by search widget + booking). */
  locations: [
    "Agence centre-ville",
    "Aéroport",
    "Livraison à l'hôtel",
  ],
} as const;

export type Brand = typeof brand;
