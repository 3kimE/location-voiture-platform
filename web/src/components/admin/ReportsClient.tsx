"use client";

import { useTranslations } from "next-intl";
import { useBookings } from "@/lib/mock/bookings";
import { Kpi, PageTitle } from "./ui";

export function ReportsClient() {
  const t = useTranslations("Admin");
  const bookings = useBookings();

  const revenue = bookings.filter((b) => b.paid).reduce((s, b) => s + b.total, 0);
  const total = bookings.length;
  const noShow = bookings.filter((b) => b.status === "NO_SHOW").length;
  const cancelled = bookings.filter((b) => b.status === "CANCELLED").length;

  const byCar = new Map<string, number>();
  for (const b of bookings.filter((x) => x.paid)) byCar.set(b.car, (byCar.get(b.car) ?? 0) + b.total);
  const topCars = [...byCar.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const max = Math.max(1, ...topCars.map(([, v]) => v));

  return (
    <div>
      <PageTitle title={t("reports.title")} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label={t("reports.revenue")} value={`${revenue.toLocaleString("fr-FR")} MAD`} tone="emerald" />
        <Kpi label={t("reports.bookings")} value={String(total)} />
        <Kpi label={t("reports.noShowRate")} value={`${total ? Math.round((noShow / total) * 100) : 0}%`} tone="amber" />
        <Kpi label={t("reports.cancelRate")} value={`${total ? Math.round((cancelled / total) * 100) : 0}%`} />
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <h2 className="mb-4 font-semibold">{t("reports.topVehicles")}</h2>
        {topCars.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">{t("reports.noRevenue")}</p>
        ) : (
          <ul className="space-y-3">
            {topCars.map(([car, val]) => (
              <li key={car}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{car}</span>
                  <span className="font-semibold">{val.toLocaleString("fr-FR")} MAD</span>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-brand-600" style={{ width: `${(val / max) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
