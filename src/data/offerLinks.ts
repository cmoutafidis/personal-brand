import type {Offer} from '@/components/OfferLanding';
import type {Language} from '@/types/language';

import replaceOldSoftware from '@/data/offers/replace-old-software';
import processAutomation from '@/data/offers/process-automation';
import websiteSeo from '@/data/offers/website-seo';

// ⚠️ 2026-11-30 (offer-os gtm/smb-go-to-2026-12, DECISIONS.md D34, D61, D62, goal G7): SIX OFFERS RETIRED, ONE
// ADDED. sheet-to-app, software-prototype, ai-prototype, ai-development-sprint, ai-agent and website-google-ads left
// this graph; their routes and data files are deleted and their URLs redirect (next.config.ts): the first five to
// /offers/replace-old-software, website-google-ads to /offers/website-seo. Every site link to the six was re-pointed
// the same day (D61). The graph is now three offers: replace-old-software, process-automation and website-seo.
// Comments below that name the six are history, kept for the record; the code is the graph.
//
// The internal link graph for the ~~eight~~ (three since 2026-11-30) /offers/* pages, in ONE file, because the rule it
// implements is a rule about the whole graph, and a rule about the whole graph cannot be checked
// if it is scattered across nine components.
//
// WHY THESE LINKS EXIST NOW AND DID NOT ON 2026-08-31. The offer pages were built as Google Ads
// destinations, one campaign per page. Orphaning them was deliberate and it was right at the time:
// nothing linking to them was what kept eight more pages from becoming the service list this site
// deleted on 2026-08-15, and it cost nothing, because a paid click does not care about internal
// links. Google Ads was DROPPED on 2026-09-01 and organic search is now the entire strategy. The
// premise died with it: an orphan is no longer a page that arrives by ad, it is a page that cannot
// rank. fijisolutions.net ranked for zero keywords that day. Charis approved the change. See
// CLAUDE.md.
//
// ⛔ THE RULE THAT REPLACED IT. An offer may be linked from the BODY of a page, in prose, and from
// other offer pages — and from NOWHERE ELSE. Never the navbar, never the footer, never QuickLinks,
// never /portfolio (which renders the Services grid, six cards since 2026-10-22, and is this site's one hub). Eight
// offers in a menu, a footer list or a hub grid IS the service list, whatever the offers are called.
// 2026-10-08 (F16, offer-os gtm/followups-and-search/PLAN.md F-D132, F-D133): two exceptions, both to
// sheet-to-app only: the navbar's second link (Navbar.tsx) and one prose link on /portfolio
// (PortfolioOfferLink.tsx). Neither goes through this file. See CLAUDE.md.
// 2026-10-22 (offer-os gtm/broad-home-2026-10, the broad home decided 2026-10-21, BR-D3 and BR-D5): the
// navbar link to sheet-to-app is gone (BR-G04). Both homepages now link offers from two body sections, the
// "What we build" cards (src/data/services.ts) and the "Ways to start" row (HOME_START below). /portfolio
// renders the six categories of services.ts with service page links only (BR-G07), plus the one
// PortfolioOfferLink.
// 2026-10-18 (offer-os gtm/atlas/DECISIONS.md AT-D8): /offers/atlas is linked from the navbar and
// QuickLinks and is deliberately NOT in this graph: it is never linked from inside another offer's
// page, and its own page links to no other offer. See CLAUDE.md.
//
// ⛔ ONE PARENT PER OFFER. OFFERS_BY_SERVICE is a TREE, not a mesh: every offer appears in at most
// one array. snowflake-consulting-greece carries ZERO offers on purpose — no offer is an honest
// fixed-scope way to buy Snowflake work, and an invented link is a service list starting.
//
// ⛔ ANCHOR TEXT IS NEVER WRITTEN IN THIS FILE. It is `offer.copy[lang].eyebrow` — the destination
// page's own exact primary keyword (OfferLanding.tsx, the LOAD-BEARING comment above the eyebrow).
// A link and its destination therefore cannot drift, and no link on this site says "learn more".
//
// KEYS ARE LITERAL UNIONS, NOT string. tsconfig does not set noUncheckedIndexedAccess, so a
// `Record<string, X>` lookup types as X even when the key is missing — and OfferLanding is
// prerendered for all sixteen routes, so a missing key is a build-time crash, not a runtime
// nicety. With the unions below, a typo, a leading slash or a forgotten offer is a compile error.

