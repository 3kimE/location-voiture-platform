"use client";

import { useTranslations } from "next-intl";
import { useBookings, updateBookingStatus } from "@/lib/mock/bookings";
import { Link } from "@/i18n/routing";
import { statusColor, type AdminBookingStatus } from "@/lib/demo-admin";
import { whatsappLink } from "@/lib/whatsapp";

const FLOW: AdminBookingStatus[] = ["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED"];

function fmt(v: string) {
  const d = new Date(v);
  return isNaN(d.getTime()) ? v : d.toLocaleString("fr-FR", { dateStyle: "full", timeStyle: "short" });
}

export function AccountBookingDetailClient({ refId }: { refId: string }) {
  const t = useTranslations("Account");
  const s = useTranslations("Status");
  const bookings = useBookings();
  const b = bookings.find((x) => x.ref === refId);

  if (!b) {
    return (
      <div>
        <Link href="/compte" className="text-sm text-brand-300 hover:underline">← {t("back")}</Link>
        <p className="mt-6 text-slate-400">{t("notFound")}</p>
      </div>
    );
  }

  const idx = FLOW.indexOf(b.status);
  const canCancel = ["PENDING", "CONFIRMED"].includes(b.status);

  return (
    <div className="max-w-2xl">
      <Link href="/compte" className="text-sm text-brand-300 hover:underline">← {t("back")}</Link>
      <div className="mt-2 flex items-center gap-3">
        <h1 className="font-display text-2xl font-bold text-white">{b.car}</h1>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColor[b.status]}`}>{s(b.status)}</span>
      </div>
      <p className="mt-1 text-sm text-slate-400">{t("ref")} {b.ref}</p>

      <ol className="mt-6 flex items-center gap-2">
        {FLOW.map((st, i) => (
          <li key={st} className="flex flex-1 items-center gap-2">
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
              i <= idx ? "bg-brand-600 text-white" : "bg-white/10 text-slate-500"
            }`}>{i < idx ? "✓" : i + 1}</span>
            {i < FLOW.length - 1 && <span className="mx-1 hidden h-px flex-1 bg-white/10 sm:block" />}
          </li>
        ))}
      </ol>

      <div className="mt-6 space-y-4">
        <Card title={t("datesPlace")}>
          <p>{fmt(b.pickupAt)}</p>
          <p>→ {fmt(b.returnAt)}</p>
          <p className="text-slate-400">{b.pickupLocation}</p>
        </Card>
        <Card title={t("payment")}>
          <p>{t("payOnSite")} <strong className="text-white">{b.total.toLocaleString("fr-FR")} MAD</strong></p>
          <p>{t("caution")} {b.caution.toLocaleString("fr-FR")} MAD</p>
        </Card>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href={whatsappLink(`${b.ref}`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
          {t("extend")}
        </a>
        {canCancel && (
          <button onClick={() => updateBookingStatus(b.ref, "CANCELLED")} className="btn-outline border-red-400/40 text-red-300 hover:bg-red-500/10">
            {t("cancel")}
          </button>
        )}
      </div>

      <p className="mt-4 text-xs text-slate-500">{t("cancelNote")}</p>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-5 text-sm text-slate-300">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</h2>
      {children}
    </div>
  );
}
