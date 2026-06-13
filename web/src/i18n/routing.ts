import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["fr", "ar"],
  defaultLocale: "fr",
  // FR is the default and served at the root path without a prefix; AR is /ar/...
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];

export const localeDirection: Record<Locale, "ltr" | "rtl"> = {
  fr: "ltr",
  ar: "rtl",
};

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
