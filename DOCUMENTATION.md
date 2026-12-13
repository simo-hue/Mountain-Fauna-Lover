# Development Log

- [2026-06-11 21:58 CEST]: Next.js Project Initialization
  - _Details_: Initialized the production application baseline with Next.js 15, TypeScript, Tailwind CSS, ESLint, Prettier, and the libraries required for motion, internationalization, 3D effects, forms, email, and analytics.
  - _Tech Notes_: Added Next.js 15.5.19, React 19, Tailwind CSS 4, Framer Motion, next-intl, React Three Fiber/Three.js, React Hook Form, Zod, Resend, Vercel Analytics, Lucide, and shared utility dependencies. Added format and type-check scripts. The current Next.js 15 dependency tree includes a moderate bundled PostCSS advisory without a compatible Next.js 15 upgrade path.

- [2026-06-11 22:09 CEST]: Bilingual Architecture and Cinematic Design Foundation
  - _Details_: Added automatic English/Italian locale routing, persistent language switching, shared navigation and footer, typed editable content configs, SEO metadata helpers, analytics hooks, and the core dark alpine design system.
  - _Tech Notes_: Added `next-intl` middleware and locale dictionaries, static locale generation, reusable UI primitives, the official supplied logo at its required optimized path, an animated SVG-inspired logo mark, and a generated replaceable alpine hero/OG placeholder. Locale routes are statically generated and verified in production.

- [2026-06-11 22:22 CEST]: Wildlife Observation Homepage
  - _Details_: Implemented the full cinematic homepage with a session-aware logo portal, alpine hero, interactive observation lens, fog and snow atmosphere, selected films, digiscoping, founder, gear, stats, and collaboration sections.
  - _Tech Notes_: Added a desktop contextual cursor, touch-aware lens fallback, muted user-activated ambience control, lazy React Three Fiber mountain linework, scroll reveals, reduced-motion behavior, and locale-aware page transitions. Desktop and 390px mobile layouts, menu behavior, and English/Italian switching were browser-verified.

- [2026-06-11 22:27 CEST]: Curated Videos and Modal Playback
  - _Details_: Added the bilingual videos archive with nine manually editable cinematic cards and an accessible modal viewing experience.
  - _Tech Notes_: YouTube embeds load only when a real `youtubeId` is configured and the modal opens. Placeholder entries present a branded fallback with a direct YouTube action. Escape closing, initial close-button focus, scroll locking, backdrop dismissal, and responsive rendering were verified in the browser.

- [2026-06-11 22:34 CEST]: Founder, Digiscoping, Gear, Links, and Legal Pages
  - _Details_: Added the complete bilingual founder story, educational digiscoping experience, editable gear archive, premium social link hub, privacy policy, and cookie policy.
  - _Tech Notes_: Added per-page SEO metadata, a scroll-responsive scope study, founder portrait and fog-background placeholders, category-specific cursor treatments, LinkedIn-first founder actions, legal data/analytics disclosures, and locale-aware accessibility labels. The production build statically generates all English and Italian routes.

- [2026-06-11 22:43 CEST]: Collaboration Contact Flow
  - _Details_: Added the collaboration positioning page, six partnership categories, validated bilingual contact form, direct email fallback, and server-side Resend delivery architecture.
  - _Tech Notes_: Added shared Zod validation, React Hook Form states, privacy consent, honeypot spam handling, keyboard-accessible errors, server-only environment variables, and `.env.example`. API tests verify 422 validation responses, 503 unconfigured delivery behavior, and silent honeypot success; browser tests verify localized validation and fallback messaging.

- [2026-06-11 22:45 CEST]: Supplied Founder Portrait
  - _Details_: Replaced the designed founder placeholder with the supplied Mattioli Simone portrait across the homepage and founder page.
  - _Tech Notes_: Preserved the uploaded `founder.jpeg` asset path, updated localized alt text, and removed placeholder-only presentation copy.

- [2026-06-11 22:49 CEST]: SEO, Consent, and Deployment Documentation
  - _Details_: Completed the search/discovery layer, analytics consent behavior, owner handoff, asset guide, environment reference, and Vercel deployment documentation.
  - _Tech Notes_: Added JSON-LD for WebSite, Brand/Organization, and Person; sitemap, robots, web app manifest, canonical locale alternates, consent-gated optional Google Analytics, retained Vercel Analytics, tracked optional asset directories, and documented every editable data source and placeholder.

- [2026-06-11 22:50 CEST]: Alpine Media Placeholders
  - _Details_: Added lightweight cinematic video and ambience placeholders at every media path required by the specification and integrated them with still-image and reduced-motion fallbacks.
  - _Tech Notes_: Desktop hero and portal video use muted inline MP4 playback; mobile and reduced-motion users retain static imagery. The ambience remains user-controlled and stores its preference locally.

- [2026-06-11 22:57 CEST]: Dependency Resolution and Build Fix
  - _Details_: Resolved a Next.js version incompatibility caused by a forceful npm audit resolution and successfully restored the production build.
  - _Tech Notes_: Upgraded `next` package to the latest supported version compatible with React 19 and the existing configuration (`next.config.ts`), and successfully ran `npm run build`.

