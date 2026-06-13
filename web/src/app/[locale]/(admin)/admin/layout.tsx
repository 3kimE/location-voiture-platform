import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { BrandLogo } from "@/components/BrandLogo";

const NAV = [
  { href: "/admin", key: "dashboard", icon: "▦" },
  { href: "/admin/planning", key: "planning", icon: "▤" },
  { href: "/admin/reservations", key: "bookings", icon: "▣" },
  { href: "/admin/flotte", key: "fleet", icon: "▥" },
  { href: "/admin/tarifs", key: "pricing", icon: "₪" },
  { href: "/admin/clients", key: "clients", icon: "☻" },
  { href: "/admin/caisse", key: "cash", icon: "▢" },
  { href: "/admin/rapports", key: "reports", icon: "◷" },
] as const;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Admin");
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-e border-gray-200 bg-white md:flex">
        <div className="flex h-16 items-center px-5 font-display text-xl font-bold text-brand-900">
          <BrandLogo />
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-brand-50 hover:text-brand-800"
            >
              <span className="w-4 text-center text-gray-400">{n.icon}</span>
              {t(`nav.${n.key}`)}
            </Link>
          ))}
        </nav>
        <div className="border-t border-gray-100 p-3">
          <Link href="/admin/parametres" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100">
            <span className="w-4 text-center text-gray-400">⚙</span> {t("nav.settings")}
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
          <input
            placeholder={t("topbar.search")}
            className="h-9 w-72 max-w-[50vw] rounded-lg border border-gray-200 px-3 text-sm focus:border-brand-500 focus:outline-none"
          />
          <div className="flex items-center gap-4">
            <span className="relative text-gray-400">🔔</span>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-700 text-xs font-bold text-white">A</div>
              <div className="hidden text-sm sm:block">
                <div className="font-semibold leading-tight">Ahmed</div>
                <div className="text-xs text-gray-400">{t("topbar.role")}</div>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-x-auto p-6">{children}</main>
      </div>
    </div>
  );
}
