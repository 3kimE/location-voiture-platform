"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { BookingStepper } from "@/components/BookingStepper";
import { useBookingDraft, setDraft } from "@/lib/booking-store";

export default function DriverStep() {
  const t = useTranslations("Booking");
  const router = useRouter();
  const draft = useBookingDraft();
  const [d, setD] = useState({
    firstName: draft.driver?.firstName ?? "",
    lastName: draft.driver?.lastName ?? "",
    phone: draft.driver?.phone ?? "",
    hasWhatsapp: draft.driver?.hasWhatsapp ?? true,
    email: draft.driver?.email ?? "",
    idNumber: draft.driver?.idNumber ?? "",
    licenseNumber: draft.driver?.licenseNumber ?? "",
    flightNumber: draft.driver?.flightNumber ?? "",
    comment: draft.driver?.comment ?? "",
  });

  const isAirport = draft.pickupLocation?.toLowerCase().includes("aéroport") || draft.pickupLocation?.includes("مطار");
  const valid = d.firstName && d.lastName && d.phone.length >= 6;

  function next() {
    setDraft({ driver: d });
    router.push("/reservation/confirmation");
  }

  return (
    <div>
      <BookingStepper current={4} />
      <h1 className="font-display text-2xl font-bold text-white">{t("driverTitle")}</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label={`${t("firstName")} ${t("required")}`}><input className="input" value={d.firstName} onChange={(e) => setD({ ...d, firstName: e.target.value })} /></Field>
        <Field label={`${t("lastName")} ${t("required")}`}><input className="input" value={d.lastName} onChange={(e) => setD({ ...d, lastName: e.target.value })} /></Field>
        <Field label={`${t("phone")} ${t("required")}`}>
          <div className="flex gap-2">
            <span className="flex h-[46px] items-center rounded-xl border border-white/15 px-3 text-sm text-slate-400">+212</span>
            <input className="input" value={d.phone} onChange={(e) => setD({ ...d, phone: e.target.value })} placeholder="6 00 00 00 00" />
          </div>
        </Field>
        <Field label={t("email")}><input type="email" className="input" value={d.email} onChange={(e) => setD({ ...d, email: e.target.value })} /></Field>
        <Field label={t("idNumber")}><input className="input" value={d.idNumber} onChange={(e) => setD({ ...d, idNumber: e.target.value })} /></Field>
        <Field label={t("license")}><input className="input" value={d.licenseNumber} onChange={(e) => setD({ ...d, licenseNumber: e.target.value })} /></Field>
        {isAirport && (
          <Field label={t("flight")}><input className="input" value={d.flightNumber} onChange={(e) => setD({ ...d, flightNumber: e.target.value })} placeholder="AT 123" /></Field>
        )}
        <Field label={t("comment")} full><textarea className="input h-24 py-2" value={d.comment} onChange={(e) => setD({ ...d, comment: e.target.value })} /></Field>
      </div>

      <label className="mt-4 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={d.hasWhatsapp} onChange={(e) => setD({ ...d, hasWhatsapp: e.target.checked })} className="h-4 w-4 rounded border-white/15 text-brand-300" />
        {t("whatsappCheck")}
      </label>

      <div className="mt-5 rounded-xl bg-brand-500/10 p-4 text-sm text-brand-200">
        {t("driverInfo")}
      </div>

      <div className="mt-8 flex justify-between">
        <button onClick={() => router.push("/reservation/options")} className="btn-outline">{t("back")}</button>
        <button onClick={next} disabled={!valid} className="btn-primary disabled:opacity-40">
          {t("toConfirmation")}
        </button>
      </div>
    </div>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{label}</span>
      {children}
    </label>
  );
}