- [2026-06-11 23:03 CEST]: Remove Translation Button
  - _Details_: Removed the clickable translation button (LocaleSwitcher) from both the Footer and the Upper fluctuating island (Navbar).
  - _Tech Notes_: Edited `src/components/layout/Footer.tsx` and `src/components/layout/Navbar.tsx` to remove the LocaleSwitcher component and its imports.
- [2026-06-11 23:06 CEST]: Replace SVG logo with PNG
  - _Details_: Replaced the inline SVG logo with the PNG logo in the `BrandMark` component.
  - _Tech Notes_: Removed `public/logo/mountain-fauna-logo.svg` and updated `src/components/ui/BrandMark.tsx` to use `next/image` pointing to `mountain-fauna-logo.png`.
- [2026-06-11 23:32 CEST]: Cache Busted Logo Image
  - _Details_: Renamed the PNG logo file to bypass Next.js and browser caching which was causing the old logo version to display.
  - _Tech Notes_: Renamed `public/logo/mountain-fauna-logo.png` to `public/logo/mountain-fauna-logo-v2.png` and updated all Next.js Image component references in the source code to use the new filename.

- [2026-06-11 23:36 CEST]: Minimize BrandMark Logo
  - _Details_: Minimized the BrandMark logo and repositioned it to the bottom-right corner in Hero and Collaboration preview sections.
  - _Tech Notes_: Updated tailwind classes in PageHero.tsx and CollaborationPreview.tsx.

- [2026-06-11 23:40 CEST]: Navbar Text Layout
  - _Details_: Set the 'Mountain Fauna Lover' text in the Navbar to strictly one line to avoid wrapping.
  - _Tech Notes_: Removed <br/> and added whitespace-nowrap in src/components/layout/Navbar.tsx.

