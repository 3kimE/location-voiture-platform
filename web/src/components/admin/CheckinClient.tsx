"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter, Link } from "@/i18n/routing";
import { useBookings, checkIn } from "@/lib/mock/bookings";
import { fmtDate } from "./ui";

const FUEL_LEVELS = ["0/8", "1/8", "2/8", "3/8", "4/8", "5/8", "6/8", "7/8", "8/8"];
const FUEL_UNIT_FEE = 90;

export function CheckinClient({ refId }: { refId: string }) {
  const t = useTranslations("Admin");
  const router = useRouter();
  const bookings = useBookings();
  const b = bookings.find((x) => x.ref === refId);

  const [fuel, setFuel] = useState("8/8");
  const [km, setKm] = useState("");
  const [lateHours, setLateHours] = useState(0);
  const [damageCost, setDamageCost] = useState(0);

  if (!b) return <p className="text-slate-400">{t("bookingDetail.notFound")}</p>;

  const missingEighths = 8 - parseInt(fuel);
  const fuelFee = Math.max(0, missingEighths) * FUEL_UNIT_FEE;
  const lateFee = lateHours <= 1 ? 0 : Math.ceil(lateHours - 1) * 100;
  const totalFees = fuelFee + lateFee + (Number(damageCost) || 0);
  const refund = Math.max(0, b.caution - totalFees);
  const bRef = b.ref;

  function submit() {
    checkIn(bRef, totalFees);
    router.push(`/admin/reservations/${bRef}`);
  }

  return (
    <div className="max-w-3xl">
      <Link href={`/admin/reservations/${b.ref}`} className="text-sm text-brand-300 hover:underline">← {b.ref}</Link>
      <h1 className="mt-2 font-display text-2xl font-bold">{t("checkin.title")}</h1>
      <p className="mt-1 text-sm text-slate-400">{b.car} · {b.customer} · {fmtDate(b.returnAt)}</p>

      <section className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <h2 className="mb-3 font-semibold">{t("checkin.reading")}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("checkin.fuel")}</span>
            <select value={fuel} onChange={(e) => setFuel(e.target.value)} className="input-light">
              {FUEL_LEVELS.map((f) => <option key={f}>{f}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("checkin.mileage")}</span>
            <input value={km} onChange={(e) => setKm(e.target.value)} type="number" className="input-light" placeholder="46110" />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("checkin.lateHours")}</span>
            <input value={lateHours} onChange={(e) => setLateHours(Number(e.target.value))} type="number" min={0} className="input-light" />
          </label>
        </div>
        <label className="mt-4 block">
          <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("checkin.damageCost")}</span>
          <input value={damageCost} onChange={(e) => setDamageCost(Number(e.target.value))} type="number" min={0} className="input-light max-w-[200px]" />
        </label>
      </section>

      <section className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <h2 className="mb-3 font-semibold">{t("checkin.extraFees")}</h2>
        <ul className="space-y-1.5 text-sm">
          <Row label={`${t("checkin.fuelMissing")} (${Math.max(0, missingEighths)}/8)`} value={fuelFee} />
          <Row label={t("checkin.lateFee")} value={lateFee} />
          <Row label={t("checkin.damages")} value={Number(damageCost) || 0} />
        </ul>
        <div className="mt-3 flex justify-between border-t pt-3 font-semibold">
          <span>{t("checkin.totalHeld")}</span><span>{totalFees.toLocaleString("fr-FR")} MAD</span>
        </div>
      </section>

      <section className="mt-5 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5">
        <div className="flex justify-between text-sm"><span>{t("checkin.cautionReceived")}</span><span>{b.caution.toLocaleString("fr-FR")} MAD</span></div>
        <div className="flex justify-between text-sm"><span>{t("checkin.feesHeld")}</span><span>−{totalFees.toLocaleString("fr-FR")} MAD</span></div>
        <div className="mt-2 flex justify-between border-t border-emerald-400/30 pt-2 font-display text-lg font-bold text-emerald-300">
          <span>{t("checkin.toRefund")}</span><span>{refund.toLocaleString("fr-FR")} MAD</span>
        </div>
      </section>

      <button onClick={submit} className="btn-primary mt-6 w-full">
        {t("checkin.close")}
      </button>
    </div>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <li className="flex justify-between">
      <span className="text-slate-300">{label}</span>
      <span className="font-medium">{value.toLocaleString("fr-FR")} MAD</span>
    </li>
  );
}
