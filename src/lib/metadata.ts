import type { Metadata, Viewport } from "next";

import type { AppLocale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  keywords: [
    "Mountain Fauna Lover",
    "digiscoping",
    "wildlife observation",
    "Trentino-Alto Adige",
    "Val di Rabbi",
    "Stelvio National Park",
    "alpine wildlife",
  ],
  authors: [{ name: siteConfig.founder }],
  creator: siteConfig.founder,
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "vaX85JUOj5liB0cYr88FW_xfLqmWiL0oi734QkgP0D4",
    // Bing Webmaster Tools.
    other: {
      "msvalidate.01": "55E98042DC86F29F9660459CF15D130F",
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const siteViewport: Viewport = {
  themeColor: "#030303",
  colorScheme: "dark",
};

type MetadataInput = {
  locale: AppLocale;
  title: string;
  description: string;
  path?: string;
};

export function createPageMetadata({
  locale,
  title,
  description,
  path = "",
}: MetadataInput): Metadata {
  const canonical = `${siteConfig.siteUrl}/${locale}${path}`;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical,
      languages: {
        en: `${siteConfig.siteUrl}/en${path}`,
        it: `${siteConfig.siteUrl}/it${path}`,
        // Italian is the primary entity language; it is the x-default fallback.
        "x-default": `${siteConfig.siteUrl}/it${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: locale === "it" ? "it_IT" : "en_US",
      alternateLocale: locale === "it" ? ["en_US"] : ["it_IT"],
      type: "website",
      images: [
        {
          url: "/images/og/og-image.jpg",
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/og/og-image.jpg"],
    },
  };
}
