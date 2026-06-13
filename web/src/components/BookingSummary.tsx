"use client";

import { useTranslations } from "next-intl";
import { useBookingDraft } from "@/lib/booking-store";
import { demoExtras, getDemoProtection } from "@/lib/demo";
import { quote, type ExtraSelection } from "@/lib/pricing";

const SEASONS = [
  { name: "Basse", startMonth: 1, startDay: 6, endMonth: 6, endDay: 14, multiplier: 1.0 },
  { name: "Haute", startMonth: 6, startDay: 15, endMonth: 9, endDay: 15, multiplier: 1.4 },
  { name: "Fetes", startMonth: 12, startDay: 15, endMonth: 1, endDay: 5, multiplier: 1.6 },
];

/** Live price summary, recomputed from the draft with the same engine used elsewhere. */
export function BookingSummary({ caution = 5000 }: { caution?: number }) {
  const t = useTranslations("Booking");
  const d = useBookingDraft();

  if (!d.carSlug || !d.pickupAt || !d.returnAt || !d.pricePerDay) {
    return (
      <aside className="card p-5 text-sm text-slate-400">
        {t("summarySelect")}
      </aside>
    );
  }

  const selectedExtras: ExtraSelection[] = demoExtras
    .filter((e) => d.extras.includes(e.slug))
    .map((e) => ({ name: e.name, priceType: e.priceType, price: e.price }));

  const protection = getDemoProtection(d.protection);
  if (protection) {
    selectedExtras.unshift({
      name: `Assurance — ${protection.name}`,
      priceType: "PER_DAY",
      price: protection.pricePerDay,
    });
  }

  const q = quote({
    pickup: new Date(d.pickupAt),
    dropoff: new Date(d.returnAt),
    tiers: [{ minDays: 1, maxDays: null, pricePerDay: d.pricePerDay }],
    seasons: SEASONS,
    cautionAmount: caution,
    extras: selectedExtras,
  });

  return (
    <aside className="card sticky top-20 p-5">
      <h3 className="font-display text-lg font-semibold text-white">{d.carName}</h3>
      <p className="mt-1 text-xs text-slate-400">
        {fmt(d.pickupAt)} → {fmt(d.returnAt)}
      </p>
      <ul className="mt-4 space-y-1.5 text-sm">
        {q.lines.map((l, i) => (
          <li key={i} className="flex justify-between gap-2">
            <span className="text-slate-300">{l.label}</span>
            <span className="font-medium text-white">{l.amount} MAD</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-between border-t border-white/10 pt-3 font-display text-xl font-bold text-white">
        <span>{t("total")}</span>
        <span className="text-brand-300">{q.total} MAD</span>
      </div>
      <p className="mt-3 rounded-lg bg-brand-500/10 p-3 text-xs text-brand-200">
        {t("payNote")}<br />
        {t("caution")} : {q.cautionAmount} MAD
      </p>
    </aside>
  );
}

function fmt(v: string) {
  const d = new Date(v);
  return isNaN(d.getTime()) ? v : d.toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" });
}