- [2026-06-11 23:42 CEST]: Increase Navbar Logo Size
  - _Details_: Increased the logo size to fill the full height of the floating island at the top.
  - _Tech Notes_: Changed BrandMark to \`size-14\` and added \`-my-2.5\` to its Link container in \`src/components/layout/Navbar.tsx\`.

- [2026-06-12 20:40 CEST]: Update Video 05
  - _Details_: Added a new specific YouTube video link to the videos configuration and used its thumbnail.
  - _Tech Notes_: Updated \`src/config/videos.ts\` for \`video-05\` with youtubeUrl \`https://youtu.be/nEh50VnbfXI?si=1HECZ5WQxbPna1V-\` and the corresponding thumbnail url.

- [2026-06-12 20:41 CEST]: Update Video 06
  - _Details_: Added a new specific YouTube video link to the videos configuration and used its thumbnail.
  - _Tech Notes_: Updated \`src/config/videos.ts\` for \`video-06\` with youtubeUrl \`https://www.youtube.com/watch?v=6j-AEwMGFE4\` and the corresponding thumbnail url.

- [2026-06-12 20:42 CEST]: Update Video 07
  - _Details_: Added a new specific YouTube video link to the videos configuration and used its thumbnail.
  - _Tech Notes_: Updated \`src/config/videos.ts\` for \`video-07\` with youtubeUrl \`https://youtu.be/bn1cIlhqL74?si=kMIpB_29rwCEcnCk\` and the corresponding thumbnail url.

- [2026-06-12 20:44 CEST]: Update Video 08
  - _Details_: Added a new specific YouTube video link to the videos configuration and used its thumbnail.
  - _Tech Notes_: Updated \`src/config/videos.ts\` for \`video-08\` with youtubeUrl \`https://www.youtube.com/watch?v=NfDpfAOKuHY\` and the corresponding thumbnail url.

- [2026-06-12 20:47 CEST]: Update Video 09
  - _Details_: Added a new specific YouTube video link to the videos configuration and used its thumbnail.
  - _Tech Notes_: Updated \`src/config/videos.ts\` for \`video-09\` with youtubeUrl \`https://youtu.be/bgMtDKP8j3w?si=KG4Q1GDASiK7JovY\` and the corresponding thumbnail url.

- [2026-06-12 20:50 CEST]: Update Categories and Translations for New Videos
  - _Details_: Analyzed the newly inserted YouTube videos and assigned appropriate categories (ski, wildlife, exploration), and updated their bilingual title and description translations to match their real context.
  - _Tech Notes_: Updated \`src/config/videos.ts\` categories for videos 05, 06, 08, 09. Updated \`src/messages/en.json\` and \`src/messages/it.json\` for keys \`items.video05\` to \`items.video09\`.

- [2026-06-12 20:54]: Remove Placeholder Text from Gear Page
  - *Details*: Removed the "FIELD SYSTEMS" header and its accompanying placeholder explanation text from the Gear page as requested by the user.
  - *Tech Notes*: Modified `src/app/[locale]/gear/page.tsx` to remove the div block rendering `gear.page.archive` and `gear.page.note` translations. Adjusted layout flex properties to maintain the proper alignment of the remaining section counter element.

- [2026-06-12 20:55]: Remove horizontal line and systems text
  - *Details*: Removed the border-bottom horizontal line and the "06 / SYSTEMS" text from the gear page as requested.
  - *Tech Notes*: Removed the wrapping div from `src/app/[locale]/gear/page.tsx`.

- [2026-06-12 21:01 CEST]: Adjust Footer layout
  - *Details*: Moved the email, privacy, and cookies links from a vertical column to a horizontal layout between the copyright and respect text at the bottom of the footer, decreasing the overall footer height.
  - *Tech Notes*: Modified `src/components/layout/Footer.tsx` to remove the third column and place the links within a new flex container in the bottom bar. Removed the unused `information` translation key from `src/messages/en.json` and `src/messages/it.json`.

- [2026-06-12 21:06 CEST]: Merge and Thin Footer Elements
  - *Details*: Further reduced the footer's visual height and footprint. Eliminated the upper right "Observe" grid column, moved YouTube and Instagram directly into the bottom bar alongside the legal links, and removed Email, TikTok, and LinkedIn links. Cut the top/bottom vertical paddings in half.
  - *Tech Notes*: Edited `src/components/layout/Footer.tsx` to remove the grid layout and decrease padding values from `py-12 sm:py-16` to `py-6 sm:py-8`. Cleaned up unused `observe`, `tiktok`, and `linkedin` translation keys in both `en.json` and `it.json`.

- [2026-06-12 21:12 CEST]: Convert to Minimalist Single-Row Footer
  - *Details*: Completely removed the upper section containing the BrandMark, statement, and location text, transforming the footer into a clean, single-row layout. Generous padding (`py-8 sm:py-10`) was applied to ensure the single horizontal line still grounds the page effectively.
  - *Tech Notes*: Replaced the entire DOM structure in `src/components/layout/Footer.tsx` to just output the bottom horizontal bar with generous padding. Removed the unused `BrandMark` component and `siteConfig` imports. Removed the now-unused `statement` translation key from `src/messages/en.json` and `src/messages/it.json`.

- [2026-06-16 21:34:00]: Aggiornamento Copywriting Messaggi IT
  - *Details*: Migliorato il testo della descrizione per la sezione collaborazioni in `it.json` per renderlo più fluido, elegante e professionale, eliminando ripetizioni testuali ("per me... per nessuna").
  - *Tech Notes*: Modificato `src/messages/it.json` alla riga 260. Sostituito `"Un valore per me non negoziabile per nessuna collaborazione."` con `"Un valore imprescindibile alla base di ogni mia collaborazione."`.

- [2026-06-16 21:37:00]: Aggiunta opzione "Altro" in Collaborazioni
  - *Details*: Aggiunta la voce "Altro" tra i tipi di collaborazione selezionabili, per permettere agli utenti di inserire richieste non coperte dalle categorie predefinite.
  - *Tech Notes*: Aggiunto il valore "other" all'array `collaborationTypes` in `src/lib/validations.ts`. Aggiunte le relative traduzioni ai campi `types` e `form.types` in sia `src/messages/it.json` che `src/messages/en.json`.

- [2026-06-16 21:38:00]: Fix React Runtime Error su CollaborationPage
  - *Details*: Risolto un crash di pagina avvenuto in seguito all'aggiunta del settimo elemento ("Altro") nella lista delle collaborazioni, che causava l'errore "Element type is invalid: expected a string... but got: undefined".
  - *Tech Notes*: Aggiornato l'array `icons` in `src/app/[locale]/collaboration/page.tsx` con un settimo elemento (`MessageSquare` da `lucide-react`) in modo da mappare correttamente tutti i tipi di collaborazione.

- [2026-06-16 21:39:00]: Rimozione opzione "Altro" dalla griglia visiva
  - *Details*: Rimosso il riquadro "Altro" dalla griglia della pagina Collaborazioni, mantenendo però l'opzione disponibile e selezionabile all'interno del menù a tendina del form di contatto.
  - *Tech Notes*: Ripristinato l'array `icons` rimuovendo `MessageSquare` e aggiunto un filtro `.filter((type) => type !== "other")` prima del `.map()` in `src/app/[locale]/collaboration/page.tsx`. L'opzione nel form `CollaborationForm` rimane visibile in quanto pesca direttamente tutti i valori della validazione Zod.

- [2026-06-16 21:49:00]: Fix Hydration Mismatch dovuta a Service Worker Stale
  - *Details*: Risolto un errore di hydration ("Hydration failed because the server rendered HTML didn't match the client") che si verificava in fase di sviluppo locale a causa di un vecchio Service Worker (`sw.js`) rimasto nella cache del browser dell'utente, che restituiva vecchi chunk React al client.
  - *Tech Notes*: Aggiunto uno script inline nel tag `<body>` di `src/app/layout.tsx` per cercare ed annullare attivamente l'iscrizione (unregister) di eventuali Service Worker esistenti (spesso derivanti da configurazioni PWA precedenti). Eliminata anche la cache `.next`.

- [2026-06-16 21:59:00]: Fix Resend Email Delivery — Collaboration Form
  - *Details*: Resolved the "The message could not be delivered" error on the collaboration form. Root cause: Resend free tier without a verified domain only allows sending to the account's registered email. Configured `CONTACT_FROM_EMAIL=onboarding@resend.dev` and `CONTACT_TO_EMAIL` to match the Resend account email.
  - *Tech Notes*: Updated `.env` values, improved error logging in `src/app/api/contact/route.ts` to include Resend error name/message and log successful email IDs. Updated `.env.example` with clear documentation about Resend free tier constraints. Verified end-to-end delivery via both standalone script and curl API test.

- [6/16/2026, 10:08:19 PM]: Added Success Modal for Collaboration Form
  - *Details*: Replaced the inline success message with a Framer Motion-based modal overlay featuring the website logo.
  - *Tech Notes*: Updated `CollaborationForm.tsx` to use `AnimatePresence` and added `successModal` translation keys to `en.json` and `it.json`.

- [2026-06-16 22:19:39]: Repository Cleanup
  - *Details*: Set the `main` branch to mirror the state of the art `codex` branch and completely removed the `gemini` branch.
  - *Tech Notes*: Executed `git reset --hard codex` on `main` and `git push origin main --force`. Deleted the `gemini` branch locally and remotely.

- [2026-06-16T22:25:00]: Fix broken video thumbnail
  - *Details*: Fixed a missing thumbnail for the "Chamois Cubs on the Peak" video. YouTube does not generate a `maxresdefault.jpg` for every video, which caused a broken image link.
  - *Tech Notes*: Replaced `maxresdefault.jpg` with `hqdefault.jpg` for video `6j-AEwMGFE4` in `src/config/videos.ts`.

- [2026-06-16T22:25:30]: Update Selected Observations
  - *Details*: Swapped the "defender" video with the "Chamois Cubs on the Peak" video in the "Selected observations" section on the home page.
  - *Tech Notes*: Swapped the positions of `video-01` and `video-06` in the `featuredVideos` array in `src/config/videos.ts`.

- [2026-06-16T22:32:00]: Next.js 16 Middleware Migration
  - *Details*: Renamed `middleware.ts` to `proxy.ts` to conform with Next.js 16's deprecation of the middleware file convention.
  - *Tech Notes*: Moved `src/middleware.ts` to `src/proxy.ts` and updated references in `website_specs.md`.

- [2026-06-16T22:58:00]: Mobile-First Linktree Page Implementation
  - *Details*: Created a new, isolated `/link` page acting as a personal linktree optimized for mobile, featuring the brand's logo, subtitle, and social/contact links. Integrated with the existing scope-grid aesthetic and translation system.
  - *Tech Notes*: Added `src/app/[locale]/link/page.tsx` utilizing Next.js Image, and the localized `Link` component. Injected `linkPage` configuration containing labels to `src/messages/en.json` and `src/messages/it.json`. Verified successful static generation in the Next.js build.

- [2026-06-16 23:25:00]: Next.js Middleware Deprecation Ghost Warning Fix
  - *Details*: Resolved a lingering Next.js 16 warning (`The "middleware" file convention is deprecated`) that continued to appear in the terminal after migrating to `proxy.ts`. The issue was caused by an aggressive `.next` cache retaining old routing entries.
  - *Tech Notes*: Verified `src/proxy.ts` integration. Forcefully cleared the `.next` build cache directory (`rm -rf .next`). Appended a prompt in `TO_SIMO_DO.md` to manually restart the dev server to rebuild the routing tree without the ghost warnings.

- [2026-06-18 08:53:49 CEST]: Website Performance Optimization
  - *Details*: Audited the production home page and reduced avoidable runtime weight while preserving the visible cinematic design. Replaced the decorative React Three/Fiber mountain canvas with a lightweight SVG/CSS wireframe, switched decorative background/poster assets to WebP, disabled non-critical internal link prefetching, and fixed lint issues surfaced during verification.
  - *Tech Notes*: Removed unused `@react-three/drei`, `@react-three/fiber`, `three`, and `@types/three` dependencies. Added `public/images/backgrounds/alpine-night.webp` and `public/images/backgrounds/fog-mountain.webp`. Verified `npm run lint`, `npm run typecheck`, `npm run build`, and a production Chrome network/screenshot pass on `http://localhost:3000/it`.

