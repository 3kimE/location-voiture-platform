import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageTitle } from "@/components/admin/ui";

const seasons = [
  { name: "Basse saison", period: "6 jan – 14 juin", mult: "×1.0" },
  { name: "Haute saison", period: "15 juin – 15 sept", mult: "×1.4" },
  { name: "Fêtes & fin d'année", period: "15 déc – 5 jan", mult: "×1.6" },
];

const categories = ["Citadine", "Berline", "SUV", "Luxe"];
const tiers = ["1-3j", "4-7j", "8-15j", "16-29j", "30j+"];
const rates: Record<string, number[]> = {
  Citadine: [250, 220, 200, 180, 160],
  Berline: [320, 290, 260, 230, 210],
  SUV: [450, 400, 360, 320, 290],
  Luxe: [900, 820, 750, 680, 600],
};

const extras = [
  { name: "Siège bébé", price: "30 MAD/jour" },
  { name: "GPS", price: "25 MAD/jour" },
  { name: "Conducteur additionnel", price: "40 MAD/jour" },
  { name: "Livraison à l'hôtel", price: "150 MAD" },
];

export default async function AdminTarifsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Admin");

  return (
    <div>
      <PageTitle title={t("pricing.title")} />

      <section className="mb-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <h2 className="mb-3 font-semibold">{t("pricing.seasons")}</h2>
        <table className="w-full text-sm">
          <thead className="text-start text-xs uppercase text-slate-500"><tr><th className="py-2">{t("pricing.season")}</th><th>{t("pricing.period")}</th><th>{t("pricing.multiplier")}</th></tr></thead>
          <tbody>
            {seasons.map((s) => (
              <tr key={s.name} className="border-t border-white/10"><td className="py-2 font-medium">{s.name}</td><td>{s.period}</td><td className="font-semibold text-brand-300">{s.mult}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mb-8 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <h2 className="mb-3 font-semibold">{t("pricing.ratesByCategory")}</h2>
        <table className="w-full min-w-[560px] text-sm">
          <thead className="text-start text-xs uppercase text-slate-500">
            <tr><th className="py-2">{t("pricing.category")}</th>{tiers.map((tier) => <th key={tier} className="px-3">{tier}</th>)}</tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c} className="border-t border-white/10">
                <td className="py-2 font-medium">{c}</td>
                {rates[c].map((r, i) => <td key={i} className="px-3">{r}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-sm">
        <h2 className="mb-3 font-semibold">{t("pricing.extras")}</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {extras.map((e) => (
            <li key={e.name} className="flex justify-between rounded-lg bg-white/5 px-3 py-2 text-sm">
              <span>{e.name}</span><span className="font-semibold">{e.price}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
