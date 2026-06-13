import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export type CarCardData = {
  slug: string;
  name: string;
  category: string;
  gearbox: "MANUAL" | "AUTOMATIC";
  fuel: string;
  seats: number;
  airCon: boolean;
  pricePerDay: number;
  photo: string;
};

export function CarCard({ car }: { car: CarCardData }) {
  const c = useTranslations("CarDetail");
  const common = useTranslations("Common");

  const specs = [
    car.gearbox === "AUTOMATIC" ? c("automatic") : c("manual"),
    `${car.seats} ${c("seats")}`,
    car.fuel,
    ...(car.airCon ? [c("ac")] : []),
  ];

  return (
    <div className="group card overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-white/20">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={car.photo}
          alt={car.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 to-transparent" />
        <span className="absolute start-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg">
          {common("unlimitedKm")}
        </span>
        <span className="absolute end-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          {car.category}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-white">{car.name}</h3>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {specs.map((sp) => (
            <li key={sp} className="rounded-md bg-white/5 px-2 py-1 text-[11px] text-slate-300">
              {sp}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-4">
          <div>
            <div className="text-[11px] uppercase tracking-wide text-slate-500">{c("from")}</div>
            <div className="font-display text-xl font-bold text-white">
              {car.pricePerDay}
              <span className="ms-1 text-sm font-normal text-slate-400">{common("perDay")}</span>
            </div>
          </div>
          <Link href={`/voitures/${car.slug}`} className="btn-primary px-5 py-2 text-sm">
            {common("bookNow")}
          </Link>
        </div>
      </div>
    </div>
  );
}
