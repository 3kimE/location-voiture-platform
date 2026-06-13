import { setRequestLocale, getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");
  return (
    <div className="container-page max-w-3xl py-12">
      <h1 className="font-display text-3xl font-bold">{t("privacyTitle")}</h1>
      <div className="mt-6 space-y-4 text-sm text-slate-300">
        <p>{t("privacyIntro", { name: brand.name })}</p>
        <h2 className="font-display text-lg font-semibold">{t("privacy1Title")}</h2>
        <p>{t("privacy1")}</p>
        <h2 className="font-display text-lg font-semibold">{t("privacy2Title")}</h2>
        <p>{t("privacy2")}</p>
        <h2 className="font-display text-lg font-semibold">{t("privacy3Title")}</h2>
        <p>{t("privacy3")}</p>
      </div>
    </div>
  );
}
