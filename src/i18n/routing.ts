import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "it"],
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: true,
  // Pages and the sitemap publish canonical alternates, including Italian x-default.
  alternateLinks: false,
  localeCookie: {
    name: "MFL_LOCALE",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  },
});

export type AppLocale = (typeof routing.locales)[number];
