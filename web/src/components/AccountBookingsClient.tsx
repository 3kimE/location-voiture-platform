"use client";

import { useTranslations } from "next-intl";
import { useBookings } from "@/lib/mock/bookings";
import { statusColor } from "@/lib/demo-admin";
import { Link } from "@/i18n/routing";

function fmt(v: string) {
  const d = new Date(v);
  return isNaN(d.getTime()) ? v : d.toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" });
}

export function AccountBookingsClient() {
  const t = useTranslations("Account");
  const s = useTranslations("Status");
  const bookings = useBookings();

  if (bookings.length === 0) {
    return <p className="mt-8 text-slate-400">{t("empty")}</p>;
  }

  return (
    <div className="mt-8 space-y-4">
      {bookings.map((b) => (
        <div key={b.ref} className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-semibold text-white">{b.car}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColor[b.status]}`}>{s(b.status)}</span>
            </div>
            <p className="mt-1 text-sm text-slate-400">{t("ref")} {b.ref} · {fmt(b.pickupAt)} → {fmt(b.returnAt)}</p>
            <p className="text-sm text-slate-400">{b.pickupLocation}</p>
          </div>
          <div className="text-right">
            <div className="font-display text-xl font-bold text-brand-300">{b.total.toLocaleString("fr-FR")} MAD</div>
            <div className="text-xs text-slate-500">{b.paid ? t("paid") : t("toPay")}</div>
            <Link href={`/compte/${b.ref}`} className="mt-2 inline-block rounded-lg bg-brand-600 px-3 py-1 text-xs font-semibold text-white hover:bg-brand-500">
              {t("details")}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
