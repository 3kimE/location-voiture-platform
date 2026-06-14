"use client";

import { useTranslations } from "next-intl";
import { useBookings, updateBookingStatus, markPaid } from "@/lib/mock/bookings";
import { Link, useRouter } from "@/i18n/routing";
import { type AdminBookingStatus } from "@/lib/demo-admin";
import { StatusBadge, fmtDate } from "./ui";
import { whatsappLink } from "@/lib/whatsapp";

const FLOW: AdminBookingStatus[] = ["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED"];

export function BookingDetailClient({ refId }: { refId: string }) {
  const t = useTranslations("Admin");
  const bookings = useBookings();
  const router = useRouter();
  const b = bookings.find((x) => x.ref === refId);

  if (!b) {
    return (
      <div>
        <Link href="/admin/reservations" className="text-sm text-brand-300 hover:underline">← {t("nav.bookings")}</Link>
        <p className="mt-6 text-slate-400">{t("bookingDetail.notFound")}</p>
      </div>
    );
  }

  const idx = FLOW.indexOf(b.status);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <Link href="/admin/reservations" className="text-sm text-brand-300 hover:underline">← {t("nav.bookings")}</Link>
        <StatusBadge status={b.status} />
      </div>

      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="font-display text-2xl font-bold">{b.ref}</h1>
        <div className="flex flex-wrap gap-2">
          {b.status === "PENDING" && (
            <Action onClick={() => updateBookingStatus(b.ref, "CONFIRMED")} primary>{t("common.confirm")}</Action>
          )}
          {b.status === "CONFIRMED" && (
            <>
              <Action onClick={() => router.push(`/admin/reservations/${b.ref}/checkout`)} primary>{t("bookingDetail.checkoutVehicle")}</Action>
              <Action onClick={() => updateBookingStatus(b.ref, "NO_SHOW")}>{t("bookingDetail.noShow")}</Action>
            </>
          )}
          {b.status === "IN_PROGRESS" && (
            <Action onClick={() => router.push(`/admin/reservations/${b.ref}/checkin`)} primary>{t("bookingDetail.checkinVehicle")}</Action>
          )}
          {["PENDING", "CONFIRMED"].includes(b.status) && (
            <Action onClick={() => updateBookingStatus(b.ref, "CANCELLED")} danger>{t("common.cancel")}</Action>
          )}
        </div>
      </div>

      {/* Stepper */}
      <ol className="mb-6 flex items-center gap-2">
        {FLOW.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
              i < idx ? "bg-brand-500/20 text-brand-300" : i === idx ? "bg-brand-700 text-white" : "bg-white/10 text-slate-500"
            }`}>{i < idx ? "✓" : i + 1}</span>
            <span className={`hidden text-xs sm:inline ${i === idx ? "font-semibold" : "text-slate-500"}`}>{t(`status.${s}`)}</span>
            {i < FLOW.length - 1 && <span className="mx-1 hidden h-px flex-1 bg-white/10 sm:block" />}
          </li>
        ))}
      </ol>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title={t("bookingDetail.client")}>
          <p className="font-medium">{b.customer}</p>
          <p className="text-sm text-slate-400">{b.phone}</p>
          <a href={whatsappLink(`Bonjour, ${b.ref}`)} target="_blank" rel="noopener noreferrer"
             className="mt-2 inline-block rounded-lg bg-[#25D366] px-3 py-1 text-xs font-semibold text-white">WhatsApp</a>
        </Card>
        <Card title={t("bookingDetail.vehicle")}>
          <p className="font-medium">{b.car}</p>
          <p className="text-sm text-slate-400">{b.plate}</p>
        </Card>
        <Card title={t("bookingDetail.datesPlace")}>
          <p className="text-sm">{fmtDate(b.pickupAt)} → {fmtDate(b.returnAt)}</p>
          <p className="text-sm text-slate-400">{b.pickupLocation}</p>
        </Card>

        <Card title={t("bookingDetail.pricing")}>
          <div className="flex justify-between text-sm"><span>{t("bookingDetail.rentalTotal")}</span><span className="font-semibold">{b.total.toLocaleString("fr-FR")} MAD</span></div>
          <div className="flex justify-between text-sm"><span>{t("bookingDetail.caution")}</span><span>{b.caution.toLocaleString("fr-FR")} MAD</span></div>
        </Card>
        <Card title={t("bookingDetail.payment")}>
          <p className={`text-sm font-semibold ${b.paid ? "text-emerald-600" : "text-slate-500"}`}>
            {b.paid ? t("bookingDetail.cashed") : t("bookingDetail.toCashOnSite")}
          </p>
          {!b.paid && (
            <button onClick={() => markPaid(b.ref)} className="mt-2 rounded-lg bg-brand-700 px-3 py-1 text-xs font-semibold text-white hover:bg-brand-800">
              {t("bookingDetail.cashIn")} {b.total.toLocaleString("fr-FR")} MAD
            </button>
          )}
        </Card>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</h2>
      {children}
    </div>
  );
}

function Action({ children, onClick, primary, danger }: { children: React.ReactNode; onClick: () => void; primary?: boolean; danger?: boolean }) {
  const cls = primary
    ? "bg-brand-700 text-white hover:bg-brand-800"
    : danger
      ? "border border-red-200 text-red-600 hover:bg-red-50"
      : "border border-white/15 text-slate-300 hover:bg-white/5";
  return <button onClick={onClick} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${cls}`}>{children}</button>;
}