/**
 * What the graph needs from an offer: its route and its anchor text. ~~The seven workbook offers are
 * `Offer`s rendered by OfferLanding; /offers/sheet-to-app (added 2026-09-30, G19) has its own
 * layout, SheetToAppLanding, and carries the same two fields, so both fit here.~~ Since 2026-11-30 (D34):
 * process-automation and website-seo are `Offer`s rendered by OfferLanding; /offers/replace-old-software has its
 * own layout, ReplaceOldSoftwareLanding, and carries the same two fields, so both fit here.
 */
export type LinkedOffer = {slug: string; copy: Record<Language, {eyebrow: string}>};

export type ServiceSlug =
  | 'services/custom-software-development-greece'
  | 'services/data-analysis-greece'
  | 'services/snowflake-consulting-greece';

// 2026-11-30 (D34): sheet-to-app, software-prototype, ai-prototype, ai-agent, ai-development-sprint and
// website-google-ads left the union with their pages; replace-old-software joined.
export type OfferSlug =
  | 'offers/replace-old-software'
  | 'offers/process-automation'
  | 'offers/website-seo';

/** Anchor text for a link TO a service page: that page's own target phrase, per locale. */
export const SERVICE_LABEL: Record<ServiceSlug, Record<Language, string>> = {
  'services/custom-software-development-greece': {
    en: 'Custom software development in Greece',
    el: 'Εξατομικευμένο λογισμικό στην Ελλάδα'
  },
  'services/data-analysis-greece': {
    en: 'Data analysis in Greece',
    el: 'Ανάλυση δεδομένων στην Ελλάδα'
  },
  'services/snowflake-consulting-greece': {
    en: 'Snowflake consulting in Greece',
    el: 'Snowflake στην Ελλάδα'
  }
};

/**
 * Which offers are fixed-scope ways to buy which service. Each pairing is justified by a line
 * already on the service page, not by a category name:
 *
 *  custom-software-development-greece — H1 "The work your team repeats every week, done by
 *  software" is process-automation's headline; outcome card "Approvals that leave the inbox" is
 *  ai-agent's problem section; "Internal tools built around your process" is what
 *  software-prototype and sheet-to-app let you see before commissioning it (sheet-to-app also
 *  answers the card "Your shop, your accounting system and your spreadsheet stop being three
 *  places the same order gets typed"); and ai-development-sprint is one fixed release of exactly
 *  that kind of build.
 *  2026-09-30 (G19; offer-os gtm/sheet-to-app-rollout/PLAN.md D51): sheet-to-app took the slot of
 *  the retired app-prototype, whose routes now redirect to it (next.config.ts).
 *
 *  data-analysis-greece — ai-prototype is the only offer whose subhead says "on your data" and
 *  measures itself against what that work costs today, which is this page's whole argument.
 *
 *  snowflake-consulting-greece — nothing. An earlier draft put ai-development-sprint here and the
 *  review refuted it: a software-release sprint is not a way to buy Snowflake implementation,
 *  migration or cost tuning. The tree tolerates an empty branch; a padded one is the catalogue.
 *
 *  2026-11-30 (offer-os gtm/smb-go-to-2026-12 D34, D61; 02-architecture.md of
 *  offers/fiji-solutions--legacy-replacement): custom-software-development-greece now carries process-automation and
 *  replace-old-software, the new offer's one parent ("Internal tools built around your process" is exactly what it
 *  builds). data-analysis-greece is EMPTY since the same day: its one offer, ai-prototype, retired, and
 *  replace-old-software is not an honest fixed-scope way to buy data analysis; making it a second parent would break
 *  the one-parent rule above. The snowflake branch is the precedent. Open for Charis: a prose in-edge there instead.
 */
export const OFFERS_BY_SERVICE: Record<ServiceSlug, LinkedOffer[]> = {
  'services/custom-software-development-greece': [processAutomation, replaceOldSoftware],
  'services/data-analysis-greece': [],
  'services/snowflake-consulting-greece': []
};

/**
 * The reverse edge, offer → its one parent service page. `Partial` on purpose: website-seo ~~and
 * website-google-ads~~ (retired 2026-11-30) has NO parent — this site has no website service page, and adding one is a
 * decision about what Fiji sells, not a linking decision. TypeScript therefore types every lookup
 * as `ServiceSlug | undefined`, which forces the `{parent && …}` guard in OfferLanding.
 */
