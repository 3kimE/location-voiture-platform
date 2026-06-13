"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { setDraft, getDraft } from "@/lib/booking-store";
import { whatsappLink, bookingWhatsappMessage } from "@/lib/whatsapp";
import { brand } from "@/config/brand";

const LOCATIONS = brand.locations;
const nowLocal = () => new Date().toISOString().slice(0, 16);

export function CarBookingPanel({
  slug,
  name,
  pricePerDay,
  caution,
}: {
  slug: string;
  name: string;
  pricePerDay: number;
  caution: number;
}) {
  const t = useTranslations("CarDetail");
  const router = useRouter();
  const [pickupAt, setPickupAt] = useState("");
  const [returnAt, setReturnAt] = useState("");
  const [pickupLocation, setPickupLocation] = useState<string>(LOCATIONS[0]);

  useEffect(() => {
    const d = getDraft();
    if (d.pickupAt) setPickupAt(d.pickupAt);
    if (d.returnAt) setReturnAt(d.returnAt);
    if (d.pickupLocation) setPickupLocation(d.pickupLocation);
  }, []);

  function startBooking() {
    setDraft({
      carSlug: slug,
      carName: name,
      pricePerDay,
      pickupLocation,
      returnLocation: pickupLocation,
      pickupAt,
      returnAt,
      protection: "basique",
      extras: [],
    });
    router.push("/reservation/protection");
  }

  const canBook = pickupAt && returnAt && new Date(returnAt) > new Date(pickupAt);

  return (
    <aside className="card sticky top-20 h-fit p-5">
      <div className="flex items-baseline justify-between">
        <span className="font-display text-2xl font-bold text-brand-300">{pricePerDay} MAD</span>
        <span className="text-sm text-slate-500">{t("perDay")}</span>
      </div>

      <div className="mt-4 space-y-3">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("pickupLocation")}</span>
          <select className="input" value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)}>
            {LOCATIONS.map((l) => (
              <option key={l} className="bg-slate-900">{l}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("pickupDate")}</span>
          <input type="datetime-local" min={nowLocal()} className="input" value={pickupAt} onChange={(e) => setPickupAt(e.target.value)} />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("returnDate")}</span>
          <input type="datetime-local" min={pickupAt || nowLocal()} className="input" value={returnAt} onChange={(e) => setReturnAt(e.target.value)} />
        </label>
      </div>

      <button onClick={startBooking} disabled={!canBook} className="btn-primary mt-4 w-full disabled:opacity-40">
        {t("bookNow")}
      </button>
      <a
        href={whatsappLink(bookingWhatsappMessage({ car: name, pickup: pickupAt || "?", dropoff: returnAt || "?" }))}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp mt-2 w-full"
      >
        {t("bookWhatsapp")}
      </a>

      <ul className="mt-4 space-y-1.5 text-xs text-slate-400">
        <li>✓ {t("rFree")}</li>
        <li>✓ {t("rPay")}</li>
        <li>✓ {t("rKm")}</li>
        <li>✓ {t("rCaution", { amount: caution })}</li>
      </ul>
    </aside>
  );
}
