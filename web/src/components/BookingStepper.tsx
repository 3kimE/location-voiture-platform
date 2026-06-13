"use client";

import { useTranslations } from "next-intl";

export function BookingStepper({ current }: { current: 1 | 2 | 3 | 4 | 5 }) {
  const t = useTranslations("Booking");
  const STEPS = [t("steps.dates"), t("steps.protection"), t("steps.options"), t("steps.driver"), t("steps.confirm")];
  return (
    <ol className="mb-8 flex items-center gap-2 text-sm">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={label} className="flex flex-1 items-center gap-2">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                active
                  ? "bg-brand-600 text-white"
                  : done
                    ? "bg-brand-500/20 text-brand-300"
                    : "bg-white/10 text-slate-500"
              }`}
            >
              {done ? "✓" : n}
            </span>
            <span className={`hidden truncate sm:inline ${active ? "font-semibold text-white" : "text-slate-400"}`}>
              {label}
            </span>
            {n < STEPS.length && <span className="mx-1 hidden h-px flex-1 bg-white/10 sm:block" />}
          </li>
        );
      })}
    </ol>
  );
}
