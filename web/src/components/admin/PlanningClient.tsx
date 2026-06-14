"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { useBookings } from "@/lib/mock/bookings";
import { demoFleet } from "@/lib/demo-admin";
import { statusColor, type AdminBookingStatus } from "@/lib/demo-admin";
import { PageTitle } from "./ui";

const DAYS = 14;
const DAY_MS = 86_400_000;

const barColor: Record<AdminBookingStatus, string> = {
  PENDING: "bg-amber-400",
  CONFIRMED: "bg-emerald-500",
  IN_PROGRESS: "bg-blue-500",
  COMPLETED: "bg-slate-500",
  CANCELLED: "bg-red-400",
  NO_SHOW: "bg-red-400",
};

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function PlanningClient() {
  const t = useTranslations("Admin");
  const bookings = useBookings();
  const router = useRouter();
  const [offset, setOffset] = useState(0); // weeks offset

  const base = startOfDay(new Date());
  base.setDate(base.getDate() + offset * 7);
  const days = Array.from({ length: DAYS }, (_, i) => new Date(base.getTime() + i * DAY_MS));
  const windowStart = base.getTime();
  const windowEnd = windowStart + DAYS * DAY_MS;

  return (
    <div>
      <PageTitle
        title={t("planning.title")}
        action={
          <div className="flex items-center gap-2">
            <button onClick={() => setOffset((o) => o - 1)} className="rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5">←</button>
            <button onClick={() => setOffset(0)} className="rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5">{t("planning.today")}</button>
            <button onClick={() => setOffset((o) => o + 1)} className="rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/5">→</button>
          </div>
        }
      />

      <div className="mb-3 flex flex-wrap gap-4 text-xs text-slate-400">
        <Legend color="bg-amber-400" label={t("status.PENDING")} />
        <Legend color="bg-emerald-500" label={t("status.CONFIRMED")} />
        <Legend color="bg-blue-500" label={t("status.IN_PROGRESS")} />
        <Legend color="bg-slate-500" label={t("status.COMPLETED")} />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04] shadow-sm">
        <div className="min-w-[900px]">
          {/* Header */}
          <div className="grid" style={{ gridTemplateColumns: `180px repeat(${DAYS}, 1fr)` }}>
            <div className="border-b border-r border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-500">{t("planning.vehicle")}</div>
            {days.map((d, i) => {
              const isToday = startOfDay(new Date()).getTime() === d.getTime();
              return (
                <div key={i} className={`border-b border-white/10 py-2 text-center text-[11px] ${isToday ? "bg-brand-500/10 font-bold text-brand-300" : "text-slate-500"}`}>
                  <div>{d.toLocaleDateString("fr-FR", { weekday: "short" })}</div>
                  <div>{d.getDate()}</div>
                </div>
              );
            })}
          </div>

          {/* Rows */}
          {demoFleet.map((car) => {
            const bars = bookings.filter(
              (b) =>
                b.car === car.name &&
                b.status !== "CANCELLED" &&
                new Date(b.pickupAt).getTime() < windowEnd &&
                new Date(b.returnAt).getTime() > windowStart,
            );
            return (
              <div key={car.plate} className="relative grid items-center border-b border-white/10" style={{ gridTemplateColumns: `180px repeat(${DAYS}, 1fr)`, minHeight: 48 }}>
                <div className="border-r border-white/10 px-3 py-2">
                  <div className="text-sm font-medium">{car.name}</div>
                  <div className="text-[11px] text-slate-500">{car.plate}</div>
                </div>
                {days.map((_, i) => <div key={i} className="h-full border-r border-white/5" />)}

                {/* Booking bars overlaid */}
                {bars.map((b) => {
                  const s = Math.max(0, Math.floor((new Date(b.pickupAt).getTime() - windowStart) / DAY_MS));
                  const e = Math.min(DAYS, Math.ceil((new Date(b.returnAt).getTime() - windowStart) / DAY_MS));
                  const span = Math.max(1, e - s);
                  return (
                    <button
                      key={b.ref}
                      onClick={() => router.push(`/admin/reservations/${b.ref}`)}
                      title={`${b.ref} · ${b.customer}`}
                      className={`absolute top-1.5 h-9 truncate rounded-md px-2 text-left text-[11px] font-semibold text-white ${barColor[b.status]}`}
                      style={{
                        left: `calc(180px + ${s} * ((100% - 180px) / ${DAYS}) + 2px)`,
                        width: `calc(${span} * ((100% - 180px) / ${DAYS}) - 4px)`,
                      }}
                    >
                      {b.customer.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`inline-block h-3 w-3 rounded ${color}`} /> {label}
    </span>
  );
}
