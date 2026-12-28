import React from 'react';
import Link from 'next/link';
import {Language} from '@/types/language';
import replaceOldSoftware from '@/data/offers/replace-old-software';

// 2026-10-08 (F16, offer-os gtm/followups-and-search/PLAN.md F-D133): /portfolio carries ONE prose
// link to the 7-Day Sheet-to-App Prototype, under the three Services cards. Charis picked "Yes, one
// prose link", a dated exception to the CLAUDE.md rule that keeps /offers/* off this hub. It is the
// one offer this page links, and the three cards stay three. Copy from offer-os
// `offers/fiji-solutions--sheet-to-app/derived/site/F16-COPY.md` section 4; the second sentence is
// the homepage's body link line (Solutions.tsx), and the anchor text is the destination's own
// `eyebrow`, read from the data file and never typed here (offerLinks.ts rule).
// 2026-10-22 (offer-os gtm/broad-home-2026-10 BR-G07, BR-D3): the Services grid above it has six cards
// now, linking service pages only, and this stays the one offer link on the page (F16 checks it). Its
// copy is unchanged, as offer-os companies/fiji-solutions/site/03-copy-home.md, "Portfolio", asks.
// 2026-10-28 (offer-os gtm/seo-plan-2026-10 C1, C-32): `before` was reworded in both locales to introduce the new
// anchor (ONP-3, D-64); it read "Everything the finished app includes is on the prototype's page: ".
// 2026-11-30 (offer-os gtm/smb-go-to-2026-12 D34, D61): sheet-to-app retired, so the one prose link goes to
// /offers/replace-old-software. The lead and `before` described the 7-day prototype and are struck; the lead is now
// that page's own H1, verbatim from its 03-copy.md, and the link follows it. No new sentence is written here.
// 2026-11-30 (QA round 5, critic HS1): the lead still carried the H1 that QA round 2 withdrew (en ~~'... See it before
// you pay a cent.'~~, el ~~«... Το βλέπεις πριν πληρώσεις οτιδήποτε.»~~: "it" read as the program, while the demo
// fee is due before the program exists). It now carries the current H1, verbatim.
// TODO(charis): 03-copy-home.md "Portfolio" has no row for it; write one there if it should read differently.
// Struck: en lead 'If your week runs on one shared spreadsheet, start with a prototype of your app 7 days after the
// audit call, and pay only if you like it.', before 'The prototype has its own page: '; el lead «Αν η δουλειά της
// ομάδας σου τρέχει σε ένα κοινό Excel, ξεκίνα με ένα πρωτότυπο της εφαρμογής σου 7 μέρες μετά την πρώτη κλήση, και
// πληρώνεις μόνο αν σου αρέσει.», before «Το πρωτότυπο έχει τη δική του σελίδα: ».
const COPY: Record<Language, {lead: string; before: string; after: string}> = {
  en: {
    lead: 'Replace your old program with one of your own. See your demo before you pay a cent.',
    before: '',
    after: '.'
  },
  el: {
    lead: 'Το δικό σου πρόγραμμα, αντί για το παλιό. Βλέπεις το demo σου πριν πληρώσεις οτιδήποτε.',
    before: '',
    after: '.'
  }
};

export default function PortfolioOfferLink({lang}: {lang: Language}) {
  const c = COPY[lang];
  return (
    <section className="pb-16 md:pb-24 bg-white dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-lg text-gray-700 dark:text-gray-300">
          {c.lead} {c.before}
          <Link
            href={`/${lang}/${replaceOldSoftware.slug}`}
            className="font-medium text-primary-600 dark:text-primary-400 underline underline-offset-4 hover:no-underline"
          >
            {replaceOldSoftware.copy[lang].eyebrow}
          </Link>
          {c.after}
        </p>
      </div>
    </section>
  );
}
