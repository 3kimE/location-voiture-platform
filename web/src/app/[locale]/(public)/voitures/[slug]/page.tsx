import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { getDemoCar, demoCaution, demoCars } from "@/lib/demo";
import { CarBookingPanel } from "@/components/CarBookingPanel";
import { CarCard } from "@/components/CarCard";
import { TiltCard } from "@/components/TiltCard";
import { Reveal } from "@/components/Reveal";

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("CarDetail");
  const car = getDemoCar(slug);
  if (!car) notFound();

  const caution = demoCaution[car.category] ?? 5000;
  const similar = demoCars.filter((c) => c.category === car.category && c.slug !== slug).slice(0, 3);

  const specs = [
    { label: t("category"), value: car.category },
    { label: t("seats"), value: `${car.seats}` },
    { label: t("gearbox"), value: car.gearbox === "AUTOMATIC" ? t("automatic") : t("manual") },
    { label: t("fuel"), value: car.fuel },
    { label: t("ac"), value: car.airCon ? t("yes") : t("no") },
    { label: t("mileage"), value: t("unlimited") },
  ];

  return (
    <div className="container-page py-10">
      <nav className="mb-6 text-sm text-slate-500">
        {t("home")} / {t("fleet")} / <span className="text-slate-300">{car.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="overflow-hidden rounded-2xl bg-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={car.photo} alt={car.name} className="aspect-[16/10] w-full object-cover" />
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold">{car.name}</h1>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {specs.map((s) => (
              <div key={s.label} className="card p-3">
                <div className="text-xs text-slate-500">{s.label}</div>
                <div className="font-semibold">{s.value}</div>
              </div>
            ))}
          </div>

          <section className="mt-8">
            <h2 className="font-display text-xl font-semibold">{t("conditionsTitle")}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>• {t("cond1")}</li>
              <li>• {t("cond2", { amount: caution })}</li>
              <li>• {t("cond3")}</li>
              <li>• {t("cond4")}</li>
            </ul>
          </section>
        </div>

        <CarBookingPanel slug={car.slug} name={car.name} pricePerDay={car.pricePerDay} caution={caution} />
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">{t("similar")}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((c, i) => (
              <Reveal key={c.slug} delay={i * 80}>
                <TiltCard>
                  <CarCard car={c} />
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
