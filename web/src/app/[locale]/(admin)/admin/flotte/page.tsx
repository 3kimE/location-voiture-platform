import { getTranslations, setRequestLocale } from "next-intl/server";
import { demoFleet } from "@/lib/demo-admin";
import { PageTitle } from "@/components/admin/ui";
import { Link } from "@/i18n/routing";

function daysUntil(date: string) {
  return Math.ceil((new Date(date).getTime() - Date.now()) / 86_400_000);
}

export default async function AdminFleetPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Admin");

  const carStatus: Record<string, { label: string; cls: string }> = {
    AVAILABLE: { label: t("fleet.statusAvailable"), cls: "bg-emerald-100 text-emerald-800" },
    RENTED: { label: t("fleet.statusRented"), cls: "bg-blue-100 text-blue-800" },
    MAINTENANCE: { label: t("fleet.statusMaintenance"), cls: "bg-amber-100 text-amber-800" },
    OUT_OF_SERVICE: { label: t("fleet.statusOff"), cls: "bg-red-100 text-red-700" },
  };

  const summary = {
    total: demoFleet.length,
    available: demoFleet.filter((c) => c.status === "AVAILABLE").length,
    rented: demoFleet.filter((c) => c.status === "RENTED").length,
    maintenance: demoFleet.filter((c) => c.status === "MAINTENANCE").length,
  };

  return (
    <div>
      <PageTitle
        title={t("fleet.title")}
        action={<Link href="/admin/flotte/nouveau" className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">{t("fleet.addVehicle")}</Link>}
      />

      <div className="mb-5 flex flex-wrap gap-2 text-sm">
        <Chip label={`${summary.total} ${t("fleet.vehicles")}`} />
        <Chip label={`${summary.available} ${t("fleet.available")}`} cls="bg-emerald-100 text-emerald-800" />
        <Chip label={`${summary.rented} ${t("fleet.rented")}`} cls="bg-blue-100 text-blue-800" />
        <Chip label={`${summary.maintenance} ${t("fleet.maintenance")}`} cls="bg-amber-100 text-amber-800" />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04] shadow-sm">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="bg-white/5 text-start text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">{t("common.vehicle")}</th>
              <th className="px-4">{t("fleet.plate")}</th>
              <th className="px-4">{t("fleet.category")}</th>
              <th className="px-4">{t("fleet.status")}</th>
              <th className="px-4">{t("fleet.km")}</th>
              <th className="px-4">{t("fleet.oilChange")}</th>
              <th className="px-4">{t("fleet.insurance")}</th>
              <th className="px-4">{t("fleet.dailyRate")}</th>
            </tr>
          </thead>
          <tbody>
            {demoFleet.map((c) => {
              const insDays = daysUntil(c.insuranceExpiry);
              const oilSoon = c.nextOilKm <= 1000;
              return (
                <tr key={c.plate} className="border-t border-white/10 hover:bg-white/5">
                  <td className="px-4 py-3 font-medium">
                    <Link href={`/admin/flotte/${encodeURIComponent(c.plate)}`} className="text-brand-300 hover:underline">{c.name}</Link>
                  </td>
                  <td className="px-4 text-slate-400">{c.plate}</td>
                  <td className="px-4">{c.category}</td>
                  <td className="px-4">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${carStatus[c.status].cls}`}>{carStatus[c.status].label}</span>
                  </td>
                  <td className="px-4">{c.mileage.toLocaleString("fr-FR")}</td>
                  <td className="px-4">
                    <span className={oilSoon ? "font-semibold text-amber-600" : "text-slate-400"}>
                      {c.nextOilKm <= 0 ? t("fleet.toDo") : `${c.nextOilKm} km`}
                    </span>
                  </td>
                  <td className="px-4">
                    <span className={insDays < 30 ? "font-semibold text-red-600" : "text-slate-400"}>
                      {insDays < 30 ? t("fleet.expiresIn", { d: insDays }) : new Date(c.insuranceExpiry).toLocaleDateString("fr-FR")}
                    </span>
                  </td>
                  <td className="px-4 font-medium">{c.dailyRate} MAD</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Chip({ label, cls = "bg-white/10 text-slate-300" }: { label: string; cls?: string }) {
  return <span className={`rounded-full px-3 py-1 font-semibold ${cls}`}>{label}</span>;
}