export const PARENT_SERVICE: Partial<Record<OfferSlug, ServiceSlug>> = {
  'offers/process-automation': 'services/custom-software-development-greece',
  'offers/replace-old-software': 'services/custom-software-development-greece'
};

/**
 * One sibling per offer, and every pairing is reciprocal, so each pair is a real pair and not a
 * chain that dead-ends. website-seo and website-google-ads were already declared siblings in prose
 * at the top of website-seo.ts; this makes that navigable.
 * 2026-09-30 (G19): sheet-to-app took the retired app-prototype's place in the software-prototype
 * pair, so the pairing stays reciprocal with eight offers.
 * 2026-11-30 (D34, D61, D62): three offers, one pair. process-automation and replace-old-software are siblings
 * (process-automation's sibling was ai-agent). website-seo has NO sibling: its pair, website-google-ads, retired and
 * redirects to it. `Partial` since that day, which forces the `{sibling && …}` guard in both layouts.
 */
export const SIBLING_OFFER: Partial<Record<OfferSlug, LinkedOffer>> = {
  'offers/process-automation': replaceOldSoftware,
  'offers/replace-old-software': processAutomation
};

/**
 * The two offers with no parent service page, and, measured 2026-09-01, the only two with real
 * Greek search demand behind them: κατασκευή ιστοσελίδων 2,900/mo and προώθηση ιστοσελίδων, both
 * LOW competition, plus κατασκευή ιστοσελίδων θεσσαλονίκη ~480 with one ~320 variant group.
 * ⚠️ CORRECTED 2026-09-06: this used to read "480 (+~640 in variants)". Correction C in
 * keyword-research-2026-09-01.md withdrew the sum, because the two spellings return identical
 * twelve month curves and were one keyword counted twice. This repo's own CLAUDE.md already says
 * so, in those words, and the source files never inherited it.
 * ⚠️ CORRECTED 2026-09-06. This used to quote προώθηση ιστοσελίδων at 1,600/mo. THAT NUMBER IS
 * WITHDRAWN and `blogs.ts` has said so since 2026-09-02. 1,600 is a twelve month average and the
 * average is the artifact: the months read 210 390 260 320 210 210 170 260 390 1000 5400 9900, flat
 * for ten months and then vertical in May to July 2026. Quote the trajectory, never the average.
 * The term is stronger than this file claimed, so the exception below is better justified than it
 * looked. Corrections A/B/C in offer-os/gtm/keyword-research-2026-09-01.md.
 * Every automation and AI phrase the other six chase is below Google's reporting floor in Greek.
 * Source: offer-os/gtm/keyword-research-2026-09-01.md.
 *
 * THIS IS AN EXCEPTION AND IT IS RECORDED AS ONE. They are linked from the body of
 * /business-process-audit (after the form) and from the homepage's Local section — neither page
 * is "the service they are a way to buy", because no such page exists. The honest fix is a
 * website service page; that is Charis's decision about what Fiji sells, and until he makes it
 * these two in-edges are what keeps the two highest-demand pages on the site from being orphans.
 */
// 2026-11-30 (D62): website-google-ads retired and redirects to website-seo, so the block links one offer.
export const WEBSITE_OFFERS: Offer[] = [websiteSeo];

/**
 * The offer the audit page links for a reader whose work runs through one shared spreadsheet.
 * Added 2026-09-30 in G19: offer.yaml `seo.internal_links_from` of sheet-to-app names
 * /business-process-audit in both locales, body links only. Like the website block, it renders
 * AFTER the audit form, so the audit stays the page's one conversion. Its parent is still
 * custom-software-development-greece; this is an in-edge from a page body and adds no parent.
 */
// 2026-11-30 (D61): re-pointed from the retired sheet-to-app to replace-old-software, whose S06 names the same
// work («σε Excel, σε σημειώσεις και σε μηνύματα»). Still an in-edge from a page body, so it adds no parent.
export const SPREADSHEET_OFFERS: LinkedOffer[] = [replaceOldSoftware];

