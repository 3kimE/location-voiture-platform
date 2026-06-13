import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { SearchWidget } from "@/components/SearchWidget";
import { CarCarousel } from "@/components/CarCarousel";
import { Reveal } from "@/components/Reveal";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Marquee } from "@/components/Marquee";
import { CountUp } from "@/components/CountUp";
import { Magnetic } from "@/components/Magnetic";
import { Spotlight } from "@/components/Spotlight";
import { HowItWorksScroll } from "@/components/HowItWorksScroll";
import { Link } from "@/i18n/routing";
import { demoCars } from "@/lib/demo";
import { brand } from "@/config/brand";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeContent />;
}

function HomeContent() {
  const t = useTranslations("Home");
  const common = useTranslations("Common");

  return (
    <>
      {/* ── Hero: parallax backdrop, staggered fade-up, search inside ── */}
      <section className="relative overflow-hidden border-b border-white/10 bg-slate-950">
        <HeroBackdrop />

        <div className="container-page relative py-20 sm:py-28">
          <span className="animate-fade-up inline-block rounded-full border border-brand-400/40 bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-300">
            {t("heroSubtitle")}
          </span>
          <h1 className="animate-fade-up mt-5 max-w-2xl font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl" style={{ animationDelay: "0.08s" }}>
            {t("heroTitle", { city: brand.city })}
          </h1>
          <p className="animate-fade-up mt-4 max-w-lg text-lg text-slate-300" style={{ animationDelay: "0.16s" }}>
            {brand.name} — réservez en quelques clics, payez à la prise du véhicule.
          </p>

          <div className="animate-fade-up mt-10 max-w-4xl" style={{ animationDelay: "0.24s" }}>
            <SearchWidget />
          </div>

          <div className="animate-fade-up mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400" style={{ animationDelay: "0.32s" }}>
            <span>✓ {t("whyUnlimitedKm")}</span>
            <span>✓ {t("whyDelivery")}</span>
            <span>✓ {t("whySupport")}</span>
          </div>
        </div>
      </section>

      {/* Moving marquee */}
      <Marquee
        items={[
          t("whyUnlimitedKm"),
          common("freeCancellation"),
          t("whyDelivery"),
          common("payOnPickup"),
          t("whySupport"),
          t("whyNoFees"),
        ]}
      />

      {/* Popular vehicles — scrollable carousel with 3D tilt cards */}
      <section className="container-page pt-20">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-white">{t("popularTitle")}</h2>
        </Reveal>
        <Reveal delay={120} className="mt-8">
          <CarCarousel cars={demoCars} />
        </Reveal>
      </section>

      {/* Animated stats */}
      <section className="container-page mt-24">
        <Reveal>
          <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            <Stat value={<CountUp to={10000} suffix="+" />} label="Clients satisfaits" />
            <Stat value={<CountUp to={4.8} decimals={1} suffix="★" />} label="Note Google" />
            <Stat value={<CountUp to={40} suffix="+" />} label="Véhicules" />
            <Stat value={<><span>24</span>/<span>7</span></>} label="Assistance" />
          </div>
        </Reveal>
      </section>

      {/* Why us — cursor spotlight */}
      <section className="container-page mt-24">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold text-white">{t("whyTitle")}</h2>
        </Reveal>
        <Spotlight className="mt-10 rounded-2xl">
          <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[t("whyUnlimitedKm"), t("whySupport"), t("whyDelivery"), t("whyNoFees")].map((item, i) => (
              <Reveal key={item} delay={i * 90}>
                <div className="card h-full p-6 text-center transition hover:-translate-y-1 hover:border-white/20">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
                    ✓
                  </div>
                  <p className="font-semibold text-white">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Spotlight>
      </section>

      {/* How it works — pinned scroll storytelling */}
      <section className="container-page mt-24">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold text-white">{t("howTitle")}</h2>
        </Reveal>
        <div className="mt-10">
          <HowItWorksScroll
            steps={[
              { title: t("step1"), desc: t("step1Desc") },
              { title: t("step2"), desc: t("step2Desc") },
              { title: t("step3"), desc: t("step3Desc") },
            ]}
          />
        </div>
      </section>

      {/* CTA with magnetic button */}
      <section className="container-page mt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-brand-800 to-brand-950 px-8 py-16 text-center">
            <div className="aurora absolute -right-10 -top-10 h-56 w-56 rounded-full bg-brand-500/30 blur-3xl" />
            <h2 className="relative font-display text-3xl font-bold text-white">{t("ctaTitle")}</h2>
            <div className="relative mt-6">
              <Magnetic>
                <Link href="/voitures" className="btn-primary">
                  {t("ctaButton")}
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div>
      <div className="font-display text-4xl font-bold text-white">{value}</div>
      <div className="mt-1 text-sm text-slate-400">{label}</div>
    </div>
  );
}