- [2026-06-18 14:02:12 CEST]: Second-Pass Website Weight Optimization
  - *Details*: Reduced remaining runtime and asset weight without changing the visible page composition. Switched Framer Motion components to `LazyMotion`/`m` so animation features are loaded more narrowly, converted the visible logo source to a lossless WebP, added a smaller dedicated web app manifest icon, and removed unused public placeholder images.
  - *Tech Notes*: Added `src/components/motion/MotionProvider.tsx`; updated motion imports across client components; added `public/logo/mountain-fauna-logo-v2.webp` and `public/logo/mountain-fauna-icon-512.webp`; removed unused JPG background fallbacks, local video thumbnail placeholders, and the oversized PNG logo. Verified `npm run lint`, `npm run typecheck`, `npm run build`, and a fresh-profile Chrome network/screenshot capture on `http://127.0.0.1:3000/it`.

- [2026-06-25]: SEO + GEO Optimization Pass (Italian-anchored entity)
  - *Details*: Maximised search and generative-engine (AI answer engine) visibility **without changing any existing page copy**. Strategy: make the brand a machine-perfect, unambiguous *entity* anchored in Italian and in the target geography (Val di Rabbi, Parco Nazionale dello Stelvio, Trentino-Alto Adige), since the audience, videos and target queries are Italian. Scope agreed with owner: invisible technical/schema/metadata work plus additive FAQ sections and breadcrumbs only. Domain stays on `vercel.app` for now (accepted authority ceiling).
  - *Tech Notes — Structured data (JSON-LD):* New centralised builders in `src/lib/schema.ts` with stable `@id`s emitting a self-describing graph on every page: `WebSite`, `Organization`+`Brand`, `Person`, and `Place`/`Park`/`AdministrativeArea` nodes with `GeoCoordinates` for Val di Rabbi + Stelvio. Added `ProfilePage` (founder), `BreadcrumbList`, `FAQPage`, and `VideoObject` + `ItemList` for all 9 videos (`inLanguage: it-IT`, `creator`→Person, `contentLocation`→Place). New reusable `src/components/seo/JsonLd.tsx`; rewrote `src/components/seo/StructuredData.tsx`; new `src/lib/page-seo.ts` (`buildPageSeo`) to assemble each page's graph + breadcrumb trail from one translations read. Added geo/entity data + `places`/`topics`/`areaServed` to `src/config/site.ts`.
  - *Tech Notes — Additive UI:* New `src/components/seo/FaqSection.tsx` (native `<details>`, zero JS, crawlable) on home/digiscoping/collaboration/founder; new `src/components/seo/Breadcrumbs.tsx` rendered via a new optional `breadcrumb` slot in `PageHero`. Bilingual FAQ + breadcrumb copy added to `src/messages/{en,it}.json` (`faq.*`, `breadcrumb.home`), all derived strictly from facts already on the site.
  - *Tech Notes — Metadata & crawl:* `createPageMetadata` now emits `hreflang="x-default"`→`/it` and per-locale `og:locale` + `alternateLocale`. `src/app/robots.ts` explicitly welcomes AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, …). New `src/app/llms.txt/route.ts` (force-static) serving a curated Italian-anchored entity map at `/llms.txt`. `src/app/sitemap.ts` replaced per-build `new Date()` with a stable revision constant and added `x-default`. The chrome-less `/link` duplicate is now `noindex` + canonical→`/links`. `src/config/videos.ts` gained `uploadDate`/`duration` fields (null until owner fills).
  - *Tech Notes — Core Web Vitals (look preserved):* Added `preconnect`/`dns-prefetch` to `i.ytimg.com` and a hero LCP-image `preload` in `src/app/layout.tsx`; video thumbnails got descriptive `alt` (image SEO; button `aria-label` still wins for screen readers) and `priority` on the first card.
  - *Verification:* `npm run typecheck` clean, `npm run lint` clean, `npm run build` green (28 pages). Runtime-checked on `next start`: home emits the full entity graph incl. 2× `GeoCoordinates` + `FAQPage`; `/it/videos` emits 9× `VideoObject` + `ItemList` + `BreadcrumbList`; `/it/founder` emits `ProfilePage` + `FAQPage`; `/it/link` returns `noindex, follow`; `/llms.txt`, `/robots.txt` (AI bots), `/sitemap.xml` (`x-default`), per-locale `og:locale` and `hreflang` (en/it/x-default) all confirmed.
  - *Owner follow-ups (see `TO_SIMO_DO.md`):* Google + Bing Search Console verification (needs codes to add to site), social-name consistency + `sameAs` (YouTube shows "Mountain & Fauna Lover" vs brand "Mountain Fauna Lover"), Wikidata item, YouTube↔site binding, real video `uploadDate`/`duration`, and fix duplicate YouTube ID on `video-01`/`video-04`.

