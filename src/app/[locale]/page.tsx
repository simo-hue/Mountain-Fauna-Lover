import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import { LogoPortalIntro } from "@/components/cinematic/LogoPortalIntro";
import { CollaborationPreview } from "@/components/sections/CollaborationPreview";
import { DigiscopingPreview } from "@/components/sections/DigiscopingPreview";
import { FeaturedVideosPreview } from "@/components/sections/FeaturedVideosPreview";
import { FounderPreview } from "@/components/sections/FounderPreview";
import { GearPreview } from "@/components/sections/GearPreview";
import { HeroSection } from "@/components/sections/HeroSection";
import { IdentityStatement } from "@/components/sections/IdentityStatement";
import { StatsSection } from "@/components/sections/StatsSection";
import { FaqSection } from "@/components/seo/FaqSection";
import { StructuredData } from "@/components/seo/StructuredData";
import type { AppLocale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.home" });

  return createPageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { home, cinematic, videos, gear } = await getMessages();

  return (
    <>
      <StructuredData locale={locale} />
      <NextIntlClientProvider
        messages={{
          home,
          cinematic,
          videos: { categories: videos.categories, items: videos.items },
          gear: { items: gear.items },
        }}
      >
        <LogoPortalIntro />
        <HeroSection />
        <IdentityStatement />
        <FeaturedVideosPreview />
        <DigiscopingPreview />
        <FounderPreview />
        <GearPreview />
        <StatsSection />
        <CollaborationPreview />
      </NextIntlClientProvider>
      <FaqSection locale={locale} namespace="faq.home" />
    </>
  );
}
