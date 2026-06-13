"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { LocaleSwitcher } from "./LocaleSwitcher";

/** Hamburger + slide-in drawer for mobile navigation. */
export function MobileMenu() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links: Array<[string, string]> = [
    ["/", t("home")],
    ["/voitures", t("fleet")],
    ["/services", t("services")],
    ["/contact", t("contact")],
    ["/compte", t("account")],
  ];

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(true)}
        aria-label="Menu"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current" strokeWidth={2} fill="none">
          <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
        </svg>
      </button>

      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed inset-y-0 end-0 z-50 flex w-72 max-w-[80vw] flex-col border-s border-white/10 bg-slate-900 p-6 shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full rtl:-translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <span className="font-display text-lg font-bold text-white">Menu</span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Fermer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-6">
          <LocaleSwitcher />
          <Link href="/voitures" onClick={() => setOpen(false)} className="btn-primary w-full">
            {t("book")}
          </Link>
        </div>
      </aside>
    </div>
  );
}
