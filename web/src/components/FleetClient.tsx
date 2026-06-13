"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { CarCard } from "@/components/CarCard";
import { TiltCard } from "@/components/TiltCard";
import { Reveal } from "@/components/Reveal";
import { Link } from "@/i18n/routing";
import { demoCars } from "@/lib/demo";

function fmt(v: string | null) {
  if (!v) return null;
  const d = new Date(v);
  return isNaN(d.getTime()) ? v : d.toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" });
}

const CATEGORIES = ["Citadine", "Berline", "SUV", "Luxe"];

export function FleetClient() {
  const t = useTranslations("Fleet");
  const [cats, setCats] = useState<string[]>([]);
  const [box, setBox] = useState<string[]>([]);
  const [fuels, setFuels] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(600);
  const [sort, setSort] = useState<"price-asc" | "price-desc">("price-asc");

  const GEARBOX = [
    { key: "MANUAL", label: t("manual") },
    { key: "AUTOMATIC", label: t("automatic") },
  ];
  const FUELS = [
    { value: "Diesel", label: t("diesel") },
    { value: "Essence", label: t("petrol") },
  ];

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const sp = useSearchParams();
  const lieu = sp.get("lieu");
  const debut = fmt(sp.get("debut"));
  const fin = fmt(sp.get("fin"));
  const hasSearch = Boolean(lieu || debut || fin);

  const filtered = useMemo(() => {
    let list = demoCars.filter((c) => {
      if (cats.length && !cats.includes(c.category)) return false;
      if (box.length && !box.includes(c.gearbox)) return false;
      if (fuels.length && !fuels.includes(c.fuel)) return false;
      if (c.pricePerDay > maxPrice) return false;
      return true;
    });
    list = [...list].sort((a, b) => (sort === "price-asc" ? a.pricePerDay - b.pricePerDay : b.pricePerDay - a.pricePerDay));
    return list;
  }, [cats, box, fuels, maxPrice, sort]);

  return (
    <>
      {hasSearch && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-300">
            {lieu && <span className="font-medium text-white">{lieu}</span>}
            {(debut || fin) && <span className="text-slate-500">·</span>}
            {debut && <span>{debut}</span>}
            {fin && <><span className="text-slate-500">→</span><span>{fin}</span></>}
          </div>
          <Link href="/" className="text-xs font-semibold text-brand-300 hover:underline">{t("modify")}</Link>
        </div>
      )}
      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="card h-fit p-5 text-sm">
          <h2 className="mb-4 font-semibold text-white">{t("filters")}</h2>

          <Group title={t("category")}>
            {CATEGORIES.map((c) => (
              <Check key={c} label={c} checked={cats.includes(c)} onChange={() => toggle(cats, setCats, c)} />
            ))}
          </Group>
          <Group title={t("gearbox")}>
            {GEARBOX.map((g) => (
              <Check key={g.key} label={g.label} checked={box.includes(g.key)} onChange={() => toggle(box, setBox, g.key)} />
            ))}
          </Group>
          <Group title={t("fuel")}>
            {FUELS.map((f) => (
              <Check key={f.value} label={f.label} checked={fuels.includes(f.value)} onChange={() => toggle(fuels, setFuels, f.value)} />
            ))}
          </Group>
          <Group title={t("priceMax", { price: maxPrice })}>
            <input type="range" min={200} max={600} step={10} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-brand-500" />
          </Group>
        </aside>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-slate-400">{t("vehicles", { count: filtered.length })}</p>
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="input h-9 w-auto text-sm">
              <option value="price-asc" className="bg-slate-900">{t("sortAsc")}</option>
              <option value="price-desc" className="bg-slate-900">{t("sortDesc")}</option>
            </select>
          </div>
          {filtered.length === 0 ? (
            <p className="py-16 text-center text-slate-500">{t("noResults")}</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((car, i) => (
                <Reveal key={car.slug} delay={(i % 3) * 80}>
                  <TiltCard>
                    <CarCard car={car} />
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{title}</h3>
      <div className="space-y-1.5 text-slate-300">{children}</div>
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2">
      <input type="checkbox" checked={checked} onChange={onChange} className="rounded border-white/20 bg-transparent text-brand-500" />
      <span>{label}</span>
    </label>
  );
}
