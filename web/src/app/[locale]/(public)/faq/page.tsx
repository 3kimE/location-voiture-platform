import { setRequestLocale, getTranslations } from "next-intl/server";

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Faq");

  const faqs = [1, 2, 3, 4, 5, 6, 7].map((i) => ({ q: t(`q${i}`), a: t(`a${i}`) }));

  return (
    <div className="container-page py-12">
      <h1 className="font-display text-3xl font-bold">{t("title")}</h1>
      <div className="mt-8 space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="card group p-5">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <span className="flex items-center justify-between">
                {f.q}
                <span className="text-brand-300 transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 text-sm text-slate-300">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
