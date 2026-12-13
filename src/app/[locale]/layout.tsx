import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageShell } from "@/components/layout/PageShell";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { routing } from "@/i18n/routing";

export {
  siteMetadata as metadata,
  siteViewport as viewport,
} from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const { nav, footer, cookies } = await getMessages();

  return (
    <SiteDocument locale={locale}>
      <NextIntlClientProvider
        messages={{ nav, footer, cookies: { banner: cookies.banner } }}
      >
        <PageShell>{children}</PageShell>
      </NextIntlClientProvider>
    </SiteDocument>
  );
}
