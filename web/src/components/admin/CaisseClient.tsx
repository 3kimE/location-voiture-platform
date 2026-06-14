"use client";

import { useTranslations } from "next-intl";
import { useBookings } from "@/lib/mock/bookings";
import { Kpi, PageTitle } from "./ui";

export function CaisseClient() {
  const t = useTranslations("Admin");
  const bookings = useBookings();

  const cashedIn = bookings.filter((b) => b.paid).reduce((s, b) => s + b.total, 0);
  const cautionsHeld = bookings.filter((b) => b.status === "IN_PROGRESS").reduce((s, b) => s + b.caution, 0);
  const toCollect = bookings.filter((b) => !b.paid && ["CONFIRMED", "IN_PROGRESS"].includes(b.status)).reduce((s, b) => s + b.total, 0);

  const txns = bookings.flatMap((b) => {
    const rows: Array<{ ref: string; client: string; type: string; tone: string; amount: number }> = [];
    if (b.paid) rows.push({ ref: b.ref, client: b.customer, type: t("cash.paymentRental"), tone: "text-emerald-600", amount: b.total });
    if (b.status === "IN_PROGRESS") rows.push({ ref: b.ref, client: b.customer, type: t("cash.cautionIn"), tone: "text-blue-600", amount: b.caution });
    if (b.status === "COMPLETED") rows.push({ ref: b.ref, client: b.customer, type: t("cash.cautionOut"), tone: "text-amber-600", amount: -b.caution });
    return rows;
  });

  return (
    <div>
      <PageTitle title={t("cash.title")} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Kpi label={t("cash.cashedRentals")} value={`${cashedIn.toLocaleString("fr-FR")} MAD`} tone="emerald" />
        <Kpi label={t("cash.cautionsHeld")} value={`${cautionsHeld.toLocaleString("fr-FR")} MAD`} />
        <Kpi label={t("cash.toCash")} value={`${toCollect.toLocaleString("fr-FR")} MAD`} tone="amber" />
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04] shadow-sm">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-white/5 text-start text-xs uppercase text-slate-500">
            <tr><th className="px-4 py-3">{t("cash.booking")}</th><th className="px-4">{t("common.client")}</th><th className="px-4">{t("cash.type")}</th><th className="px-4 text-end">{t("cash.amount")}</th></tr>
          </thead>
          <tbody>
            {txns.map((tx, i) => (
              <tr key={i} className="border-t border-white/10">
                <td className="px-4 py-3 font-medium">{tx.ref}</td>
                <td className="px-4">{tx.client}</td>
                <td className="px-4">{tx.type}</td>
                <td className={`px-4 text-end font-semibold ${tx.tone}`}>
                  {tx.amount < 0 ? "-" : "+"}{Math.abs(tx.amount).toLocaleString("fr-FR")} MAD
                </td>
              </tr>
            ))}
            {txns.length === 0 && <tr><td colSpan={4} className="px-4 py-10 text-center text-slate-500">{t("cash.none")}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
