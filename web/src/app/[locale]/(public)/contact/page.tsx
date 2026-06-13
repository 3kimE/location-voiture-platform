import { setRequestLocale, getTranslations } from "next-intl/server";
import { whatsappLink } from "@/lib/whatsapp";
import { brand } from "@/config/brand";
import { LocationMap } from "@/components/LocationMap";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Contact");
  const hours = locale === "ar" ? brand.hoursAr : brand.hoursFr;

  return (
    <div className="container-page py-12">
      <h1 className="font-display text-3xl font-bold">{t("title")}</h1>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <form className="card space-y-4 p-6">
          <input className="input" placeholder={t("name")} />
          <input className="input" type="email" placeholder={t("email")} />
          <input className="input" placeholder={t("phone")} />
          <textarea className="input h-32 py-2" placeholder={t("message")} />
          <button type="submit" className="btn-primary w-full">{t("send")}</button>
        </form>

        <div className="card space-y-4 p-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t("address")}</h2>
            <p className="mt-1">{brand.address}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t("phone")}</h2>
            <p className="mt-1">{brand.phone}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t("hours")}</h2>
            <p className="mt-1">{hours}</p>
          </div>
          <a href={whatsappLink("Bonjour,")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
            WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-3 font-display text-xl font-semibold">{t("findUs")}</h2>
        <LocationMap height={380} />
      </div>
    </div>
  );
}
