import { getLocale } from "next-intl/server";
import Link from "next/link";

import { SiteDocument } from "@/components/layout/SiteDocument";
import { BrandMark } from "@/components/ui/BrandMark";

export {
  siteMetadata as metadata,
  siteViewport as viewport,
} from "@/lib/metadata";

export default async function GlobalNotFound() {
  const locale = await getLocale();
  return (
    <SiteDocument locale={locale}>
      <main className="grid min-h-dvh place-items-center bg-[#030303] px-6 text-center text-white">
        <div>
          <BrandMark
            sizes="5rem"
            className="mx-auto mb-6 size-20 text-white/60"
          />
          <p className="eyebrow">404 · Observation lost</p>
          <h1 className="mt-4 text-4xl font-light">
            This trail disappears here.
          </h1>
          <Link
            href="/"
            className="focus-ring mt-8 inline-flex rounded-full border border-white/20 px-5 py-3 text-xs tracking-[0.18em] uppercase"
          >
            Return to base
          </Link>
        </div>
      </main>
    </SiteDocument>
  );
}
