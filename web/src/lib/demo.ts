import type { CarCardData } from "@/components/CarCard";

/**
 * Demo fleet so the UI renders before a database is connected/seeded.
 * Replace with Prisma queries (prisma.car.findMany) once the DB is up.
 */
export const demoCars: CarCardData[] = [
  { slug: "dacia-logan", name: "Dacia Logan", category: "Berline", gearbox: "MANUAL", fuel: "Diesel", seats: 5, airCon: true, pricePerDay: 250, photo: "https://images.unsplash.com/photo-1549924231-f129b911e442?w=800&q=80" },
  { slug: "hyundai-i10", name: "Hyundai i10", category: "Citadine", gearbox: "MANUAL", fuel: "Essence", seats: 4, airCon: true, pricePerDay: 220, photo: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80" },
  { slug: "renault-clio", name: "Renault Clio", category: "Citadine", gearbox: "MANUAL", fuel: "Diesel", seats: 5, airCon: true, pricePerDay: 280, photo: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80" },
  { slug: "dacia-duster", name: "Dacia Duster", category: "SUV", gearbox: "MANUAL", fuel: "Diesel", seats: 5, airCon: true, pricePerDay: 350, photo: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80" },
  { slug: "kia-picanto", name: "Kia Picanto", category: "Citadine", gearbox: "AUTOMATIC", fuel: "Essence", seats: 4, airCon: true, pricePerDay: 240, photo: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80" },
  { slug: "hyundai-tucson", name: "Hyundai Tucson", category: "SUV", gearbox: "AUTOMATIC", fuel: "Diesel", seats: 5, airCon: true, pricePerDay: 550, photo: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80" },
];

export function getDemoCar(slug: string): CarCardData | undefined {
  return demoCars.find((c) => c.slug === slug);
}

/**
 * Extra gallery shots appended after each car's cover photo (placeholders —
 * swap for real per-car photos, or load from Supabase `cars.photos` in Phase 2).
 */
const DETAIL_SHOTS = [
  "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1000&q=80", // interior
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1000&q=80", // dashboard
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000&q=80", // exterior detail
];

/** Full image gallery for a car: its cover first, then the detail shots. */
export function galleryFor(slug: string): string[] {
  const car = getDemoCar(slug);
  return car ? [car.photo, ...DETAIL_SHOTS] : DETAIL_SHOTS;
}

/**
 * Optional promo video per car (mp4 URL or YouTube link). Shows as a playable
 * slide in the gallery. The sample below is a placeholder — replace with a real
 * car video, or load from Supabase `cars.video`.
 */
export const carVideos: Record<string, string> = {
  "dacia-duster": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
};

/** Per-category caution (MAD), mirrors prisma/seed.ts. */
export const demoCaution: Record<string, number> = {
  Citadine: 3000,
  Berline: 5000,
  SUV: 8000,
  Luxe: 15000,
};

export type DemoExtra = {
  slug: string;
  name: string;
  priceType: "PER_DAY" | "FLAT";
  price: number;
};

export const demoExtras: DemoExtra[] = [
  { slug: "siege-bebe", name: "Siège bébé", priceType: "PER_DAY", price: 30 },
  { slug: "rehausseur", name: "Rehausseur enfant", priceType: "PER_DAY", price: 20 },
  { slug: "gps", name: "GPS", priceType: "PER_DAY", price: 25 },
  { slug: "conducteur-additionnel", name: "Conducteur additionnel", priceType: "PER_DAY", price: 40 },
  { slug: "livraison-hotel", name: "Livraison à l'hôtel", priceType: "FLAT", price: 150 },
];

/** Insurance/protection tiers — the dedicated funnel step (Sixt/Europcar pattern). */
export type Protection = {
  slug: string;
  name: string;
  tagline: string;
  pricePerDay: number;
  features: string[];
  recommended?: boolean;
};

export const demoProtections: Protection[] = [
  {
    slug: "basique",
    name: "Protection Basique",
    tagline: "Incluse",
    pricePerDay: 0,
    features: ["Responsabilité civile", "Franchise standard", "Assistance de base"],
  },
  {
    slug: "confiance",
    name: "Protection Confiance",
    tagline: "La plus choisie",
    pricePerDay: 60,
    features: ["Franchise réduite de 50%", "Bris de glace inclus", "Assistance 24/7"],
    recommended: true,
  },
  {
    slug: "tous-risques",
    name: "Tous risques sans franchise",
    tagline: "Zéro souci",
    pricePerDay: 120,
    features: ["Franchise à 0 MAD", "Pneus & bris de glace", "Vol & dommages couverts"],
  },
];

export function getDemoProtection(slug?: string): Protection | undefined {
  return demoProtections.find((p) => p.slug === slug);
}
