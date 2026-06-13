"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { BookingStepper } from "@/components/BookingStepper";
import { useBookingDraft, setDraft } from "@/lib/booking-store";
import { demoProtections } from "@/lib/demo";

export default function ProtectionStep() {
  const t = useTranslations("Booking");
  const router = useRouter();
  const draft = useBookingDraft();
  const selected = draft.protection ?? "basique";

  return (
    <div>
      <BookingStepper current={2} />
      <h1 className="font-display text-2xl font-bold text-white">{t("protectionTitle")}</h1>
      <p className="mt-1 text-sm text-slate-400">{t("protectionSubtitle")}</p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {demoProtections.map((p) => {
          const active = selected === p.slug;
          return (
            <button
              key={p.slug}
              type="button"
              onClick={() => setDraft({ protection: p.slug })}
              className={`relative rounded-2xl border p-5 text-left transition ${
                active ? "border-brand-500 bg-brand-500/10 ring-1 ring-brand-500" : "border-white/15 bg-white/[0.03] hover:border-white/30"
              }`}
            >
              {p.recommended && (
                <span className="absolute -top-2.5 right-4 rounded-full bg-sand-400 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-900">
                  {t("recommended")}
                </span>
              )}
              <div className="text-xs font-semibold uppercase tracking-wide text-brand-300">{p.tagline}</div>
              <div className="mt-1 font-display text-lg font-bold text-white">{p.name}</div>
              <div className="mt-2 font-display text-2xl font-bold text-white">
                {p.pricePerDay === 0 ? t("included") : `+${p.pricePerDay} MAD`}
                {p.pricePerDay > 0 && <span className="text-sm font-normal text-slate-400">{t("perDay")}</span>}
              </div>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-0.5 text-brand-400">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className={`mt-4 flex h-6 w-6 items-center justify-center rounded-full border ${active ? "border-brand-500 bg-brand-500 text-white" : "border-white/30"}`}>
                {active && "✓"}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex justify-between">
        <button onClick={() => router.push("/voitures")} className="btn-outline">{t("back")}</button>
        <button onClick={() => router.push("/reservation/options")} className="btn-primary">{t("continue")}</button>
      </div>
    </div>
  );
}
