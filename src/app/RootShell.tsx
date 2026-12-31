import type {Metadata, Viewport} from 'next';
import './globals.css';
import {ThemeProvider} from '@/context/ThemeContext';
import {LanguageProvider} from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import React from 'react';
import VapiChatWidget from '@/components/VapiChatWidget';
import CookieConsent from '@/components/CookieConsent';
import Analytics from '@/components/Analytics';
import {Language, assistantId, vapiPublicKey} from '@/types/language';
import {PERSON_REF, ORGANISATION_ID} from '@/lib/person';
import {jsonLd} from '@/lib/jsonLd';
import {SERVICE_TYPES} from '@/data/services';
import {defaultOgImage, LOGO_IMAGE_OBJECT} from '@/lib/alternates';

// One shell, two root layouts.
//
// `src/app/(en)/layout.tsx` and `src/app/(el)/layout.tsx` are BOTH root layouts — there is
// deliberately no `src/app/layout.tsx`. That is the only way to emit a correct `<html lang>` per
// locale while keeping every page statically prerendered: a single root layout would have to read
// the request to know the locale, which makes every route dynamic.
//
// Before 2026-08-15 the root layout hardcoded `lang="en"`, so every Greek page on the site
// declared itself English to Google and to screen readers. Do not collapse these back into one.

// The two web fonts are declared in each root layout, not here (2026-10-28, offer-os seo-plan-2026-10 C2,
// PERF-1): next/font preloads every subset a font asks for on every page that imports it, and only the
// Greek tree needs Inter's Greek file. The layout hands their variable classes in as `fonts`.

const SITE = 'https://www.fijisolutions.net';

// 2026-10-22 (offer-os gtm/broad-home-2026-10 BR-G04, decision BR-D22): the site-wide defaults
// carry the broad sentence: a software company in Thessaloniki that builds six kinds of work.
// Copied word for word from offer-os `companies/fiji-solutions/site/03-copy-home.md`, "RootShell".
// They name no offer, no guarantee, no number and no price (BR-D24), since they render on every
// page and each page states its own terms. Until that day they were the sheet-to-app positioning of
// 2026-09-30 (G20, offer-os gtm/sheet-to-app-rollout/PLAN.md D5, D66).
//
// Live consumers of these strings: `description` is the Organization JSON-LD description below and
// the default description of the 404 page; `title` is the twitter:title of the six /services/*
// routes (they declare `openGraph` but no `twitter`) and the og:title and twitter:title of the 404
// page. Every route declares its own <title>. The Greek local title of 2026-09-01 is struck by D66.
const COPY: Record<Language, { title: string; description: string; ogDescription: string }> = {
  en: {
    title: 'Fiji Solutions: software company in Thessaloniki, Greece',
    description:
      'Software company in Thessaloniki, Greece. We build custom software, web and mobile apps, business process automation, AI agents, websites and Snowflake data platforms for businesses in Greece and abroad.',
    ogDescription:
      'Custom software, web and mobile apps, automation, AI agents and websites, built by a software company in Thessaloniki.',
  },
  el: {
    title: 'Fiji Solutions: εταιρεία λογισμικού στη Θεσσαλονίκη',
    description:
      'Εταιρεία λογισμικού στη Θεσσαλονίκη. Φτιάχνουμε λογισμικό κατά παραγγελία, διαδικτυακές εφαρμογές και εφαρμογές για κινητά, αυτοματοποίηση διαδικασιών, AI agents, ιστοσελίδες και πλατφόρμες δεδομένων Snowflake για επιχειρήσεις στην Ελλάδα και στο εξωτερικό.',
    ogDescription:
      'Λογισμικό κατά παραγγελία, εφαρμογές, αυτοματισμοί, AI agents και ιστοσελίδες, από εταιρεία λογισμικού στη Θεσσαλονίκη.',
  },
};

