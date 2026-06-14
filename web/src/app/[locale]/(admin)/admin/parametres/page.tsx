import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageTitle } from "@/components/admin/ui";
import { brand } from "@/config/brand";

export default async function AdminSettingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Admin");

  return (
    <div className="max-w-3xl">
      <PageTitle title={t("settings.title")} />

      <section className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <h2 className="mb-4 font-semibold">{t("settings.agency")}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t("settings.agencyName")} value={brand.name} />
          <Field label={t("settings.phone")} value={brand.phone} />
          <Field label={t("settings.whatsapp")} value={brand.whatsapp} />
          <Field label={t("settings.address")} value={brand.address} />
        </div>
        <div className="mt-4 flex items-center gap-3 text-sm">
          <span className="font-medium">{t("settings.languages")} :</span>
          <span className="rounded-full bg-brand-500/20 px-3 py-1 text-xs font-semibold text-brand-300">{t("settings.frDefault")}</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs">{t("settings.arEnabled")}</span>
        </div>
      </section>

      <section className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <h2 className="mb-4 font-semibold">{t("settings.locations")}</h2>
        <ul className="space-y-2 text-sm">
          {brand.locations.map((loc, i) => (
            <li key={loc} className="flex justify-between rounded-lg bg-white/5 px-3 py-2">
              <span>{loc}</span>
              <span className={i === brand.locations.length - 1 ? "font-semibold" : "text-slate-500"}>
                {i === brand.locations.length - 1 ? "+150 MAD" : t("settings.free")}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <h2 className="mb-4 font-semibold">{t("settings.users")}</h2>
        <table className="w-full text-sm">
          <thead className="text-start text-xs uppercase text-slate-500"><tr><th className="py-2">{t("settings.name")}</th><th>{t("settings.role")}</th><th>{t("settings.rights")}</th></tr></thead>
          <tbody>
            <tr className="border-t border-white/10"><td className="py-2 font-medium">Ahmed</td><td>{t("settings.manager")}</td><td className="text-slate-400">{t("settings.allRights")}</td></tr>
            <tr className="border-t border-white/10"><td className="py-2 font-medium">Karim</td><td>{t("settings.agent")}</td><td className="text-slate-400">{t("settings.agentRights")}</td></tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{label}</span>
      <input defaultValue={value} className="input-light" />
    </label>
  );
}
