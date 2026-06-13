import { setRequestLocale, getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";

export default async function ConditionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");
  return (
    <div className="container-page max-w-3xl py-12">
      <h1 className="font-display text-3xl font-bold">{t("conditionsTitle")}</h1>
      <div className="mt-6 space-y-4 text-sm text-slate-300">
        <p>{t("condIntro", { name: brand.name })}</p>
        <h2 className="font-display text-lg font-semibold">{t("cond1Title")}</h2>
        <p>{t("cond1")}</p>
        <h2 className="font-display text-lg font-semibold">{t("cond2Title")}</h2>
        <p>{t("cond2")}</p>
        <h2 className="font-display text-lg font-semibold">{t("cond3Title")}</h2>
        <p>{t("cond3")}</p>
        <h2 className="font-display text-lg font-semibold">{t("cond4Title")}</h2>
        <p>{t("cond4")}</p>
      </div>
    </div>
  );
}
