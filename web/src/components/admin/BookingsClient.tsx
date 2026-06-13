"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { useBookings, updateBookingStatus } from "@/lib/mock/bookings";
import { type AdminBookingStatus } from "@/lib/demo-admin";
import { PageTitle, StatusBadge, fmtDate } from "./ui";

const TAB_KEYS: Array<"ALL" | AdminBookingStatus> = [
  "ALL", "PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED", "NO_SHOW",
];

export function BookingsClient() {
  const t = useTranslations("Admin");
  const bookings = useBookings();
  const [tab, setTab] = useState<"ALL" | AdminBookingStatus>("ALL");
  const [q, setQ] = useState("");

  const filtered = bookings.filter((b) => {
    const matchTab = tab === "ALL" || b.status === tab;
    const matchQ =
      !q ||
      b.ref.toLowerCase().includes(q.toLowerCase()) ||
      b.customer.toLowerCase().includes(q.toLowerCase()) ||
      b.phone.includes(q);
    return matchTab && matchQ;
  });

  const count = (key: "ALL" | AdminBookingStatus) =>
    key === "ALL" ? bookings.length : bookings.filter((b) => b.status === key).length;
  const tabLabel = (key: "ALL" | AdminBookingStatus) => (key === "ALL" ? t("common.all") : t(`status.${key}`));

  return (
    <div>
      <PageTitle title={t("bookings.title")} />

      <div className="mb-4 flex flex-wrap gap-2">
        {TAB_KEYS.map((key) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
              tab === key ? "bg-brand-700 text-white" : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            {tabLabel(key)} <span className="opacity-60">({count(key)})</span>
          </button>
        ))}
      </div>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("bookings.searchPlaceholder")}
        className="mb-4 h-10 w-full max-w-sm rounded-lg border border-gray-200 px-3 text-sm focus:border-brand-500 focus:outline-none"
      />

      <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="bg-gray-50 text-start text-xs uppercase text-gray-400">
            <tr>
              <th className="px-4 py-3">{t("common.ref")}</th>
              <th className="px-4">{t("common.client")}</th>
              <th className="px-4">{t("common.vehicle")}</th>
              <th className="px-4">{t("bookings.pickupReturn")}</th>
              <th className="px-4">{t("common.amount")}</th>
              <th className="px-4">{t("common.payment")}</th>
              <th className="px-4">{t("bookings.status")}</th>
              <th className="px-4">{t("common.actions")}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.ref} className={`border-t border-gray-50 hover:bg-gray-50/60 ${b.status === "PENDING" ? "bg-amber-50/40" : ""}`}>
                <td className="px-4 py-3 font-medium">
                  <Link href={`/admin/reservations/${b.ref}`} className="text-brand-700 hover:underline">{b.ref}</Link>
                </td>
                <td className="px-4">
                  <div>{b.customer}</div>
                  <div className="text-xs text-gray-400">{b.phone}</div>
                </td>
                <td className="px-4">{b.car}</td>
                <td className="px-4 text-xs">{fmtDate(b.pickupAt)} → {fmtDate(b.returnAt)}</td>
                <td className="px-4 font-medium">{b.total.toLocaleString("fr-FR")} MAD</td>
                <td className="px-4">
                  <span className={`text-xs font-semibold ${b.paid ? "text-emerald-600" : "text-gray-400"}`}>
                    {b.paid ? t("common.paid") : t("common.toPay")}
                  </span>
                </td>
                <td className="px-4"><StatusBadge status={b.status} /></td>
                <td className="px-4">
                  <QuickActions ref_={b.ref} status={b.status} />
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={8} className="px-4 py-10 text-center text-gray-400">{t("bookings.none")}</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function QuickActions({ ref_, status }: { ref_: string; status: AdminBookingStatus }) {
  const t = useTranslations("Admin");
  const next: Partial<Record<AdminBookingStatus, { label: string; to: AdminBookingStatus }>> = {
    PENDING: { label: t("common.confirm"), to: "CONFIRMED" },
    CONFIRMED: { label: t("bookings.checkout"), to: "IN_PROGRESS" },
    IN_PROGRESS: { label: t("bookings.checkin"), to: "COMPLETED" },
  };
  const action = next[status];
  if (!action) return <span className="text-xs text-gray-300">—</span>;
  return (
    <button
      onClick={() => updateBookingStatus(ref_, action.to)}
      className="rounded-lg bg-brand-700 px-3 py-1 text-xs font-semibold text-white hover:bg-brand-800"
    >
      {action.label}
    </button>
  );
}
