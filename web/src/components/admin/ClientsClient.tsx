"use client";

import { useTranslations } from "next-intl";
import { useBookings } from "@/lib/mock/bookings";
import { PageTitle } from "./ui";
import { whatsappLink } from "@/lib/whatsapp";

type Row = { name: string; phone: string; count: number; spent: number };

export function ClientsClient() {
  const t = useTranslations("Admin");
  const bookings = useBookings();

  const map = new Map<string, Row>();
  for (const b of bookings) {
    const row = map.get(b.phone) ?? { name: b.customer, phone: b.phone, count: 0, spent: 0 };
    row.count += 1;
    if (b.paid) row.spent += b.total;
    map.set(b.phone, row);
  }
  const clients = [...map.values()].sort((a, b) => b.count - a.count);

  return (
    <div>
      <PageTitle title={t("clients.title")} />
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04] shadow-sm">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-white/5 text-start text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">{t("common.client")}</th>
              <th className="px-4">{t("clients.phone")}</th>
              <th className="px-4">{t("clients.rentals")}</th>
              <th className="px-4">{t("clients.totalSpent")}</th>
              <th className="px-4">{t("clients.badge")}</th>
              <th className="px-4"></th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.phone} className="border-t border-white/10 hover:bg-white/5">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 text-slate-400">{c.phone}</td>
                <td className="px-4">{c.count}</td>
                <td className="px-4 font-medium">{c.spent.toLocaleString("fr-FR")} MAD</td>
                <td className="px-4">
                  {c.count >= 2 ? (
                    <span className="rounded-full bg-sand-100 px-2.5 py-0.5 text-xs font-semibold text-sand-600">{t("clients.loyal")}</span>
                  ) : (
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-slate-400">{t("clients.new")}</span>
                  )}
                </td>
                <td className="px-4">
                  <a href={whatsappLink(`Bonjour ${c.name.split(" ")[0]},`)} target="_blank" rel="noopener noreferrer"
                     className="rounded-lg bg-[#25D366] px-3 py-1 text-xs font-semibold text-white">WhatsApp</a>
                </td>
              </tr>
            ))}
            {clients.length === 0 && <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-500">{t("clients.none")}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