export function buildRootMetadata(lang: Language): Metadata {
  const c = COPY[lang];
  return {
    metadataBase: new URL(SITE),
    title: c.title,
    description: c.description,
    authors: [{name: 'Fiji Solutions'}],
    // max-image-preview:large (2026-10-28, offer-os gtm/seo-plan-2026-10 C5, IMG-6): lets Google show a large image
    // preview in results and Discover. Pages that set their own robots (the 404s) replace this whole line.
    robots: 'index, follow, max-image-preview:large',
    manifest: '/site.webmanifest',
    icons: {
      icon: '/favicon.png',
      apple: '/favicon.png',
    },
    openGraph: {
      type: 'website',
      url: `${SITE}/${lang}`,
      title: c.title,
      description: c.ogDescription,
      locale: lang === 'el' ? 'el_GR' : 'en_US',
      images: [
        {
          url: defaultOgImage(lang),
          width: 1200,
          height: 630,
          alt: 'Fiji Solutions',
        },
      ],
      siteName: 'Fiji Solutions',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@fiji_solutions',
      title: c.title,
      description: c.ogDescription,
      images: [defaultOgImage(lang)],
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#0086ff',
};

// The address is already published in both locales — translations.ts `contact.address.*` and the
// legal page. The Greek node carries the Greek strings so a Greek directory or answer engine
// matching this entity does not have to transliterate. `addressCountry` stays 'GR' — schema.org
// values stay English (CLAUDE.md rule 4).
const ADDRESS: Record<Language, {streetAddress: string; addressLocality: string; addressRegion: string}> = {
  en: {
    streetAddress: 'Nikiforou Ouranou & Minotavrou 15, Building G1, Porto Center, 3rd Floor',
    addressLocality: 'Thessaloniki',
    addressRegion: 'Central Macedonia',
  },
  el: {
    streetAddress: 'Νικηφόρου Ουρανού 15 και Μινώταυρου, Κτίριο Γ1, Porto Center, 3ος όροφος',
    addressLocality: 'Θεσσαλονίκη',
    addressRegion: 'Κεντρική Μακεδονία',
  },
};

// The registered name, as it is published on /legal in each locale.
const LEGAL_NAME: Record<Language, string> = {
  en: 'Fiji Solutions SINGLE MEMBER PRIVATE COMPANY (IKE)',
  el: 'Fiji Solutions ΜΟΝΟΠΡΟΣΩΠΗ ΙΚΕ',
};

// A Maps search URL built from the published address. It carries no coordinates, so it cannot
// drift the way `geo` did. Since 2026-10-27 it also names the verified Business Profile's place id
// (offer-os gtm/seo-plan-2026-10 B9, LOC-8), so it opens that profile and not a free text search result.
const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Fiji%20Solutions%2C%20Nikiforou%20Ouranou%2015%2C%20Thessaloniki%2054627&query_place_id=ChIJix6dwQk_qBQRnjn4-xWS2RI';

// One ProfessionalService node per locale, with a stable @id so the two never compete.
// `serviceType` carried 19 entries until 2026-08-15 — a machine-readable version of the same
// service list the site stopped selling. ~~It stays at the three things the rendered Services
// section sells («Τρία πράγματα», translations.ts). The two website offers are linked from page
// bodies, not declared as a fourth and fifth service here — taking this to five while the page
// still says three is the machine-readable/human-readable divergence this comment exists to catch.~~
// Struck 2026-10-22 (offer-os gtm/broad-home-2026-10 BR-G04, decision BR-D4): `serviceType` (renamed `knowsAbout`
// 2026-10-28, SCH-2) is the six
// `schemaName` values of src/data/services.ts, the file the homepages' "What we build" grid and
// /portfolio render from, so the machine readable list and the visible one still come from one place.
//
// ⚠️ `geo` was WRONG from the day it was written and was corrected on 2026-09-01. It read
// 40.568785, 22.981762 — about 10 km away in Πυλαία, postcode 570 01, a different municipality
// from the address on the same node. The value below is the Porto Center building on Νικηφόρου
// Ουρανού at 546 27, which is the building Fiji's own published address names.
// ⛔ CLOSED 2026-09-03, and the TODO that stood here said the opposite. It asked for this pin to be
// confirmed against the verified Google Business Profile pin and asserted that "the two must agree".
// He was asked with all three numbers in front of him and ruled that the GBP pin stays where it is.
// The GBP pin is 40.6441686 / 22.9127209, the value below is 40.643639 / 22.912267, and Google's own
// record for the Porto Center complex is 40.6430489 / 22.9122252, so the two are about 130 m and
// about 66 m from the complex. Fiji is in Κτίριο Γ1 of a multi-building complex, so an offset from
// the complex centroid is expected. Both points sit on the correct street, the correct postcode and
// the correct district, and moving a verified listing's pin can trigger re-verification.
// ⛔ Do not reconcile them and do not raise it again unless somebody establishes where Κτίριο Γ1 is.
// STATE-2026-09-03.md §45.
//
// ⛔ No `priceRange`. ~~Rule 7: no price on any surface, and structured data is a surface.~~
// Superseded 2026-10-26 (seo-plan-2026-10 D-08): offers with a set price now show it on their
// pages, so "no price on any surface" is retired as the reason. `priceRange` still stays off this
// site-wide node, because no price in the site-wide JSON-LD (BR-D24) is a separate rule D-08 leaves alone.
// ⛔ No `aggregateRating` and no `review`. Both profiles have zero Google reviews
//    (offer-os/gtm/baseline-2026-09-01.md); marking one up would be fabricated.
// ~~⛔ No `openingHoursSpecification`. The only hours anywhere say "Open 24 hours", which is the~~
// ~~   Google Business Profile default and not a claim anyone made. TODO(charis).~~
// ✅ CLOSED 2026-10-27 (offer-os gtm/seo-plan-2026-10 D-35, B9 LOC-6): he answered that he is available
//    24/7 and that "Open 24 hours" is what he has been writing everywhere, so it is a claim he made. The
//    Business Profile keeps "Open 24 hours" and `openingHoursSpecification` below mirrors it, all seven
//    days 00:00 to 23:59 (schema.org's way of saying open all day). OpenStreetMap still carries no
//    hours, since there it means an open office door.
// ⛔ No `vatID`. The tax number on /legal is the PARTNER's personal ΑΦΜ, filed under «Εταίρος».
function organisationSchema(lang: Language) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORGANISATION_ID,
    name: 'Fiji Solutions',
    legalName: LEGAL_NAME[lang],
    description: COPY[lang].description,
    // ⚠️ `url` IS THE SITE ROOT, NOT `${SITE}/${lang}`. Corrected 2026-09-02.
    //
    // This node ships under ONE `@id` on all 50 pages, but `url` was locale-dependent — so the same
    // identifier declared `…/el` on 25 pages and `…/en` on 25 others. One organisation has one
    // official website; a field that varies per locale under a shared `@id` gives a parser two
    // answers to the same question, and the canonical Person node's `worksFor` edge inherits the
    // ambiguity. The root 308s to /en, which is the correct behaviour for an official-site URL.
    //
    // `legalName` is deliberately LEFT per-locale: «Fiji Solutions ΜΟΝΟΠΡΟΣΩΠΗ ΙΚΕ» and "Fiji
    // Solutions SINGLE MEMBER PRIVATE COMPANY (IKE)" are the same registered name in two scripts,
    // both true, and both are the form the respective registry-facing surfaces use.
    url: SITE,
    // 2026-10-28 (offer-os gtm/seo-plan-2026-10 C1, SCH-1): the moustache logo as an ImageObject. Both fields read
    // the retired hero screenshot until then, so Google had a screenshot of text as the company logo.
    logo: LOGO_IMAGE_OBJECT,
    image: LOGO_IMAGE_OBJECT,
    telephone: '+30 231 107 0108',
    email: 'info@fijisolutions.net',
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS[lang].streetAddress,
      addressLocality: ADDRESS[lang].addressLocality,
      postalCode: '54627',
      addressRegion: ADDRESS[lang].addressRegion,
      addressCountry: 'GR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '40.643639',
      longitude: '22.912267',
    },
    hasMap: MAP_URL,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'GEMI',
      value: '185101306000',
    },
    knowsLanguage: ['el', 'en'],
    // ⚠️ `sameAs` is an identity claim, not a link list. Every entry must be a page that identifies
    // THIS entity and that a search engine can reach — a profile we control, or an authoritative
    // third-party record of us. Nothing aspirational, and nothing that implies a credential we do
    // not hold.
    //
    // The Snowflake entry was added 2026-09-02 after a citation audit found it: it is the single
    // most authoritative inbound link either company has, it is a real accreditation (AI Data Cloud
    // Select Partner) that belongs to Fiji and to Fiji alone, and until now the relationship was
    // one-way. This makes it reciprocal. It must NEVER appear on a Peak Code surface ~~— that company~~
    // ~~holds no accreditation of any kind, and the identical badge file sitting unused in the Peak~~
    // ~~Code repo is a copy of Fiji's by accident.~~
    // Superseded 2026-10-26 (seo-plan-2026-10 D-11, replacing BR-D35 and the Snowflake wording of
    // BR-D26): the struck reason no longer holds. ~~Peak Code's site now says "we are partnered with~~
    // ~~Snowflake" and~~ Peak Code's site never names or links Fiji Solutions, and neither company's
    // site names or links the other. This Fiji partner listing URL names Fiji, so it still stays off
    // Peak Code under D-11. ~~Goal B1 carries out the site change.~~
    // Done 2026-10-27 (seo-plan-2026-10 B1): at his answer ("just the icon of snowflake
    // partnership") Peak Code shows the Snowflake partner badge image alone in its home client
    // strip, with no caption and no partner sentence, and nowhere else (no JSON-LD, no `sameAs`).
    // Every sentence naming the other company left both sites ("remove all those sentences"), and
    // each repo's scripts/no-barred-names.py now bars the other company's name.
    //
    // ✅ CORRECTED 2026-09-06. This block used to say, in the present tense, that two entries here
    // publish an address that is not this company's, the old Pylaia address the JSON-LD `geo` above
    // was corrected away from on 2026-09-01. THAT IS NO LONGER TRUE. Both were applied and
    // re-verified live on 2026-09-05, items A1 and A3 of
    // offer-os/gtm/citation-pack-2026-09-02.md. Fiji's LinkedIn company page now publishes
    // "Nikiforou Ouranou & Minotavrou 15" and 54627 three times, with Antipa, Antypa, 57001, Pilea
    // and Thermi at zero each, measured against a 404 control. The Facebook Page was corrected in
    // the same pass. Google's own index was read directly on 2026-09-06 and holds zero
    // fijisolutions.net pages carrying any of those values, with a working operator control.
    // ⛔ Do not re-open A1 or A3. Both platforms are edited only inside their own admin UIs and
    // neither can be touched from this repo, so a session that believes this stale sentence spends
    // itself re-editing records that are already right.
    //
    // ⚠️ `https://github.com/cmoutafidis` WAS REMOVED FROM THIS ARRAY ON 2026-09-02, and it must
    // not come back. It is Charis's PERSONAL GitHub account, and an entry in a company's `sameAs`
    // asserts that the page IS this company — so this line told search engines that a person's
    // GitHub profile is the Greek IKE. With `x.com/fiji_solutions` beside it, two of six identity
    // assertions here were person-shaped, teaching exactly the association he ruled out: his name
    // should reach his sites, and "Fiji" should reach the company, but the company should not be
    // him. The account now sits where it belongs, in the `sameAs` of the canonical Person node at
    // charismoutafidis.com, which this node references through `founder` below.
    //
    // ⚠️ CORRECTED 2026-09-06. This used to read "It is still rendered as a visible link in the
    // footer, which is correct", and that has been false since 2026-09-05. He extended the X ruling
    // to GitHub unprompted: "this github is personal ... It should only link with my personal
    // website, not companies." The footer link went in `932fdf1` and the `Github` lucide import went
    // with it, verified at zero occurrences across all 49 pages under both user agents. The account
    // stays in the Person `sameAs` on charismoutafidis.com, where he says it belongs.
    // ⛔ Do not restore the footer link, and do not touch the GitHub account itself.
    // ⚠️ `https://x.com/fiji_solutions` WAS REMOVED ON 2026-09-03, on his decision, and it must not
    // come back. Asked directly, he answered: "I say you drop the Twitter account. We don't need
    // that." The profile reads as a personal account (display name "Fiji", bio "Boxer. Businessman.
    // Always working.", personal posts) and its location field says Aarau, which is Peak Code's
    // city, on a claim that this page IS the Greek IKE. That is the same person-shaped identity
    // assertion the GitHub entry was removed for the day before.
    //
    // ⚠️ CORRECTED 2026-09-06. This used to read "It is STILL a visible link in the footer
    // (`src/components/Footer.tsx:81`) and that is correct ... Removing the link was not what he
    // decided." All three halves of that are now wrong. He overruled it on 2026-09-04: "I told you
    // to drop X. Dont modify anything. Leave it alone. unlink it from my companies." The footer link
    // was deleted in `ee7fe2c` and the `XIcon` component with it, verified on all four company URLs.
    // The cited `Footer.tsx:81` now lands inside a comment block rather than on a link.
    // ⛔ Do not restore it. ⚠️ The `twitter:` metadata blocks on every page are OpenGraph Twitter
    // Cards for link previews. They do not link to the account, and they stay.
    sameAs: [
      'https://www.facebook.com/fijisolutions/',
      'https://www.linkedin.com/company/fijisolutionsnet/',
      'https://www.instagram.com/fijisolutionsnet/',
      'https://www.snowflake.com/en/why-snowflake/partners/all-partners/fiji-solutions/',
      // The verified Google Business Profile, by its cid (feature id 0x12d99215fbf8399e, place id
      // ChIJix6dwQk_qBQRnjn4-xWS2RI). Added 2026-10-27, offer-os gtm/seo-plan-2026-10 B9 (AI-1).
      'https://maps.google.com/?cid=1358277385748232606',
      // The YouTube channel @fijisolutions, by its canonical channel URL. Created 2026-10-28 for the
      // content month (social-media-content sprint C-D18); looked at 2026-10-30, title "Fiji Solutions".
      // Added 2026-10-30, offer-os gtm/seo-plan-2026-10 D14 (AI-4).
      'https://www.youtube.com/channel/UCWnllCZ_-Z5bd5-zTsW4B6g',
    ],
    // ⚠️ TikTok is DELIBERATELY ABSENT. `social-media-content/brands/fiji-solutions/targets.json`
    // records the handle `fiji.solutions`, but the publisher's own config gates TikTok off
    // ("absent, and must stay absent for now") and the account could not be verified — tiktok.com is
    // blocked by the Chrome extension's site permissions. A `sameAs` entry is an identity claim, so
    // it goes in only after somebody has looked at the profile. ~~Same for YouTube, which has no
    // channel recorded at all.~~ 2026-10-30 (seo-plan D14): YouTube now has a channel, looked at, and
    // it is in the list above.
    // Instagram @fijisolutionsnet WAS verified on 2026-09-02: real, 5 posts, bio "We help
    // businesses grow online", and it already links back to www.fijisolutions.net.
    // ⚠️ @fijisolutions (no "net") is NOT this company — it is a Brazilian fintech with 11K
    // followers. Never add it.
    // The canonical Person node, not a bare name string. Byte-identical to the reference the Peak
    // Code repo emits, so the two companies' founders are one person rather than two matching
    // strings. See src/lib/person.ts.
    founder: PERSON_REF,
    // 2026-10-08 (F17, offer-os F-D134): the United States joins, matching the visible sentence "We
    // work with business owners in the United States and in Greece." on the EN offer FAQ and both
    // about pages. It also separates us, for a machine, from Fiji IT Solutions, a Bay Area IT firm
    // AI engines confused us with in the F14 panel.
    areaServed: [
      {'@type': 'Country', name: 'Greece'},
      {'@type': 'City', name: 'Thessaloniki'},
      {'@type': 'Country', name: 'United States'},
    ],
    // 2026-10-28 (offer-os gtm/seo-plan-2026-10 C1, SCH-2): `knowsAbout`, not `serviceType`. schema.org defines
    // serviceType on Service, not on ProfessionalService; the offer pages keep Service.serviceType.
    knowsAbout: SERVICE_TYPES,
  };
}

