import { setRequestLocale, getTranslations } from "next-intl/server";
import { AccountBookingsClient } from "@/components/AccountBookingsClient";

export default async function AccountPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Account");
  return (
    <div className="container-page py-12">
      <h1 className="font-display text-3xl font-bold">{t("title")}</h1>
      <p className="mt-1 text-sm text-slate-400">{t("subtitle")}</p>
      <AccountBookingsClient />
    </div>
  );
}
