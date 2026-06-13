import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { whatsappLink } from "@/lib/whatsapp";
import { brand } from "@/config/brand";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");
  return (
    <footer className="mt-20 bg-brand-950 text-brand-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <BrandLogo className="font-display text-2xl font-bold text-white" />
          <p className="mt-3 max-w-xs text-sm text-brand-200">{t("tagline")}</p>
          <a href={whatsappLink("Bonjour,")} target="_blank" rel="noopener noreferrer"
             className="mt-4 inline-block rounded-lg bg-[#25D366] px-4 py-2 text-sm font-semibold text-white">WhatsApp</a>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/voitures" className="hover:text-white">{nav("fleet")}</Link></li>
            <li><Link href="/services" className="hover:text-white">{nav("services")}</Link></li>
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-white">{nav("contact")}</Link></li>
            <li><Link href="/compte" className="hover:text-white">{nav("account")}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Destinations</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/location-voiture/marrakech" className="hover:text-white">Location à Marrakech</Link></li>
            <li><Link href="/location-voiture/aeroport-marrakech" className="hover:text-white">Aéroport Marrakech</Link></li>
            <li><Link href="/location-voiture/casablanca" className="hover:text-white">Location à Casablanca</Link></li>
            <li><Link href="/location-voiture/agadir" className="hover:text-white">Location à Agadir</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">{t("contact")}</h3>
          <ul className="space-y-2 text-sm text-brand-200">
            <li>{brand.address}</li>
            <li>{brand.phone}</li>
            <li><Link href="/conditions" className="hover:text-white">Conditions de location</Link></li>
            <li><Link href="/confidentialite" className="hover:text-white">Confidentialité</Link></li>
            <li><Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-900 py-5 text-center text-xs text-brand-300">
        © {new Date().getFullYear()} {brand.name}. {t("rights")}
      </div>
    </footer>
  );
}
