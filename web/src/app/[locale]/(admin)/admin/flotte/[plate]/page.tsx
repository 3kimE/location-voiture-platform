import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { demoFleet } from "@/lib/demo-admin";

export default async function CarFormPage({ params }: { params: Promise<{ locale: string; plate: string }> }) {
  const { locale, plate } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Admin");
  const decoded = decodeURIComponent(plate);
  const isNew = decoded === "nouveau";
  const car = demoFleet.find((c) => c.plate === decoded);

  return (
    <div className="max-w-3xl">
      <Link href="/admin/flotte" className="text-sm text-brand-300 hover:underline">← {t("nav.fleet")}</Link>
      <h1 className="mt-2 font-display text-2xl font-bold">
        {isNew ? t("carForm.addTitle") : `${t("carForm.editTitle")} — ${car?.name ?? decoded}`}
      </h1>

      <div className="mt-5 flex gap-2 text-sm">
        {[t("carForm.tabInfo"), t("carForm.tabPricing"), t("carForm.tabMaintenance"), t("carForm.tabDocs")].map((tab, i) => (
          <span key={tab} className={`rounded-full px-3 py-1 font-medium ${i === 0 ? "bg-brand-700 text-white" : "bg-white/[0.04] text-slate-400"}`}>{tab}</span>
        ))}
      </div>

      <section className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t("carForm.make")} value={car?.name.split(" ")[0]} />
          <Field label={t("carForm.model")} value={car?.name.split(" ").slice(1).join(" ")} />
          <Field label={t("carForm.year")} value="2024" />
          <Field label={t("carForm.plate")} value={isNew ? "" : decoded} />
          <Select label={t("carForm.category")} options={["Citadine", "Berline", "SUV", "Luxe"]} value={car?.category} />
          <Select label={t("carForm.status")} options={[t("fleet.statusAvailable"), t("fleet.statusRented"), t("fleet.statusMaintenance"), t("fleet.statusOff")]} />
          <Select label={t("carForm.gearbox")} options={["Manuelle", "Automatique"]} />
          <Select label={t("carForm.fuel")} options={["Diesel", "Essence", "Hybride", "Électrique"]} />
          <Field label={t("carForm.seats")} value="5" />
          <Field label={t("carForm.mileage")} value={car ? String(car.mileage) : "0"} />
        </div>

        <div className="mt-4">
          <span className="mb-2 block text-xs font-semibold uppercase text-slate-400">{t("carForm.features")}</span>
          <div className="flex flex-wrap gap-3 text-sm">
            {["Bluetooth", "GPS", "Caméra de recul", "Régulateur", "Climatisation"].map((e) => (
              <label key={e} className="flex items-center gap-2"><input type="checkbox" defaultChecked={e === "Climatisation"} className="rounded border-white/15 text-brand-300" />{e}</label>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <span className="mb-2 block text-xs font-semibold uppercase text-slate-400">{t("carForm.photos")}</span>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex h-20 items-center justify-center rounded-lg border border-dashed border-white/15 text-slate-500">📷</div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-5 flex justify-end gap-2">
        <Link href="/admin/flotte" className="btn-outline border-white/15 text-slate-300 hover:bg-white/5">{t("common.cancel")}</Link>
        <button className="btn-primary">{t("common.save")}</button>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{label}</span>
      <input defaultValue={value} className="input-light" />
    </label>
  );
}

function Select({ label, options, value }: { label: string; options: string[]; value?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{label}</span>
      <select defaultValue={value} className="input-light">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