- [2026-06-25]: Navigation & Interaction Performance Pass (UX-preserving)
  - *Details*: Eliminated the perceived heaviness/lag on the two symptoms the owner reported — (a) clicking between pages and (b) moving the mouse (worst over the home-page header) — **without changing the visible cinematic experience**. Every change is a "same look, lighter engine" refactor: the per-frame GPU/CPU cost was removed while the design, motion, and layout were preserved. Decision scope agreed with owner via a grilling session before implementation.
  - *Tech Notes — Page transitions:* `src/app/[locale]/template.tsx` no longer animates `filter: blur(6px)→blur(0px)` across the whole incoming page (a full-page per-frame re-rasterisation on every navigation). It now runs a GPU-cheap opacity + 8px-rise fade at 0.3s and skips the animation entirely under `prefers-reduced-motion` (via `useReducedMotion`). Re-enabled Next.js `Link` prefetch on the primary navigation surfaces — `src/components/layout/Navbar.tsx` (logo + desktop + mobile nav) and `src/components/ui/ArrowLink.tsx` (in-content CTAs) — so destination payloads load ahead of the click instead of on it. Legal-only links (Footer `/privacy` `/cookies`, cookie banner, contact form) were intentionally left non-prefetching to avoid wasted requests for rarely-visited pages.
  - *Tech Notes — Cursor:* `src/components/cinematic/CustomCursor.tsx` dropped the invisible `backdrop-blur-[1px]` on the moving cursor element (it forced a per-frame backdrop snapshot on every page) and moved the `[data-cursor]` detection + state writes inside the rAF callback, updating React state only on an actual change. `mix-blend-difference`, spring sizing, and all cursor modes/icons are unchanged.
  - *Tech Notes — Navbar glass:* the sticky bar in `src/components/layout/Navbar.tsx` swapped `bg-black/45 + backdrop-blur-xl` for a solid translucent `bg-alpine-black/80` (no backdrop-filter). On the dark theme this is visually near-identical but removes the constant per-frame backdrop re-snapshot/blur sitting directly under the cursor at the top of the page.
  - *Tech Notes — Fog:* `src/components/cinematic/FogLayer.tsx` replaced the two `blur(90px)`/`blur(110px)` white blobs with soft `radial-gradient` blobs at the same opacities and the same drift animation. Removes the large blur textures (and their re-rasterisation under the cursor) on the home hero and on every subpage header (`PageHero`), plus `IdentityStatement`, `CollaborationPreview`, and `LogoPortalIntro`.
  - *Tech Notes — Observation lens:* `src/components/cinematic/ObservationLens.tsx` previously revealed the scene by animating `background-position` on a `filter`ed 256px circle — a CPU repaint on every mouse-move frame over the entire hero, the dominant cause of the home-header cursor lag. It now moves an inner background layer by the identical offset using a GPU `transform: translate3d()`, so the magnifier effect is pixel-identical but composited instead of repainted. The `contrast/brightness/saturate` filter, crosshairs, and "60× / REC" overlay are unchanged.
  - *Verification:* `npm run typecheck` clean, `npm run lint` clean, `npm run build` green (28 static pages). No new dependencies, environment variables, or assets; no owner action required.

