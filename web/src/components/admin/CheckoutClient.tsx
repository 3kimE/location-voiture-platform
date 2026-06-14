"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter, Link } from "@/i18n/routing";
import { useBookings, checkOut } from "@/lib/mock/bookings";
import { fmtDate } from "./ui";

const FUEL_LEVELS = ["0/8", "1/8", "2/8", "3/8", "4/8", "5/8", "6/8", "7/8", "8/8"];

export function CheckoutClient({ refId }: { refId: string }) {
  const t = useTranslations("Admin");
  const router = useRouter();
  const bookings = useBookings();
  const b = bookings.find((x) => x.ref === refId);

  const [docsOk, setDocsOk] = useState(false);
  const [fuel, setFuel] = useState("8/8");
  const [km, setKm] = useState("");
  const [cautionMethod, setCautionMethod] = useState("Espèces");
  const [cautionTaken, setCautionTaken] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Espèces");
  const [paid, setPaid] = useState(false);

  if (!b) return <p className="text-slate-400">{t("bookingDetail.notFound")}</p>;

  const ready = docsOk && km && cautionTaken && paid;
  const bRef = b.ref;

  function submit() {
    checkOut(bRef);
    router.push(`/admin/reservations/${bRef}`);
  }

  return (
    <div className="max-w-3xl">
      <Link href={`/admin/reservations/${b.ref}`} className="text-sm text-brand-300 hover:underline">← {b.ref}</Link>
      <h1 className="mt-2 font-display text-2xl font-bold">{t("checkout.title")}</h1>
      <p className="mt-1 text-sm text-slate-400">{b.car} · {b.customer} · {fmtDate(b.pickupAt)}</p>

      <Step n={1} title={t("checkout.docs")}>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={docsOk} onChange={(e) => setDocsOk(e.target.checked)} className="h-5 w-5 rounded border-white/15 text-brand-300" />
          {t("checkout.docsVerified")}
        </label>
      </Step>

      <Step n={2} title={t("checkout.vehicleState")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("checkout.fuel")}</span>
            <select value={fuel} onChange={(e) => setFuel(e.target.value)} className="input-light">
              {FUEL_LEVELS.map((f) => <option key={f}>{f}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("checkout.mileage")}</span>
            <input value={km} onChange={(e) => setKm(e.target.value)} type="number" className="input-light" placeholder="45230" />
          </label>
        </div>
      </Step>

      <Step n={3} title={t("bookingDetail.caution")}>
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-display text-xl font-bold">{b.caution.toLocaleString("fr-FR")} MAD</span>
          <select value={cautionMethod} onChange={(e) => setCautionMethod(e.target.value)} className="input-light w-auto">
            <option>Espèces</option><option>Chèque</option><option>Empreinte CB</option>
          </select>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={cautionTaken} onChange={(e) => setCautionTaken(e.target.checked)} className="h-5 w-5 rounded border-white/15 text-brand-300" />
            {t("checkout.cautionReceived")}
          </label>
        </div>
      </Step>

      <Step n={4} title={t("checkout.rentalPayment")}>
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-display text-xl font-bold">{b.total.toLocaleString("fr-FR")} MAD</span>
          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="input-light w-auto">
            <option>Espèces</option><option>Carte</option>
          </select>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={paid} onChange={(e) => setPaid(e.target.checked)} className="h-5 w-5 rounded border-white/15 text-brand-300" />
            {t("checkout.cashed")}
          </label>
        </div>
      </Step>

      <div className="mt-6 rounded-xl border border-dashed border-white/15 p-4 text-center text-sm text-slate-500">
        ✍️ {t("checkout.signature")}
      </div>

      <button onClick={submit} disabled={!ready} className="btn-primary mt-6 w-full disabled:opacity-40">
        {t("checkout.generate")}
      </button>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
      <h2 className="mb-3 flex items-center gap-2 font-semibold">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/20 text-xs font-bold text-brand-300">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
