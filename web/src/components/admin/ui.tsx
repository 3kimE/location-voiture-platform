"use client";

import { useTranslations } from "next-intl";
import { statusColor, type AdminBookingStatus } from "@/lib/demo-admin";

export function PageTitle({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h1 className="font-display text-2xl font-bold text-white">{title}</h1>
      {action}
    </div>
  );
}

export function StatusBadge({ status }: { status: AdminBookingStatus }) {
  const t = useTranslations("Admin");
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColor[status]}`}>
      {t(`status.${status}`)}
    </span>
  );
}

export function Kpi({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: "amber" | "emerald" | "default" }) {
  const ring = tone === "amber" ? "border-amber-400/30" : tone === "emerald" ? "border-emerald-400/30" : "border-white/10";
  return (
    <div className={`rounded-2xl border bg-white/[0.04] p-5 ${ring}`}>
      <div className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</div>
      <div className="mt-1 font-display text-2xl font-bold text-white">{value}</div>
      {sub && <div className="mt-1 text-xs text-slate-500">{sub}</div>}
    </div>
  );
}

export function fmtDate(v: string) {
  const d = new Date(v);
  return isNaN(d.getTime()) ? v : d.toLocaleString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

export function fmtDay(v: string) {
  const d = new Date(v);
  return isNaN(d.getTime()) ? v : d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short" });
}
