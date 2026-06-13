import { setRequestLocale, getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";

export default async function LegalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");
  return (
    <div className="container-page max-w-3xl py-12">
      <h1 className="font-display text-3xl font-bold">{t("mentionsTitle")}</h1>
      <div className="mt-6 space-y-4 text-sm text-slate-300">
        <p><strong>{t("company")} :</strong> {brand.legalName}</p>
        <p><strong>{t("address")} :</strong> {brand.address}</p>
        <p><strong>{t("phone")} :</strong> {brand.phone}</p>
        <p><strong>{t("email")} :</strong> {brand.email}</p>
        <p><strong>{t("rcIce")} :</strong> {t("toComplete")}</p>
      </div>
    </div>
  );
}
