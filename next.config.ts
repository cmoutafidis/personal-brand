import type { NextConfig } from "next";

// Every public route lives under /en or /el. A URL without the prefix — from a business card, an
// email signature, or an ad whose destination lost it — used to hard-404. Only "/" was handled.
const LOCALELESS = [
  'business-process-audit',
  'portfolio',
  'contact',
  // 2026-10-08 (F16, F-D130): a lead who checks the sender may type fijisolutions.net/about.
  'about',
  'legal',
  'privacy-policy',
  'services/custom-software-development-greece',
  'services/data-analysis-greece',
  'services/snowflake-consulting-greece',
  // The eight offer pages shipped 2026-08-31 (as paid-ad destinations; Ads was dropped 2026-09-01
  // and they are organic targets now). They were missing from this list, so the exact failure the
  // comment above describes — "a destination that lost its prefix" — was live on them:
  // /offers/ai-agent hard-404'd while /en/offers/ai-agent served.
  // 2026-09-30 (G19): offers/app-prototype left this list when it retired (offer-os PLAN.md D51);
  // its three URLs redirect to sheet-to-app below, each in one hop. offers/sheet-to-app joined.
  // 2026-11-30 (offer-os gtm/smb-go-to-2026-12 D34, D62): the six retired offers left this list, so a locale-less
  // URL of one goes straight to its replacement in one hop (RETIRED_OFFERS below), never through its dead /en page.
  // offers/replace-old-software joined.
  'offers/replace-old-software',
  'offers/process-automation',
  'offers/website-seo',
  // 2026-10-18: Atlas (offer-os gtm/atlas/DECISIONS.md AT-D8).
  'offers/atlas',
  // 2026-10-21: the spreadsheet check (offer-os gtm/seo-loop-2026-10 S14).
  'tools/spreadsheet-check',
  // 2026-10-22: the projects index and every project page (offer-os gtm/broad-home-2026-10 BR-G06). One
  // pattern covers each slug, so a new project needs no line here.
  'projects',
  'projects/:slug',
  // 2026-10-28 (offer-os gtm/seo-plan-2026-10 C1, TECH-3): the blog index; it went to /el/blog until blogData.en had posts.
  'blog',
];

// 2026-10-28 (offer-os gtm/seo-plan-2026-10 C4, PERF-7): files in public/ were served with max-age=0, so a repeat
// visitor revalidated the logo, badge and client logos on every page. These get a week in the browser and a day
// of stale-while-revalidate. A file that changes gets a new name, as the badge did, or waits out the week.
// Hashed /_next/static files already get a year from Next. Keep this list in step with public/.
const STATIC_CACHE = 'public, max-age=604800, stale-while-revalidate=86400';
const STATIC_PATHS = [
  '/clients/:path*',
  '/screenshots/:path*',
  '/og/:path*',
  '/fiji-solutions-logo.webp',
  '/fiji_solutions.png',
  '/fijisolutions.png',
  '/snowflake-select-partner-badge.svg',
  '/charis-moutafidis.jpg',
  '/favicon.png',
];