/**
 * One line per offer: what you get, and when. The "when" is always anchored to the kickoff
 * meeting, never to first contact — the rule the offer pages themselves keep (CLAUDE.md rule 6).
 * No price, no percentage, no results claim: the guarantee is stated on the offer page with its
 * remedy attached, and a fragment of it here would be a claim with the remedy stripped off.
 *
 * Greek: «εναρκτήρια συνάντηση» for the kickoff (the natural Greek, already used by
 * process-automation.ts), «ιστοσελίδα» never «site», U+2019 for every apostrophe.
 *
 * 2026-09-30 (G19): sheet-to-app has no kickoff workshop. Its 7 days are anchored to the audit
 * call («την πρώτη κλήση»), so its line says that instead. Both of its lines are copied verbatim
 * from its 03-copy.md (en: CTA block 2; el: CTA block 1), so the blurb and the page say the same.
 */
export const OFFER_BLURB: Record<OfferSlug, Record<Language, string>> = {
  // 2026-11-30 (D34): the new offer's S19 heading, verbatim from offer-os
  // offers/fiji-solutions--legacy-replacement/03-copy.md, per locale: what you get, and when, with the anchor.
  // Re-synced the same day after D65: ~~"live within about a month of the build starting"~~ / ~~«σε λειτουργία μέσα
  // σε περίπου έναν μήνα»~~ became "the first version live within 1 month of the build starting". Since 2026-12-28 the
  // terms of the PDF the Meta leads get: a free demo, and the first working version within one week of the start.
  'offers/replace-old-software': {
    en: 'Your own program in place of the old one. You see your demo free, and the first working version, with the core of your process, is ready within one week of the start.',
    el: 'Ένα δικό σου πρόγραμμα στη θέση του παλιού. Βλέπεις δωρεάν το demo σου, και η πρώτη λειτουργική έκδοση, με τον πυρήνα της διαδικασίας σου, είναι έτοιμη μέσα σε μία εβδομάδα από την έναρξη.'
  },
  'offers/process-automation': {
    en: 'One process you name, mapped, automated and handed over working, two weeks from the kickoff workshop.',
    el: 'Μία διαδικασία που τη διαλέγεις εσύ: χαρτογραφημένη, αυτοματοποιημένη και παραδομένη να δουλεύει, δύο εβδομάδες από την εναρκτήρια συνάντηση.'
  },
  'offers/website-seo': {
    en: 'The site rebuilt or optimised, the SEO done and the Google Business Profile sorted, three weeks from the kickoff workshop.',
    el: 'Η ιστοσελίδα ξαναχτισμένη ή βελτιστοποιημένη, η προώθησή της στην αναζήτηση και το Google Business Profile τακτοποιημένο, τρεις εβδομάδες από την εναρκτήρια συνάντηση.'
  }
  // Removed 2026-11-30 with their offers (D34): ai-agent, software-prototype, sheet-to-app, ai-prototype,
  // ai-development-sprint and website-google-ads. Their lines are in git history.
};

/**
 * The "Ways to start" row of both homepages, in its order. Added 2026-10-22 (offer-os
 * gtm/broad-home-2026-10 BR-G05, PLAN.md §4.3, decision BR-D3). Five offers, each one way to start;
 * process-automation, ai-agent and website-seo are linked from the "What we build" cards instead
 * (src/data/services.ts), and Atlas keeps its own band. The link text is the eyebrow, as everywhere in
 * this graph; the card heading and line live in src/data/home.ts, keyed on these slugs.
 */
// 2026-11-30 (offer-os gtm/smb-go-to-2026-12 D61): the row shrinks from five to three: the new offer, process
// automation and website + SEO, in that order. All three offers of the graph are on it, so it is every offer.
export type HomeStartSlug = OfferSlug;

export const HOME_START: readonly {slug: HomeStartSlug; offer: LinkedOffer}[] = [
  {slug: 'offers/replace-old-software', offer: replaceOldSoftware},
  {slug: 'offers/process-automation', offer: processAutomation},
  {slug: 'offers/website-seo', offer: websiteSeo}
];

/** The offer each slug names, for a link built from an OfferSlug alone (the "What we build" cards). */
export const OFFER_BY_SLUG: Record<OfferSlug, LinkedOffer> = {
  'offers/replace-old-software': replaceOldSoftware,
  'offers/process-automation': processAutomation,
  'offers/website-seo': websiteSeo
};