- [2026-06-25]: Custom Cursor Personalization — Deer Antlers
  - *Details*: Replaced the default crosshair glyph of the bespoke desktop cursor with a custom deer-antler ("rack") mark drawn in the site's thin-line wireframe language, per owner request. Scope decided via a grilling session: antlers are the **resting** cursor only; the context-aware modes (▶ over videos, scope over the hero magnifier/digiscoping, magnetic dot over links/CTAs, technical/bike on gear) are preserved as interaction signals. At rest the antlers stand alone (the scope ring + faint fill fade to transparent); hovering anything interactive fades the ring back in around the contextual glyph. Static follow — no rotation/idle animation and no added per-move cost, so the prior performance pass stays intact. Touch + reduced-motion users keep the native cursor (gating unchanged).
  - *Tech Notes*: `src/components/cinematic/CustomCursor.tsx` only. Added a module-scope `Antlers` inline SVG (`viewBox="0 0 24 24"`, `stroke="currentColor"`, `strokeWidth` 1.7, round caps/joins; symmetric beams + two outward tines + a forked crown per side) so it inherits the cursor's `text-white` + `mix-blend-difference` and stays visible over any background. `default` mode now renders `<Antlers className="size-7" />` (28px) instead of `<Crosshair className="size-3" />` (Crosshair is still used by the `technical` mode). The ring `m.div` now animates `borderColor`/`backgroundColor` to transparent when not over an interactive target (resting = antlers only) and back to the visible scope ring + faint fill when active; resting box sized 30px. No new dependencies/assets/env. Verified `npm run typecheck`, `npm run lint`, `npm run build` (green, 28 static pages). A standalone shape-preview card was generated at `scratchpad/antler-cursor-preview.html` for quick visual review.

- [2026-06-26]: Cursor Antlers — Revised to a Detailed Filled Silhouette
  - *Details*: Superseded the first thin-line antler glyph (which read as crude at cursor size) with a detailed, realistic **filled-silhouette** deer rack, per owner feedback ("detailed and realistic"). The cursor *system* is unchanged — antlers remain the resting glyph only; the ▶ / scope / magnetic-dot context icons and the hover scope-ring are preserved; static follow; touch + reduced-motion users still get the native cursor. Only the antler artwork and its size changed.
  - *Tech Notes*: Rebuilt the `Antlers` SVG in `src/components/cinematic/CustomCursor.tsx` as a filled silhouette — tapered, round-joined beams + sharp triangular tine tips that merge into one organic shape — still using `currentColor` (keeps white + `mix-blend-difference`). Shipped the **"elegant"** red-deer variant (5 points/side; `viewBox="-39.25 -50.25 78.5 54.95"`, ≈1.43:1) rendered at `h-7 w-10` (40×28). Chosen over the wider **"monarch"** (1.97:1 — too flat at cursor scale) and **"reddeer"** (1.76:1) for cursor proportions + small-size legibility. Geometry is produced procedurally by `scratchpad/gen-antlers.js` (parametric beams/tines + auto bounding-box). Verified by rendering both the candidate sheet and the integrated cursor to PNG via headless Chrome and visually inspecting at 28–44px over near-black / charcoal / mist / ice / gradient / white — `mix-blend-difference` keeps it legible on all (it turns a warm antler-brown over the ice accent). `npm run typecheck`, `npm run lint`, `npm run build` all green (28 static pages). No new dependencies, assets, or env.

