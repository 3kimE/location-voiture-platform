import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { SearchWidget } from "@/components/SearchWidget";
import { CarCard } from "@/components/CarCard";
import { LocationMap } from "@/components/LocationMap";
import { demoCars } from "@/lib/demo";
import { brand } from "@/config/brand";

const PLACES: Record<string, { title: string; intro: string; airport?: boolean }> = {
  marrakech: { title: "Marrakech", intro: "Explorez Marrakech et ses environs en toute liberté avec une voiture de location à prix transparent." },
  "aeroport-marrakech": { title: "l'Aéroport Marrakech Menara", intro: "Récupérez votre voiture dès votre arrivée à l'aéroport Marrakech Menara — livraison gratuite et accueil avec pancarte.", airport: true },
  casablanca: { title: "Casablanca", intro: "Louez une voiture à Casablanca pour vos déplacements professionnels ou touristiques." },
  agadir: { title: "Agadir", intro: "Profitez d'Agadir et de la côte atlantique avec une location de voiture fiable." },
};

export function generateStaticParams() {
  return Object.keys(PLACES).map((ville) => ({ ville }));
}

export async function generateMetadata({ params }: { params: Promise<{ ville: string }> }): Promise<Metadata> {
  const { ville } = await params;
  const place = PLACES[ville];
  if (!place) return {};
  return { title: `Location de voiture à ${place.title} | ${brand.name}`, description: place.intro };
}

export default async function CityLandingPage({
  params,
}: {
  params: Promise<{ locale: string; ville: string }>;
}) {
  const { locale, ville } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Landing");
  const home = await getTranslations("Home");
  const common = await getTranslations("Common");
  const place = PLACES[ville];
  if (!place) notFound();

  const usps = place.airport
    ? [t("uspAirportDelivery"), t("uspMeet"), home("whyUnlimitedKm")]
    : [home("whyUnlimitedKm"), common("freeCancellation"), home("whySupport")];

  return (
    <div>
      <section className="relative">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=1600&q=80" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-slate-950/75" />
        </div>
        <div className="container-page relative py-20 text-white">
          <h1 className="max-w-3xl font-display text-4xl font-bold sm:text-5xl">
            {home("heroTitle", { city: place.title })}
          </h1>
          <p className="mt-3 max-w-xl text-brand-100">{place.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {usps.map((u) => (
              <span key={u} className="rounded-full bg-white/15 px-3 py-1 text-sm">✓ {u}</span>
            ))}
          </div>
        </div>
        <div className="container-page relative -mb-12 -mt-10"><SearchWidget /></div>
      </section>

      <section className="container-page pt-24">
        <h2 className="font-display text-2xl font-bold">{t("vehiclesIn", { place: place.title })}</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {demoCars.slice(0, 4).map((c) => <CarCard key={c.slug} car={c} />)}
        </div>
      </section>

      <section className="container-page mt-16 max-w-3xl">
        <h2 className="font-display text-2xl font-bold">{t("whyTitle", { brand: brand.name, place: place.title })}</h2>
        <div className="mt-4 space-y-4 text-slate-300">
          <p>{t("whyBody", { brand: brand.name, place: place.title })}</p>
          {place.airport && (
            <>
              <h3 className="font-display text-lg font-semibold">{t("airportQ")}</h3>
              <p>{t("airportA")}</p>
            </>
          )}
          <h3 className="font-display text-lg font-semibold">{t("docsQ")}</h3>
          <p>{t("docsA")}</p>
        </div>
      </section>

      <section className="container-page mt-16">
        <h2 className="mb-3 font-display text-xl font-semibold">{t("ourAgency")}</h2>
        <LocationMap height={340} />
      </section>

      <section className="container-page mt-16">
        <div className="rounded-2xl bg-brand-900 px-8 py-12 text-center text-white">
          <h2 className="font-display text-2xl font-bold">{t("ctaTitle", { place: place.title })}</h2>
          <p className="mt-2 text-brand-100">{t("ctaText")}</p>
        </div>
      </section>
    </div>
  );
}
