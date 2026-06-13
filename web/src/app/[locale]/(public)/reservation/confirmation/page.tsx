"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { BookingStepper } from "@/components/BookingStepper";
import { useBookingDraft, clearDraft } from "@/lib/booking-store";
import { createBookingMock } from "@/lib/mock/bookings";
import { getDemoProtection } from "@/lib/demo";

export default function ConfirmStep() {
  const t = useTranslations("Booking");
  const router = useRouter();
  const d = useBookingDraft();
  const protection = getDemoProtection(d.protection);
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    setSubmitting(true);
    setError(null);
    const res = await createBookingMock(d);
    setSubmitting(false);
    if (res.ok) {
      const ref = res.ref;
      clearDraft();
      router.push(`/merci?ref=${encodeURIComponent(ref)}`);
    } else {
      setError(res.error);
    }
  }

  if (!d.carSlug || !d.driver) {
    return (
      <div>
        <BookingStepper current={5} />
        <p className="text-slate-400">{t("expired")}</p>
        <button onClick={() => router.push("/voitures")} className="btn-primary mt-4">{t("seeCars")}</button>
      </div>
    );
  }

  return (
    <div>
      <BookingStepper current={5} />
      <h1 className="font-display text-2xl font-bold text-white">{t("confirmTitle")}</h1>

      <div className="mt-6 space-y-4">
        <Section title={t("secVehicle")}><p>{d.carName}</p></Section>
        <Section title={t("secDates")}>
          <p>{t("pickup")} : {d.pickupLocation}</p>
          <p>{fmt(d.pickupAt)} → {fmt(d.returnAt)}</p>
        </Section>
        <Section title={t("secDriver")}>
          <p>{d.driver.firstName} {d.driver.lastName} · +212 {d.driver.phone}</p>
          {d.driver.flightNumber && <p>{t("flight")} : {d.driver.flightNumber}</p>}
        </Section>
        {protection && (
          <Section title={t("secProtection")}><p>{protection.name}{protection.pricePerDay > 0 ? ` · +${protection.pricePerDay} ${t("perDayShort")}` : ` · ${t("included")}`}</p></Section>
        )}
        {d.extras.length > 0 && (
          <Section title={t("secOptions")}><p>{t("optionsCount", { count: d.extras.length })}</p></Section>
        )}
      </div>

      <div className="mt-6 rounded-xl bg-brand-500/10 p-4 text-sm text-brand-200">
        {t("confirmInfo")}
      </div>

      <label className="mt-5 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="h-4 w-4 rounded border-white/15 text-brand-300" />
        {t("acceptCgv")}
      </label>

      {error && <p className="mt-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}

      <div className="mt-6 flex justify-between">
        <button onClick={() => router.push("/reservation/conducteur")} className="btn-outline">{t("back")}</button>
        <button onClick={confirm} disabled={!accepted || submitting} className="btn-primary disabled:opacity-40">
          {submitting ? t("sending") : t("confirmBtn")}
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-4">
      <h2 className="mb-1 text-xs font-semibold uppercase text-slate-400">{title}</h2>
      <div className="text-sm">{children}</div>
    </div>
  );
}

function fmt(v?: string) {
  if (!v) return "—";
  const d = new Date(v);
  return isNaN(d.getTime()) ? v : d.toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" });
}