/** Heading and intro for the two block variants. Shared component, so the locales cannot drift. */
export type OfferLinksVariant = 'service' | 'website' | 'spreadsheet';

export const OFFER_LINKS_COPY: Record<OfferLinksVariant, Record<Language, {heading: string; intro: string}>> = {
  service: {
    en: {
      heading: 'Already know what you want built?',
      intro: 'The audit is the way in when you are not sure where to start. If you already are, each of these is a fixed scope with a date on it, agreed in writing before anything is built.'
    },
    el: {
      heading: 'Ξέρεις ήδη τι θέλεις να φτιαχτεί;',
      intro: 'Ο έλεγχος διαδικασιών είναι ο δρόμος όταν δεν ξέρεις από πού να ξεκινήσεις. Αν ξέρεις ήδη, καθένα από τα παρακάτω είναι σταθερό αντικείμενο εργασίας με ημερομηνία, συμφωνημένο γραπτά πριν χτιστεί οτιδήποτε.'
    }
  },
  website: {
    en: {
      heading: 'If what you need is customers, not fewer keystrokes',
      intro: 'The audit maps how the work inside your business runs. If the thing costing you money is that nobody finds you in the first place, that is a different job, and it is scoped the same way:'
    },
    el: {
      heading: 'Αν αυτό που χρειάζεσαι είναι πελάτες, όχι λιγότερη γραφειοκρατία',
      intro: 'Ο έλεγχος χαρτογραφεί πώς τρέχει η δουλειά μέσα στην επιχείρησή σου. Αν αυτό που σου κοστίζει είναι ότι δεν σε βρίσκει κανείς εξαρχής, αυτή είναι άλλη δουλειά, και ορίζεται με τον ίδιο τρόπο:'
    }
  },
  // 2026-11-30 (D61): this block now links replace-old-software. Its heading still reads true for that offer, which
  // takes work out of Excel and messages; its intro described sheet-to-app's column-header start and is struck.
  // `intro` is optional since that day, and an empty intro renders no line. ~~TODO(charis): an intro line for this
  // block from offer-os 03-copy~~ closed 2026-11-30: the heading is now the offer's own S06 heading, which says what
  // the block is about, so the block needs no intro.
  // 2026-09-30 (G19). The English heading follows the sheet-to-app page's English S03 heading. The
  // Greek heading and both intros were written in G19, appear in no 03-copy file, and ~~await
  // Charis's approval~~ were approved by him with the local build on 2026-09-30 (offer-os
  // gtm/sheet-to-app-rollout/PLAN.md D117); live since the G19 push of 2026-10-04.
  spreadsheet: {
    en: {
      // ~~'If your whole week runs through one shared spreadsheet'~~ (sheet-to-app's audience) 2026-11-30 (D61): the
      // linked offer's S06 heading, verbatim from its 03-copy.md.
      heading: 'From the old program, the Excel and the messages to one program of your own',
      // ~~'We turn that sheet into an app, starting from its column headers:'~~ struck 2026-11-30 (D61)
      intro: ''
    },
    el: {
      // ~~«Αν όλη σου η βδομάδα περνάει από ένα κοινό Excel»~~ 2026-11-30 (D61): the S06 heading, as en. Re-synced the
      // same day to the greek-copy round 3 S06 heading (~~«Από το παλιό πρόγραμμα, το Excel και τα μηνύματα, σε ένα δικό
      // σου πρόγραμμα»~~, read as an English "From X to Y" frame).
      heading: 'Αφήνεις το παλιό πρόγραμμα, το Excel και τα μηνύματα για ένα δικό σου πρόγραμμα',
      // ~~'Φτιάχνουμε από αυτό το Excel μια εφαρμογή, ξεκινώντας από τα ονόματα των στηλών του:'~~ struck 2026-11-30 (D61)
      intro: ''
    }
  }
};

/** Copy for the reverse-link nav at the foot of every offer page. */
export const OFFER_NEXT_COPY: Record<Language, {heading: string; parentLead: string; siblingLead: string}> = {
  en: {
    heading: 'Where this sits',
    parentLead: 'The service this belongs to:',
    siblingLead: 'The closest alternative:'
  },
  el: {
    heading: 'Πού ανήκει αυτό',
    parentLead: 'Η υπηρεσία στην οποία ανήκει:',
    siblingLead: 'Η πιο κοντινή εναλλακτική:'
  }
};
