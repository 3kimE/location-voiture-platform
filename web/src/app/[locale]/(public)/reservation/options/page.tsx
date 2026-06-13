"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { BookingStepper } from "@/components/BookingStepper";
import { useBookingDraft, setDraft } from "@/lib/booking-store";
import { demoExtras } from "@/lib/demo";

export default function OptionsStep() {
  const t = useTranslations("Booking");
  const router = useRouter();
  const draft = useBookingDraft();

  function toggle(slug: string) {
    const has = draft.extras.includes(slug);
    setDraft({ extras: has ? draft.extras.filter((s) => s !== slug) : [...draft.extras, slug] });
  }

  return (
    <div>
      <BookingStepper current={3} />
      <h1 className="font-display text-2xl font-bold text-white">{t("optionsTitle")}</h1>
      <p className="mt-1 text-sm text-slate-400">{t("optionsSubtitle")}</p>

      <ul className="mt-6 space-y-3">
        {demoExtras.map((e) => {
          const checked = draft.extras.includes(e.slug);
          return (
            <li key={e.slug}>
              <label
                className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${
                  checked ? "border-brand-500 bg-brand-500/10" : "border-white/15 hover:border-white/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(e.slug)}
                    className="h-5 w-5 rounded border-white/15 text-brand-300"
                  />
                  <span className="font-medium">{e.name}</span>
                </div>
                <span className="text-sm font-semibold text-brand-300">
                  +{e.price} {e.priceType === "PER_DAY" ? t("perDayShort") : t("flat")}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex justify-between">
        <button onClick={() => router.push("/reservation/protection")} className="btn-outline">{t("back")}</button>
        <button onClick={() => router.push("/reservation/conducteur")} className="btn-primary">{t("continue")}</button>
      </div>
    </div>
  );
}
