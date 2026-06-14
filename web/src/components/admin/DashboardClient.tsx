"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { useBookings, updateBookingStatus } from "@/lib/mock/bookings";
import { Kpi, StatusBadge, fmtDate, PageTitle } from "./ui";

function isSameDay(a: string, b: Date) {
  const d = new Date(a);
  return d.getFullYear() === b.getFullYear() && d.getMonth() === b.getMonth() && d.getDate() === b.getDate();
}

export function DashboardClient() {
  const t = useTranslations("Admin");
  const bookings = useBookings();
  const today = new Date();

  const departures = bookings.filter((b) => isSameDay(b.pickupAt, today) && b.status === "CONFIRMED");
  const returns = bookings.filter((b) => isSameDay(b.returnAt, today) && b.status === "IN_PROGRESS");
  const pending = bookings.filter((b) => b.status === "PENDING");
  const revenue = bookings.filter((b) => b.paid).reduce((s, b) => s + b.total, 0);
  const rented = bookings.filter((b) => b.status === "IN_PROGRESS").length;
  const fleetSize = 6;

  return (
    <div>
      <PageTitle title={t("dashboard.title")} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label={t("dashboard.departuresToday")} value={String(departures.length)} />
        <Kpi label={t("dashboard.returnsToday")} value={String(returns.length)} />
        <Kpi label={t("dashboard.pendingRequests")} value={String(pending.length)} tone="amber" sub={t("dashboard.toConfirm")} />
        <Kpi label={t("dashboard.revenue")} value={`${revenue.toLocaleString("fr-FR")} MAD`} tone="emerald" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
          <h2 className="mb-3 font-semibold">{t("dashboard.pendingTitle")}</h2>
          {pending.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">{t("dashboard.noPending")}</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-start text-xs uppercase text-slate-500">
                <tr><th className="py-2">{t("common.ref")}</th><th>{t("common.client")}</th><th>{t("common.vehicle")}</th><th>{t("dashboard.pickup")}</th><th></th></tr>
              </thead>
              <tbody>
                {pending.map((b) => (
                  <tr key={b.ref} className="border-t border-white/10">
                    <td className="py-2 font-medium">{b.ref}</td>
                    <td>{b.customer}</td>
                    <td>{b.car}</td>
                    <td>{fmtDate(b.pickupAt)}</td>
                    <td className="text-end">
                      <button
                        onClick={() => updateBookingStatus(b.ref, "CONFIRMED")}
                        className="rounded-lg bg-brand-700 px-3 py-1 text-xs font-semibold text-white hover:bg-brand-800"
                      >
                        {t("common.confirm")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
          <h2 className="mb-3 font-semibold">{t("dashboard.utilization")}</h2>
          <div className="flex items-center justify-center py-4">
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full"
                 style={{ background: `conic-gradient(#10b981 ${(rented / fleetSize) * 360}deg, rgba(255,255,255,0.1) 0)` }}>
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-slate-900">
                <span className="font-display text-xl font-bold text-white">{Math.round((rented / fleetSize) * 100)}%</span>
                <span className="text-[10px] text-slate-500">{t("dashboard.rented")}</span>
              </div>
            </div>
          </div>
          <Link href="/admin/planning" className="block text-center text-sm font-semibold text-brand-300 hover:underline">
            {t("dashboard.viewPlanning")}
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <TodayList title={t("dashboard.departuresOfDay")} rows={departures} empty={t("dashboard.noDepartures")} />
        <TodayList title={t("dashboard.returnsOfDay")} rows={returns} empty={t("dashboard.noReturns")} />
      </div>
    </div>
  );
}

function TodayList({ title, rows, empty }: { title: string; rows: ReturnType<typeof useBookings>; empty: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
      <h2 className="mb-3 font-semibold">{title}</h2>
      {rows.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">{empty}</p>
      ) : (
        <ul className="space-y-2">
          {rows.map((b) => (
            <li key={b.ref} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-sm">
              <div>
                <div className="font-medium">{b.car}</div>
                <div className="text-xs text-slate-500">{b.customer} · {b.pickupLocation}</div>
              </div>
              <StatusBadge status={b.status} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