// 2026-10-28 (offer-os gtm/seo-plan-2026-10 C5, TECH-6): three security headers on every response. No
// Content-Security-Policy: the chat widget loads from unpkg.com and calls Vapi, GA4 and the Meta pixel load
// on consent, and a CSP that misses one host breaks it silently. SAMEORIGIN, not DENY, so the site can still
// frame its own pages.
const SECURITY_HEADERS = [
  {key: 'X-Content-Type-Options', value: 'nosniff'},
  {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
  {key: 'X-Frame-Options', value: 'SAMEORIGIN'},
];

// 2026-11-30 (offer-os gtm/smb-go-to-2026-12 DECISIONS.md D34, D62, goal G7): six Fiji offers retired, with
// their routes and data files deleted. Five go to the new Greek entry offer, /offers/replace-old-software;
// website-google-ads goes to /offers/website-seo, the website offer that still exists (D62). Each URL goes to its
// own locale's page in one hop, and the locale-less variant to the English page, as app-prototype's did (G19).
// These ship in the same change as the new page, so they go live only when it does (D34, D63).
// Written out one source per line, both locales and the locale-less path, so a grep finds each one.
const RETIRED_OFFERS: {source: string; destination: string; permanent: true}[] = [
  {source: '/el/offers/sheet-to-app', destination: '/el/offers/replace-old-software', permanent: true},
  {source: '/en/offers/sheet-to-app', destination: '/en/offers/replace-old-software', permanent: true},
  {source: '/offers/sheet-to-app', destination: '/en/offers/replace-old-software', permanent: true},
  {source: '/el/offers/software-prototype', destination: '/el/offers/replace-old-software', permanent: true},
  {source: '/en/offers/software-prototype', destination: '/en/offers/replace-old-software', permanent: true},
  {source: '/offers/software-prototype', destination: '/en/offers/replace-old-software', permanent: true},
  {source: '/el/offers/ai-prototype', destination: '/el/offers/replace-old-software', permanent: true},
  {source: '/en/offers/ai-prototype', destination: '/en/offers/replace-old-software', permanent: true},
  {source: '/offers/ai-prototype', destination: '/en/offers/replace-old-software', permanent: true},
  {source: '/el/offers/ai-development-sprint', destination: '/el/offers/replace-old-software', permanent: true},
  {source: '/en/offers/ai-development-sprint', destination: '/en/offers/replace-old-software', permanent: true},
  {source: '/offers/ai-development-sprint', destination: '/en/offers/replace-old-software', permanent: true},
  {source: '/el/offers/ai-agent', destination: '/el/offers/replace-old-software', permanent: true},
  {source: '/en/offers/ai-agent', destination: '/en/offers/replace-old-software', permanent: true},
  {source: '/offers/ai-agent', destination: '/en/offers/replace-old-software', permanent: true},
  // D62: the website seeker lands on the website offer that still exists.
  {source: '/el/offers/website-google-ads', destination: '/el/offers/website-seo', permanent: true},
  {source: '/en/offers/website-google-ads', destination: '/en/offers/website-seo', permanent: true},
  {source: '/offers/website-google-ads', destination: '/en/offers/website-seo', permanent: true},
];

const nextConfig: NextConfig = {
  // TECH-2 (C5, 2026-10-28): a URL that matches no route rendered Next's bare default 404, because both root
  // layouts sit in route groups and (en)/not-found.tsx only serves notFound() calls inside (en). This
  // renders src/app/global-not-found.tsx for those URLs instead.
  experimental: {globalNotFound: true},
  // PERF-7: AVIF first where the browser takes it, and optimised images kept 31 days instead of 60 seconds.
  images: {formats: ['image/avif', 'image/webp'], minimumCacheTTL: 2678400},
  async headers() {
    return [
      {source: '/:path*', headers: SECURITY_HEADERS},
      ...STATIC_PATHS.map((source) => ({source, headers: [{key: 'Cache-Control', value: STATIC_CACHE}]})),
    ];
  },
  async redirects() {
    return [
      {source: '/', destination: '/en', permanent: true},
      // C4, IMG-8 (2026-10-28): the badge was renamed to a lowercase, hyphenated name.
      {source: '/Services_Partner_Badge_Select.svg', destination: '/snowflake-select-partner-badge.svg', permanent: true},
      // ~~The one locale-less path that does NOT go to /en.~~ 2026-10-28 (offer-os gtm/seo-plan-2026-10 C1, TECH-3):
      // blogData.en has had posts since 2026-10-12, so /blog moved into LOCALELESS and goes to /en/blog like every
      // other locale-less path.
      // Retired blog URLs with crawl history (C1, TECH-8): each goes to its closest live page in one hop.
      {
        source: '/el/blog/i-epichirisi-sou-chanei-pelates-choris-google-prototipa',
        destination: '/el/blog/giati-den-emfanizetai-i-istoselida-sto-google',
        permanent: true,
      },
      {source: '/el/blog/auto-sou-kostizei-perissotera-xrimata-apo-osa-nomizeis', destination: '/el/blog', permanent: true},
      {source: '/en/blog/this-is-costing-you-more-money-than-you-think', destination: '/en/blog', permanent: true},
      {
        source: '/en/blog/your-business-is-losing-customers-without-google-visibility',
        destination: '/en/blog',
        permanent: true,
      },
      // The retired App Prototype (offer-os PLAN.md D51, 2026-09-27; shipped with G19). Its page
      // promised a two-week app on its own terms, which the 7-day sheet-to-app offer replaces.
      // Each URL goes to its locale's sheet-to-app page in one hop.
      // 2026-11-30 (offer-os gtm/smb-go-to-2026-12 D34, G7): sheet-to-app is retired too, so these point straight at
      // ~~/offers/sheet-to-app~~ /offers/replace-old-software, still one hop, never a chain.
      {source: '/en/offers/app-prototype', destination: '/en/offers/replace-old-software', permanent: true},
      {source: '/el/offers/app-prototype', destination: '/el/offers/replace-old-software', permanent: true},
      {source: '/offers/app-prototype', destination: '/en/offers/replace-old-software', permanent: true},
      ...RETIRED_OFFERS,
      ...LOCALELESS.map((path) => ({
        source: `/${path}`,
        destination: `/en/${path}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