// The WebSite node, added 2026-10-08 (F17 of offer-os gtm/followups-and-search, F-D146). One `@id`
// on every page, so every field is the same in both locales: `url` is the site root (the reason is
// in the organisation node above), `inLanguage` lists both. `alternateName` is the domain, which
// Google can use for the site name in results. Each offer page's WebPage node points here through
// `isPartOf` (src/lib/offerSchema.ts).
function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: SITE,
    name: 'Fiji Solutions',
    alternateName: 'fijisolutions.net',
    inLanguage: ['en', 'el'],
    publisher: {'@id': ORGANISATION_ID},
  };
}

export default function RootShell({
  lang,
  fonts,
  children,
}: {
  lang: Language;
  fonts: string;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={fonts}>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: jsonLd(organisationSchema(lang))}}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: jsonLd(websiteSchema())}}
      />
    </head>
    <body className="antialiased">
    <ThemeProvider>
      <LanguageProvider>
        <div
          className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
          <Navbar/>
          <main>
            {children}

            {/* Global Chat Widget - visible on all pages */}
            <VapiChatWidget
              apiKey={vapiPublicKey}
              assistantId={assistantId}
            />
          </main>
          {/* Leadsy + Google Ads + Google Analytics load from here, and ONLY after consent. See Analytics.tsx. */}
          <Analytics/>
          <CookieConsent/>
        </div>
      </LanguageProvider>
    </ThemeProvider>
    </body>
    </html>
  );
}
