import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { whatsappLink } from "@/lib/whatsapp";

export default async function ThankYouPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ ref?: string }>;
}) {
  const { locale } = await params;
  const { ref } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("Booking");

  return (
    <div className="container-page flex flex-col items-center py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-500/20 text-4xl text-brand-300">
        ✓
      </div>
      <h1 className="mt-6 font-display text-3xl font-bold">{t("merciTitle")}</h1>
      {ref && (
        <p className="mt-2 text-lg">
          {t("merciRef")} : <span className="font-bold text-brand-300">{ref}</span>
        </p>
      )}
      <p className="mt-3 max-w-md text-slate-300">{t("merciText")}</p>

      <div className="mt-8 w-full max-w-md card p-5 text-start">
        <h2 className="mb-2 font-semibold">{t("merciBring")}</h2>
        <ul className="space-y-1 text-sm text-slate-300">
          <li>• {t("bring1")}</li>
          <li>• {t("bring2")}</li>
          <li>• {t("bring3")}</li>
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={whatsappLink(`${ref ?? ""}`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
          {t("merciChat")}
        </a>
        <Link href="/" className="btn-outline">{t("merciHome")}</Link>
      </div>
    </div>
  );
}
