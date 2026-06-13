import { setRequestLocale, getTranslations } from "next-intl/server";

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Services");

  const services = [
    { title: t("s1t"), desc: t("s1d"), icon: "✈️" },
    { title: t("s2t"), desc: t("s2d"), icon: "🏨" },
    { title: t("s3t"), desc: t("s3d"), icon: "📅" },
    { title: t("s4t"), desc: t("s4d"), icon: "🧑‍✈️" },
    { title: t("s5t"), desc: t("s5d"), icon: "🛟" },
    { title: t("s6t"), desc: t("s6d"), icon: "♾️" },
  ];

  return (
    <div className="container-page py-12">
      <h1 className="font-display text-3xl font-bold">{t("title")}</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div key={s.title} className="card p-6">
            <div className="mb-3 text-3xl">{s.icon}</div>
            <h2 className="font-display text-lg font-semibold">{s.title}</h2>
            <p className="mt-1 text-sm text-slate-300">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