- [2026-06-26]: Cursor Antlers — Upgraded to a Realistic Red-Deer Rack
  - *Details*: Per owner feedback ("add more realism"), replaced the stylized "elegant" line/triangle silhouette with a realistic red-deer **"royal"** rack (6 points/side). The cursor *system* is unchanged — antlers are the resting glyph only; the ▶ / scope / dot context icons and hover scope-ring are preserved; static follow; touch + reduced-motion users keep the native cursor. Only the antler artwork (and a slight size bump) changed.
  - *Tech Notes*: New `src/components/cinematic/AntlerMark.tsx` holds the detailed art (isolated so `CustomCursor.tsx` stays readable). `CustomCursor` imports it and renders `<AntlerMark className="h-8 w-11" />` (≈44×32) as the `default` glyph. The rack is a filled silhouette built from variable-width **curved** beam/tine "ribbons" (centerline offset by ±width/2 along its normals) with sharp tapered tips, a knobby burr/coronet at the base, pearling bumps along the lower beam, and subtle deterministic left/right asymmetry — all `currentColor` (keeps white + `mix-blend-difference`, visible on any background). Geometry generated by `scratchpad/gen-antlers2.js` (the "royal" variant; "stag" = a leaner 5-point alternative). Verified by rendering both the candidate sheet and the integrated cursor (44×32, mix-blend) to PNG via headless Chrome and inspecting at 30–48px over near-black / charcoal / mist / ice / gradient / white — legible on all (warm antler-brown over the ice accent). `npm run typecheck`, `npm run lint`, `npm run build` all green (28 static pages). No new dependencies, env, or public assets (art is inline SVG).

- [2026-08-08]: ENT-02 — stop production emitting `localhost:3000` as the canonical origin
  - *Details*: The live site was publishing `http://localhost:3000` in 76 places on `/en` alone — every canonical, hreflang alternate, `og:url`, `og:image`, sitemap `<loc>`, robots `Host`/`Sitemap`, all `llms.txt` links, and every JSON-LD `@id` (`#person`, `#organization`, `#website`, all Place nodes). Root cause: `NEXT_PUBLIC_SITE_URL` is set to `http://localhost:3000` in the Vercel production environment, and `.env.example` shipped that value as its default. A second, independent bug: the hardcoded fallback in `src/config/site.ts` was `https://mountainfaunalover.vercel.app`, which 404s — the live host is `https://mountain-fauna-lover.vercel.app` (hyphenated). So both the env value and its fallback were wrong.
  - *Tech Notes*: `src/config/site.ts` now resolves the origin through `resolveSiteUrl()`, which returns the configured value in development but **refuses a loopback origin in production builds**, falling back to `PRODUCTION_SITE_URL` and emitting a `console.warn`. Chose self-healing over throwing: failing the build would surface the misconfiguration more loudly but would block deploys on an environment variable outside this repo, whereas this makes production output correct immediately either way. Loopback detection covers `localhost`, `127.0.0.1` and `[::1]` with any port. Trailing slashes are stripped. `.env.example` now documents that its localhost default is dev-only and must be overridden in Vercel. **Verified** with `npm run typecheck && npm run lint`, then a production build with `NEXT_PUBLIC_SITE_URL=http://localhost:3000` deliberately still set: 0 `localhost` occurrences in prerendered HTML, sitemap, robots and llms.txt; 84 references to the correct host (72 sitemap, 10 llms.txt, 2 robots). Note the entity `@id`s now read `https://mountain-fauna-lover.vercel.app/#person` — correct but still a fork of the canonical `https://simo-hue.github.io/#person`; consolidating that is SAT-01, now unblocked.

- [2026-12-13 08:23 CET]: Cinematic rendering and background media performance
  - *Details*: The home and section headers pause their looping decorations when scrolled away or when the tab is hidden. The identity and collaboration sections do the same for fog. Scenes resume within 96 px of the viewport, keeping their animation position. The wireframe and its soft shadow now move as one layer.
  - *Tech Notes*: `useSceneActive` tracks intersection and tab visibility. `AmbientVideo` attaches the MP4 source only when the scene can play, respecting the intro and hero breakpoints and live motion preferences. Each `BrandMark` supplies its rendered size to the image optimizer. The changes use existing browser APIs and project dependencies.
  - *Verification*: Local production Chrome traces recorded 197 render passes for 66 desktop hero frames before the change and 128 for 66 afterward. At the footer, running CSS animations fell from 36 to 2, and all 32 desktop hero animations resumed on return. The 390 px and reduced-motion layouts requested zero background MP4s, down from two. The 56 px navigation logo transfer on the desktop gear page fell from 44,220 bytes to 992 bytes. Desktop scrolling measured 16.8 ms at the 95th percentile in both builds. Verified the production build, typecheck, lint, fixed-frame hero comparison, contextual cursor, tablet intro, mobile navigation, subpage snow and video modal controls.

