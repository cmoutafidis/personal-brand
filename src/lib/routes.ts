import type {MetadataRoute} from 'next';
import {LIVE_PROJECTS} from '@/data/projects';

// The route list the sitemap is generated from, moved here from src/app/sitemap.ts on 2026-10-08
// (F17 of offer-os gtm/followups-and-search) so a page can read its own lastmod. The sheet-to-app
// pages print it as their visible "Updated" date and emit it as `dateModified`, so the sitemap,
// the page and the JSON-LD state one date.

// The eight /offers/* routes were Google Ads landing pages until Ads was dropped on 2026-09-01;
// organic search is now the whole route to them, which is why they stopped being orphans that day.
// They are absent from the footer and QuickLinks, and the navbar links one of them, sheet-to-app
// (2026-10-08, F16, F-D132). They are linked from the BODY of their parent service page, from each
// other, and (the two website offers) from the audit page and the homepage. The whole graph is
// src/data/offerLinks.ts. They belong here anyway: a
// page that is indexable but missing from the sitemap is a page you are half publishing. Priority
// sits below the audit page. Since 2026-09-30 (G20, D5) the homepage leads with the sheet-to-app
// offer, links /offers/sheet-to-app in its body, and the audit page sells the audit.
// ⚠️ lastmod IS HAND-MAINTAINED PER ROUTE. Bump the ONE line you actually changed.
//
// Until 2026-09-01 this file computed `const now = new Date()` and stamped it on all 34 entries,
// so every URL claimed to have changed at the same instant, and again on the very next deploy,
// whether or not a word had moved. Google uses lastmod only when it is "consistently and
// verifiably accurate"; a sitemap that reports 34 simultaneous changes per deploy is how the
// field gets ignored for the whole site. That matters here specifically: five URLs sit in
// "discovered - currently not indexed", which is the bucket for pages Google knows about from
// the sitemap and has not judged worth fetching, and an untrustworthy lastmod removes the one
// signal that would change its mind.
//
// The seed dates below are the real last content change, read from git rather than guessed.
// The page content lives in components, so the date is the component's, not the route
// file's: the homepage and the audit page both move with 73ec38d (2026-08-30), not with their
// own page.tsx.
// 2026-10-29 (offer-os gtm/seo-plan-2026-10 D4, CONT-3): the twelve offer, audit and service routes that gained the
// "Work we have done" block or, on sheet-to-app, the on-site case study links. The rows' own older notes below
// date their earlier changes. Set these to the deploy date if the deploy lands on a later day.
// 2026-12-02 (offer-os gtm/smb-go-to-2026-12 D166, G12 deploy prep): every G7 row dated 2026-11-30 below moved to
// 2026-12-02, with the two project rows in src/data/projects.ts and the six G7 blog posts' updatedAt. Move them again
// if the pull request is merged on a later day. 2026-12-28: moved again, with the change to the standard offer terms.
export const ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; lastmod: string }[] = [
  // 2026-09-30 (G20): both homepages became the sheet-to-app hook. Deployed 2026-10-04, so lastmod is that date.
  // 2026-10-23 (offer-os gtm/broad-home-2026-10 BR-G08): both homepages became the broad home, deployed that day.
  // 2026-10-26 (BR-G25): the client strip shows the cleared logos, and the review card left both homepages (his
  // answer that day).
  // 2026-11-30 (offer-os gtm/smb-go-to-2026-12 G7, D61): "Ways to start" is the new entry offer, process automation
  // and website + SEO, and the AI agents card links the new offer. Set the changed rows to the deploy date if the
  // deploy lands on a later day.
  {path: '', priority: 1.0, changeFrequency: 'weekly', lastmod: '2026-12-28'},
  // 2026-09-30 (G19): /business-process-audit gained its body link to sheet-to-app, and
  // software-prototype's sibling link now points there. /offers/app-prototype is retired and
  // redirects to /offers/sheet-to-app (next.config.ts), so its row is gone. Set the sheet-to-app
  // lastmod to the deploy date if the deploy lands on a later day.
  // 2026-11-30 (G7, D61): its after-form block links the new entry offer and website-seo alone.
  {path: '/business-process-audit', priority: 0.9, changeFrequency: 'weekly', lastmod: '2026-12-28'},
  // 2026-11-30 (offer-os gtm/smb-go-to-2026-12 G7, D59, D60): the Greek entry offer, which replaces the retired
  // sheet-to-app, software-prototype, ai-prototype, ai-development-sprint and ai-agent rows (D34; their URLs
  // redirect here, D62, and website-google-ads to website-seo). Set lastmod to the deploy date if it lands later.
  {path: '/offers/replace-old-software', priority: 0.7, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  // 2026-10-20 (offer-os gtm/geo-retrieval-2026-10 G06): titles and H1s of seven workbook offers, the three
  // service H1s and the services page H1 now name the service in the buyer's words.
  // 2026-11-30 (G7): process-automation's sibling is the new offer, and website-seo lost its sibling (D62).
  {path: '/offers/process-automation', priority: 0.7, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  {path: '/offers/website-seo', priority: 0.7, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  // 2026-10-18 (offer-os gtm/atlas/DECISIONS.md): Atlas, the apply-only top tier. Linked from the
  // navbar, QuickLinks, both homepages and every form's thank-you line (AT-D8, AT-D9). Set lastmod
  // to the deploy date if the deploy lands on a later day.
  // 2026-11-30 (G7, D34): the form's not-ready link no longer names Sheet-to-App.
  {path: '/offers/atlas', priority: 0.7, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  // 2026-10-22 (offer-os gtm/broad-home-2026-10 BR-G06): the old project cards left /portfolio, which now links
  // /projects. BR-G07: its titles and the six categories. Set it to the deploy date with the project rows if
  // BR-G08 lands later.
  // 2026-11-30 (G7, D61): its one prose offer link goes to the new entry offer.
  {path: '/portfolio', priority: 0.8, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  // 2026-10-08 (F16, F-D130): the about page, for a lead who checks who sent the email.
  // 2026-10-22 (offer-os gtm/broad-home-2026-10 BR-G07): About and Contact made broad. Deployed 2026-10-23
  // (BR-G08), so lastmod is that date.
  // 2026-11-30 (G7, D61): About's one offer link and the two service pages' offer blocks changed.
  {path: '/about', priority: 0.6, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  {path: '/services/custom-software-development-greece', priority: 0.8, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  {path: '/services/data-analysis-greece', priority: 0.8, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  // 2026-11-30 (G7, legacy-replacement QA round 7): the retired prototype/sprint sentences left howPriced and the FAQ.
  {path: '/services/snowflake-consulting-greece', priority: 0.8, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  // 2026-10-21 (offer-os gtm/seo-loop-2026-10 S14): the spreadsheet check, linked from QuickLinks and
  // from a cta block in the two niche posts (SL-D63). Set lastmod to the deploy date if it lands later.
  // 2026-11-30 (G7, D61): its offer link goes to the new entry offer.
  {path: '/tools/spreadsheet-check', priority: 0.7, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  // 2026-10-22 (offer-os gtm/broad-home-2026-10 BR-G06): the projects index and one route per project, from
  // src/data/projects.ts, each with that project's own lastmod. Set the dates to the deploy date if BR-G08 lands
  // later.
  // 2026-10-26 (BR-G25): the index gains Hapimag (part BR-G28); Seaflows gains its screenshot (part BR-G26).
  // 2026-12-28: PAP Center's card line (delivered, in daily use).
  {path: '/projects', priority: 0.7, changeFrequency: 'monthly', lastmod: '2026-12-28'},
  ...LIVE_PROJECTS.map((p) => ({path: `/projects/${p.slug}`, priority: 0.6, changeFrequency: 'monthly' as const, lastmod: p.lastmod})),
  {path: '/contact', priority: 0.7, changeFrequency: 'monthly', lastmod: '2026-10-23'},
  {path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly', lastmod: '2026-12-11'},
  {path: '/legal', priority: 0.3, changeFrequency: 'yearly', lastmod: '2026-08-15'},
];

/** The sitemap lastmod of a route path such as '/offers/replace-old-software'. A path missing from ROUTES is a build error. */
export function routeLastmod(path: string): string {
  const route = ROUTES.find((r) => r.path === path);
  if (!route) throw new Error(`routeLastmod: ${path} is not in ROUTES`);
  return route.lastmod;
}
