"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { setDraft } from "@/lib/booking-store";
import { brand } from "@/config/brand";

const LOCATIONS = brand.locations;
const nowLocal = () => new Date().toISOString().slice(0, 16);

/** Booking search bar used on the home page and SEO landings. */
export function SearchWidget() {
  const t = useTranslations("Home");
  const router = useRouter();
  const [location, setLocation] = useState<string>(LOCATIONS[0]);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // Carry the selection through the whole flow (fleet bar + car booking panel).
    setDraft({ pickupLocation: location, pickupAt: pickup, returnAt: dropoff });
    const params = new URLSearchParams();
    if (location) params.set("lieu", location);
    if (pickup) params.set("debut", pickup);
    if (dropoff) params.set("fin", dropoff);
    router.push(`/voitures?${params.toString()}`);
  }

  return (
    <form
      onSubmit={submit}
      className="card grid gap-3 bg-slate-900/85 p-4 shadow-2xl backdrop-blur md:grid-cols-[1.3fr_1fr_1fr_auto] md:items-end md:gap-3"
    >
      <Field label={t("pickupLocation")}>
        <select value={location} onChange={(e) => setLocation(e.target.value)} className="input">
          {LOCATIONS.map((l) => (
            <option key={l} className="bg-slate-900">{l}</option>
          ))}
        </select>
      </Field>
      <Field label={t("pickupDate")}>
        <input type="datetime-local" min={nowLocal()} value={pickup} onChange={(e) => setPickup(e.target.value)} className="input" />
      </Field>
      <Field label={t("returnDate")}>
        <input type="datetime-local" min={pickup || nowLocal()} value={dropoff} onChange={(e) => setDropoff(e.target.value)} className="input" />
      </Field>
      <button type="submit" className="btn-primary h-[46px] whitespace-nowrap px-7">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={2} aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        {t("searchButton")}
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </span>
      {children}
    </label>
  );
}
