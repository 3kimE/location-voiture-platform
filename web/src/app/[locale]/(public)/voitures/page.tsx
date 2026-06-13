import { Suspense } from "react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { FleetClient } from "@/components/FleetClient";

export default async function FleetPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const nav = await getTranslations("Nav");
  const t = await getTranslations("Fleet");

  return (
    <div className="container-page py-12">
      <h1 className="font-display text-3xl font-bold">{nav("fleet")}</h1>
      <p className="mt-2 text-slate-400">{t("subtitle")}</p>
      <Suspense fallback={<p className="mt-8 text-slate-500">Chargement…</p>}>
        <FleetClient />
      </Suspense>
    </div>
  );
}
