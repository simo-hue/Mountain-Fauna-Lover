import { Cormorant_Garamond, Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { GoogleAnalytics } from "@/components/layout/GoogleAnalytics";

import "@/app/globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-editorial",
  preload: false,
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export function SiteDocument({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: string;
}) {
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${cormorant.variable}`}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistrations().then(function(registrations) {
                  let hasUnregistered = false;
                  for(let registration of registrations) {
                    registration.unregister();
                    hasUnregistered = true;
                  }
                  if (hasUnregistered) {
                    window.location.reload();
                  }
                });
              }
            `,
          }}
        />
        {children}
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
