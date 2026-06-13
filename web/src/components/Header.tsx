import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { BrandLogo } from "./BrandLogo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const t = useTranslations("Nav");
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-2xl font-bold text-white">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-slate-300 hover:text-white">
            {t("home")}
          </Link>
          <Link href="/voitures" className="text-sm font-medium text-slate-300 hover:text-white">
            {t("fleet")}
          </Link>
          <Link href="/services" className="text-sm font-medium text-slate-300 hover:text-white">
            {t("services")}
          </Link>
          <Link href="/contact" className="text-sm font-medium text-slate-300 hover:text-white">
            {t("contact")}
          </Link>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <LocaleSwitcher />
          <Link href="/compte" className="text-sm font-medium text-slate-300 hover:text-white">
            {t("account")}
          </Link>
          <Link href="/voitures" className="btn-primary px-4 py-2 text-sm">
            {t("book")}
          </Link>
        </div>

        {/* Mobile hamburger + drawer */}
        <MobileMenu />
      </div>
    </header>
  );
}