- [2026-12-13 08:43 CET]: Faster localized navigation and repeat homepage visits
  - *Details*: All 20 English and Italian pages are generated at build time. The first-visit logo animation and skip transition still play. Returning to the homepage in the same session dismisses the completed intro immediately. Interactive components receive only the translations they use. The bio link page also avoids downloading the alpine hero background and the editorial font.
  - *Tech Notes*: The root layout now resides under `[locale]` and reads the language from the route. The shared document and metadata also power the branded 404 through Next.js’s experimental `globalNotFound` option. The contact API continues to handle requests dynamically. Hero components own the background preload, and the browser loads Cormorant Garamond when the page uses it.
  - *Verification*: Compared the previous and current local production builds using 25 warm requests per sampled route. Median time to first byte fell from 7.92 to 1.58 ms on the English homepage, 7.72 to 1.56 ms on the Italian homepage, 6.60 to 1.25 ms on English gear, and 6.76 to 1.38 ms on Italian videos. In three Chrome navigations back to the homepage, the overlay dropped from 905–938 ms to 1–3 ms. English bio page HTML fell from 59,743 to 36,418 bytes before compression, with a further 181,118 bytes of unused font and image downloads eliminated. All 20 pages served cache hits. Page text, language, metadata, structured data and status codes matched the baseline on those pages and both tested 404s. Build, lint, typecheck, desktop and tablet navigation, fixed-frame hero comparison, localized form validation, video modal, locale redirects and contact API validation passed.

- [2026-12-13 13:30 CET]: Mobile navigation responsiveness and bilingual search discovery
  - *Details*: Mobile and tablet menu links start the existing 650 ms exit on navigation intent. Route loading and the exit animation now overlap. The original pathname listener still handles history navigation. Small-screen and reduced-motion visitors avoid fetching the invisible intro poster. Video archive thumbnails use the actual grid widths.
  - *Tech Notes*: next-intl’s automatic alternate-link response header was disabled because its language-neutral fallback conflicted with the Italian fallback in HTML and the sitemap. Search titles and descriptions now reflect the existing field content in both languages. The machine-readable page guide lists all seven primary destinations in both languages. Founder references use the same Person identifier as the founder’s own website. The sitemap revision reflects these structured-data updates.
  - *Video archive*: Verified YouTube publication timestamps, durations and thumbnail availability for seven distinct films. The server reads publication facts by YouTube ID. Both localized archives link the verified list to its page and identify the watch and embed URLs separately. Removed the watch-page URL from the media-file field and the blanket Val di Rabbi filming-location claim. All nine cards still render. Two cards link to the same unrelated off-road film and are excluded from structured data pending the owner’s intended URLs.
  - *Performance verification*: Three paired cold Chrome journeys per build on a 390 px touch viewport, using 4× CPU slowdown, 120 ms latency and 4 Mbps down. Median tap to menu response fell from 359 to 15 ms. Median tap to the fully uncovered videos page fell from 1,033 to 690 ms, while destination rendering was 346 and 348 ms. The invisible poster transfer fell from 34,284 bytes to zero. Scroll frame p95 remained within 16.7–16.8 ms. Confirmed video opening, back navigation, same-route menu dismissal and body scroll unlock.
  - *UI and discovery verification*: Rendered body text matched the baseline on all 20 pages. Reduced-motion gear-page screenshots were pixel-identical at 390, 820 and 1440 px. Verified responsive video playback on resize and motion preference changes, and compared first visit, scrolling, video opening and back navigation on phone, tablet and desktop Chrome profiles. Checked canonical URLs, language alternates, sitemap and founder identity on all 18 indexable routes. Verified the two bio pages’ noindex directives and bilingual archive markup. Production build, typecheck, lint and localized interaction checks passed. No dependencies or environment variables added.

- [2026-12-13 14:38 CET]: Corrected the Defender and injured stag archive cards
  - *Details*: The middle-right wildlife card now features the injured stag filmed during the rut in Trentino, with its own YouTube thumbnail. The middle-left card features the Defender 90 off-road test drive in Val Pusteria. Both have updated Italian and English titles and descriptions. This resolves the earlier request for the two film destinations.
  - *Tech Notes*: The stag uses YouTube ID `gH-td9V9ALw` and the Defender keeps `wQrx2422wD8` with an off-road category. Both films now have verified publication timestamps and durations in archive structured data. Browser checks on the local production build verified both card positions, thumbnail decoding, modal copy, player URLs, YouTube links and nine unique film records per locale. Build, lint and typecheck passed.
