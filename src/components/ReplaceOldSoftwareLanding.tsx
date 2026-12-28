import React from 'react';
import ContactForm from '@/components/ContactForm';
import TrackedLink from '@/components/TrackedLink';
import SheetToAppStickyCta from '@/components/SheetToAppStickyCta';
import ReviewSlot from '@/components/ReviewSlot';
import type {Faq} from '@/components/OfferLanding';
import {CTA_CLICK_EVENT} from '@/utils/gtag';
import {Language} from '@/types/language';
import {BOOKING_URL} from '@/lib/booking';

// The layout of «Το δικό σου πρόγραμμα, αντί για το παλιό» / "Your own program, in place of the old one" (English
// name since 2026-11-30, offer-os SMB plan D78; ~~"Version 1: The Replacement Build"~~),
// /el/offers/replace-old-software and /en/offers/replace-old-software. Built 2026-11-30 in goal G7 of offer-os
// `gtm/smb-go-to-2026-12/plan/PLAN.md` (D59 both locales, Greek first; D60 the address), from the build contract
// offer-os `offers/fiji-solutions--legacy-replacement/02-architecture.md`. It took over the place of the retired
// 7-Day Sheet-to-App layout (SheetToAppLanding.tsx, deleted the same day with its offer, D34, D61, D62), whose
// idiom it keeps: a server component that renders the sections its bilingual data file lists, in order, so the two
// locales cannot drift in structure. Copy: src/data/offers/replace-old-software.ts, verbatim from its 03-copy.md.
//
// WHY NOT OfferLanding. Its fixed section set (hero, problem, mechanism, stack, timeline, guarantee, fit, FAQ)
// would change the two workbook pages still on it. This page's contract is thirteen sections in page.sections
// order (S01 S06 S05 S09 S07 S18 S12 S13 S18 S16 S15 S19 S18; S14 left 2026-12-28), with tables, a six-box diagram
// and three CTA blocks.
//
// Every section carries a stable id matching its section id in lowercase (s01-hero, s06-transformation, ...,
// s18-cta-1, s18-cta-2), and the form section is `replace-old-software-form`, the page's one destination
// (offer.yaml page.primary_cta). Every button is an in-page link to it, and each click is a cta_click.
//
// PRICES. The first project's range, Care and Evolve, all in S12 (since 2026-12-28, see the data file): never the hero, an FAQ answer,
// the metadata or the JSON-LD (CLAUDE.md rule 7; offer-os seo-plan-2026-10 D-08).
//
// ATTENTION RATIO (offer.yaml page.attention_ratio_notes). The route is in LANDING_PATHS (src/lib/landing.ts):
// logo-only navbar, no Vapi bubble, no top banner. The body links nowhere except its own anchors, the mailto of
// info@fijisolutions.net in S13, the three project pages in S09 (new tab, cta_click), the privacy link inside the
// form and the booking line under it (booking_click, form-calendly). Below the form only: ReviewSlot. ~~and the offer
// graph's foot nav~~ removed 2026-11-30 on this page only (offer-os SMB plan D77, Charis): the parent service and the
// sibling offer are not linked from here; process-automation's own foot nav still links this page. Since QA round 1 (2026-11-30, CRO1) the route renders AtlasFooter (privacy and legal only) in
// place of the shared footer. The site never names or links Peak Code.

export type Block =
  /** A paragraph. `lead` renders bold before the text. */
  | {type: 'p'; text: string; lead?: string}
  | {type: 'ul'; items: {lead?: string; text: string}[]}
  | {type: 'ol'; items: string[]}
  /** `rowHeaders` renders each row's first cell as its header. An empty head cell renders empty. `stackOnPhone`
   *  (QA round 5, mobile check 7) renders each row as a stacked card below the sm breakpoint, each cell under its
   *  column heading, so a phone never scrolls the table sideways; from sm up it is the plain table. */
  | {type: 'table'; head: string[]; rows: string[][]; rowHeaders?: boolean; stackOnPhone?: boolean}
  /** The S05 diagram: one box per step, numbered by position; side by side on wide screens, stacked on a phone. */
  | {type: 'diagram'; boxes: {title: string; text: string}[]}
  /** S06 before and after: two columns on wide screens, stacked on a phone. */
  | {type: 'columns'; items: {lead: string; text: string}[]}
  /** A link to an on-site project page, opened in a new tab. Each click is a cta_click with `location`. */
  | {type: 'caseStudy'; text: string; href: string; location: string};

export type Section =
  | {kind: 'content'; id: string; title: string; blocks: Block[]}
  /** An S18 CTA block: its line and the button. Since 2026-11-30 (D78 trim, 03-copy.md) the risk remover renders in
   *  the hero only; S13 and S19 state the guarantee in full. */
  | {kind: 'cta'; id: string; text: string}
  /** S15. Its questions come from `faqs`. HTML only: faqFreeze.ts gives this page no FAQPage node. */
  | {kind: 'faq'; id: string; title: string};

export type BudgetOption = {
  /** The English text the inbox receives, the same in both locales. */
  value: string;
  label: string;
  /** offer.yaml qualification.rule: under 5k gets a reply by email, not a call. */
  under5k?: boolean;
};

export type ReplaceOldSoftwareCopy = {
  metaTitle: string;
  metaDescription: string;
  metaKeywords?: string;
  ogAlt: string;
  /** The S01 eyebrow. Also the anchor text of every link to this page (offerLinks.ts). */
  eyebrow: string;
  title: string;
  subhead: string;
  button: string;
  riskRemover: string;
  /** A one-line dated proof unit in the hero (QA round 1, CRO4: proof in the first screen at awareness 4). Since QA round 2
   *  it renders above the button, so it clears the open cookie banner on a 375px phone in both locales. */
  heroProof: string;
  sections: Section[];
  faqs: Faq[];
  formTitle: string;
  /** Optional: cut from 03-copy.md on 2026-11-30 (round 10, D78 cap); renders nothing when absent. */
  formSubhead?: string;
  /** Page-only form labels (round 10, 2026-11-30): the Greek page reads «Το email σου» / «Η εταιρεία σου», while the
   *  sitewide `contact.form.email` / `contact.form.company` stay as they are. Absent: the site's own label. */
  formEmailLabel?: string;
  formCompanyLabel?: string;
  formMessageLabel: string;
  formMessagePlaceholder: string;
  formMessageRequired: string;
  /** The form's submit label (QA round 2, critic F15): a send books nothing, so it does not reuse `button`. */
  formSubmit: string;
  budget: {label: string; requiredError: string; options: BudgetOption[]};
  formMicrocopy: string;
  formSuccess: string;
  formSuccessUnder5k: string;
  formSendError: string;
  bookingBefore: string;
  bookingLink: string;
  bookingAfter: string;
};

export type ReplaceOldSoftwareOffer = {
  slug: 'offers/replace-old-software';
  /** Lead-source marker, sent as the form's `question`. Unique to this page. */
  questionMarker: string;
  /** schema.org serviceType, English in both locales. */
  serviceType: string;
  copy: Record<Language, ReplaceOldSoftwareCopy>;
};

export const REPLACE_OLD_SOFTWARE_FORM_ID = 'replace-old-software-form';
const FORM_ID = REPLACE_OLD_SOFTWARE_FORM_ID;
const HERO_ID = 's01-hero';
const CONTACT_EMAIL = 'info@fijisolutions.net';

const linkClass =
  'font-medium text-primary-600 underline underline-offset-4 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300';

/** A copy string may hold several paragraphs, split on a blank line ("\n\n"). QA round 5 (2026-11-30, mobile check 6):
 *  long paragraphs are split at their sentence breaks, words unchanged, so none runs past a few lines on a phone. */
function paragraphs(text: string): string[] {
  return text.split('\n\n');
}

/** A table cell or diagram box with several paragraphs (QA round 10, 2026-11-30, offer-qa advisory on mobile check 6:
 *  S05 box 4 and S07 row 3 ran 7-14 lines at 375 px). Block spans, so the markup stays valid inside a span or a td. */
function cellParagraphs(text: string): React.ReactNode {
  const parts = paragraphs(text);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (
    <span key={part} className={`block ${i > 0 ? 'mt-2' : ''}`}>
      {part}
    </span>
  ));
}

/** Renders the site's public address as a mailto link wherever a line carries it. */
function withMailto(text: string): React.ReactNode {
  const at = text.indexOf(CONTACT_EMAIL);
  if (at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} inline-block py-2`}>
        {CONTACT_EMAIL}
      </a>
      {text.slice(at + CONTACT_EMAIL.length)}
    </>
  );
}

function CtaButton({label, location, language, offerSlug}: {label: string; location: string; language: Language; offerSlug: string}) {
  return (
    <TrackedLink
      event={CTA_CLICK_EVENT}
      params={{cta_location: location, locale: language, offer_slug: offerSlug}}
      href={`#${FORM_ID}`}
      className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-3 text-center text-base font-medium sm:px-8 sm:py-4 sm:text-lg text-white shadow-lg shadow-primary-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
    >
      {label}
    </TrackedLink>
  );
}

function BlockView({block, language, offerSlug}: {block: Block; language: Language; offerSlug: string}) {
  switch (block.type) {
    case 'p':
      return (
        <p>
          {block.lead && (
            <>
              <strong className="font-semibold text-gray-950 dark:text-white">{block.lead}</strong>{' '}
            </>
          )}
          {withMailto(block.text)}
        </p>
      );
    case 'ul':
      return (
        <ul className="space-y-4">
          {block.items.map((item) => (
            <li key={item.text} className="flex items-start gap-3">
              <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-600 dark:bg-primary-400" aria-hidden="true"/>
              <span>
                {item.lead && (
                  <>
                    <strong className="font-semibold text-gray-950 dark:text-white">{item.lead}</strong>{' '}
                  </>
                )}
                {paragraphs(item.text).map((part, i) =>
                  i === 0 ? (
                    <React.Fragment key={part}>{part}</React.Fragment>
                  ) : (
                    <span key={part} className="mt-3 block">
                      {part}
                    </span>
                  )
                )}
              </span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-primary-600 dark:marker:text-primary-400">
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {paragraphs(item).map((part, i) => (
                <span key={part} className={i === 0 ? undefined : 'mt-3 block'}>
                  {part}
                </span>
              ))}
            </li>
          ))}
        </ol>
      );
    case 'table':
      if (block.stackOnPhone) {
        // Below sm: one card per row, the row header first, then each cell under its column heading (when the
        // column has one). From sm up: the plain table. The ARIA roles keep it a table for assistive tech while the
        // phone layout sets the parts to display:block.
        return (
          <table role="table" className="block w-full border-collapse text-left text-base leading-7 sm:table">
            <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group">
              <tr role="row" className="border-b-2 border-primary-200 dark:border-primary-900">
                {block.head.map((cell, i) => (
                  <th
                    key={`${cell}-${i}`}
                    role="columnheader"
                    scope="col"
                    className="px-3 py-3 align-bottom font-semibold text-gray-950 first:pl-0 dark:text-white"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block sm:table-row-group">
              {block.rows.map((row) => (
                <tr
                  key={row[0]}
                  role="row"
                  className="block border-b border-gray-200 py-4 first:pt-0 dark:border-gray-800 sm:table-row sm:py-0"
                >
                  {row.map((cell, i) =>
                    i === 0 && block.rowHeaders ? (
                      <th
                        key={`${cell}-${i}`}
                        role="rowheader"
                        scope="row"
                        className="block pb-1 font-semibold text-gray-950 dark:text-white sm:table-cell sm:py-3 sm:pl-0 sm:pr-3 sm:align-top"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td
                        key={`${cell}-${i}`}
                        role="cell"
                        className="block py-1 text-gray-700 dark:text-gray-300 sm:table-cell sm:px-3 sm:py-3 sm:align-top"
                      >
                        {block.head[i] && (
                          <span className="block text-sm font-semibold text-gray-500 dark:text-gray-400 sm:hidden">
                            {block.head[i]}
                          </span>
                        )}
                        {cellParagraphs(cell)}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        );
      }
      return (
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <table className={`w-full border-collapse text-left text-base leading-7 ${block.head.length > 2 ? 'min-w-[36rem]' : ''}`}>
            <thead>
              <tr className="border-b-2 border-primary-200 dark:border-primary-900">
                {block.head.map((cell, i) => (
                  <th
                    key={`${cell}-${i}`}
                    scope="col"
                    className="px-3 py-3 align-bottom font-semibold text-gray-950 first:pl-0 dark:text-white"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-b border-gray-200 dark:border-gray-800">
                  {row.map((cell, i) =>
                    i === 0 && block.rowHeaders ? (
                      <th
                        key={`${cell}-${i}`}
                        scope="row"
                        className="py-3 pl-0 pr-3 align-top font-semibold text-gray-950 dark:text-white"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td key={`${cell}-${i}`} className="px-3 py-3 align-top text-gray-700 dark:text-gray-300">
                        {cellParagraphs(cell)}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'diagram':
      return (
        <ol className="grid gap-3 py-2 sm:grid-cols-2 lg:grid-cols-3">
          {block.boxes.map((box, i) => (
            <li
              key={box.title}
              className="flex flex-col items-start gap-2 rounded-xl border border-primary-200 bg-primary-50 p-4 dark:border-primary-900 dark:bg-primary-950/40"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white dark:bg-primary-500"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <span className="text-base font-semibold leading-6 text-gray-950 dark:text-white">{box.title}</span>
              <span className="text-sm leading-6 text-gray-700 dark:text-gray-300">{cellParagraphs(box.text)}</span>
            </li>
          ))}
        </ol>
      );
    case 'columns':
      return (
        <div className="grid gap-6 md:grid-cols-2">
          {block.items.map((item) => (
            <div
              key={item.lead}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <p className="mb-3 text-lg font-semibold text-gray-950 dark:text-white">{item.lead}</p>
              {paragraphs(item.text).map((part, i) => (
                <p key={part} className={`text-base leading-7 ${i > 0 ? 'mt-3' : ''}`}>
                  {part}
                </p>
              ))}
            </div>
          ))}
        </div>
      );
    case 'caseStudy':
      return (
        <p className="text-base">
          <TrackedLink
            event={CTA_CLICK_EVENT}
            params={{cta_location: block.location, locale: language, offer_slug: offerSlug}}
            href={block.href}
            target="_blank"
            rel="noopener"
            className={`${linkClass} inline-block py-2.5`}
          >
            {block.text}
          </TrackedLink>
        </p>
      );
  }
}

/**
 * The hero illustration, after the visual brief in 03-copy.md S01: on the left an old grey program window, a
 * spreadsheet and a phone with messages; on the right one clean screen with two lists. Drawn shapes only, no
 * client, no data, no figures, no price. Decorative, so hidden from assistive tech.
 */
function HeroIllustration() {
  return (
    <div aria-hidden="true" className="mx-auto grid w-full max-w-lg grid-cols-[1fr_auto_1.3fr] items-center gap-3">
      <div className="space-y-3">
        {/* The old program window. */}
        <div className="rounded-md border border-gray-300 bg-gray-200 p-2 dark:border-gray-600 dark:bg-gray-700">
          <div className="mb-2 h-2 w-full rounded-sm bg-gray-400 dark:bg-gray-500"/>
          <div className="space-y-1.5">
            <div className="h-1.5 w-4/5 rounded-sm bg-gray-300 dark:bg-gray-600"/>
            <div className="h-1.5 w-3/5 rounded-sm bg-gray-300 dark:bg-gray-600"/>
            <div className="h-1.5 w-2/3 rounded-sm bg-gray-300 dark:bg-gray-600"/>
          </div>
        </div>
        {/* The spreadsheet. */}
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-gray-300 bg-gray-300 dark:border-gray-600 dark:bg-gray-600">
          {Array.from({length: 9}, (_, i) => (
            <span key={i} className={`h-3 ${i < 3 ? 'bg-emerald-100 dark:bg-emerald-900/50' : 'bg-white dark:bg-gray-800'}`}/>
          ))}
        </div>
        {/* The phone with messages. */}
        <div className="mx-auto w-16 rounded-xl border-2 border-gray-300 bg-white p-1.5 dark:border-gray-600 dark:bg-gray-800">
          <div className="mb-1 h-2 w-3/4 rounded-full bg-gray-200 dark:bg-gray-700"/>
          <div className="mb-1 ml-auto h-2 w-2/3 rounded-full bg-primary-200 dark:bg-primary-900"/>
          <div className="h-2 w-1/2 rounded-full bg-gray-200 dark:bg-gray-700"/>
        </div>
      </div>
      <span className="text-3xl font-bold text-primary-500 dark:text-primary-400">→</span>
      {/* One clean screen: a customer list and a stock list. */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-xl dark:border-gray-700 dark:bg-gray-900">
        <div className="mb-3 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-gray-600"/>
          <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-gray-600"/>
          <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-gray-600"/>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[0, 1].map((col) => (
            <ul key={col} className="space-y-2">
              <li className="h-3 rounded bg-primary-200 dark:bg-primary-900"/>
              {[0, 1, 2, 3].map((row) => (
                <li key={row} className="flex items-center gap-2 rounded-md bg-gray-50 px-2 py-1.5 dark:bg-gray-800">
                  <span className={`h-2 ${row % 2 ? 'w-1/2' : 'w-2/3'} rounded bg-gray-300 dark:bg-gray-600`}/>
                  <span className={`ml-auto h-2.5 w-2.5 flex-shrink-0 rounded-full ${col ? 'bg-amber-400' : 'bg-emerald-500'}`}/>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ReplaceOldSoftwareLanding({offer, language}: {offer: ReplaceOldSoftwareOffer; language: Language}) {
  const c = offer.copy[language];
  // GA4's offer_slug, as OfferLanding derives it: `replace-old-software`.
  const offerSlug = offer.slug.replace(/^offers\//, '');

  let band = 0;
  const bandClass = () => (band++ % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-950');

  return (
    <>
      {/* s01: the hero. Eyebrow, H1, subhead (the mechanism, stage 3), the button and the risk remover. No price. */}
      <section
        id={HERO_ID}
        className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800"
      >
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-200/60 blur-3xl dark:bg-primary-900/30"/>
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-secondary-200/60 blur-3xl dark:bg-secondary-900/30"/>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-20 sm:px-6 sm:pt-28 lg:grid-cols-2 lg:px-8 lg:pt-32">
          <div>
            <p className="mb-3 text-sm font-semibold text-primary-700 dark:text-primary-300 sm:mb-4">{c.eyebrow}</p>
            <h1 className="mb-4 text-2xl font-bold leading-tight text-gray-950 dark:text-white sm:mb-5 sm:text-4xl md:text-5xl">
              {c.title}
            </h1>
            <p className="mb-3 max-w-[60ch] text-sm leading-6 text-gray-700 dark:text-gray-300 sm:mb-4 sm:text-lg sm:leading-8 md:text-xl">{c.subhead}</p>
            {/* QA round 2 (2026-11-30, CRO4): the dated proof line sits above the button, so on a phone it is read in
                the first screen before the cookie banner's top edge, in both locales. */}
            {/* QA round 8 (2026-11-30, CRO4): data-sticky-guard keeps the sticky mobile bar off this line until it has
                scrolled above the bar's top (SheetToAppStickyCta.tsx). */}
            <p data-sticky-guard className="mb-4 max-w-[60ch] border-l-2 border-primary-400 pl-3 text-sm leading-6 text-gray-700 dark:border-primary-500 dark:text-gray-300">
              {c.heroProof}
            </p>
            {/* QA round 10 (2026-11-30, critic F1): at 375x667 on a first visit the el hero button sat wholly below the open
                cookie banner, and the sticky bar stays off while the proof line is in its band (round 8 guard). Below sm
                the H1 is text-2xl, the hero margins are one step smaller and the button is text-base with less padding, so the button sits above the banner in
                both locales; from sm up nothing changes. */}
            <CtaButton label={c.button} location="hero" language={language} offerSlug={offerSlug}/>
            {/* QA round 8 (2026-11-30, critic HS2): the risk remover names the guarantee's two cases, in two short
                paragraphs ("\n\n") so neither runs past 4 lines at 375 px. */}
            {paragraphs(c.riskRemover).map((part, i) => (
              <p key={part} className={`${i === 0 ? 'mt-4' : 'mt-2'} text-sm font-medium text-gray-600 dark:text-gray-400`}>{part}</p>
            ))}
          </div>
          <HeroIllustration/>
        </div>
      </section>

      {c.sections.map((section) => {
        if (section.kind === 'cta') {
          return (
            <section key={section.id} id={section.id} className={`${bandClass()} py-14 md:py-20`}>
              <div className="mx-auto max-w-[65ch] px-4 text-center sm:px-6">
                {paragraphs(section.text).map((part, i) => (
                  <p key={part} className={`text-xl font-semibold leading-8 text-gray-950 dark:text-white ${i > 0 ? 'mt-3' : ''}`}>
                    {part}
                  </p>
                ))}
                <div className="mt-8">
                  <CtaButton label={c.button} location={section.id} language={language} offerSlug={offerSlug}/>
                </div>
              </div>
            </section>
          );
        }

        if (section.kind === 'faq') {
          return (
            <section key={section.id} id={section.id} className={`${bandClass()} py-16 md:py-24`}>
              <div className="mx-auto max-w-[65ch] px-4 sm:px-6">
                <h2 className="mb-10 text-3xl font-bold text-gray-950 dark:text-white md:text-4xl">{section.title}</h2>
                <dl className="space-y-8">
                  {c.faqs.map((faq) => (
                    <div key={faq.q}>
                      <dt className="mb-2 text-lg font-semibold text-gray-950 dark:text-white">{faq.q}</dt>
                      <dd className="space-y-3 text-base leading-7 text-gray-700 dark:text-gray-300 md:text-lg md:leading-8">
                        {paragraphs(faq.a).map((part) => (
                          <p key={part}>{part}</p>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          );
        }

        // The diagram and the before/after columns need more width than the 65ch prose measure.
        const wide = section.blocks.some((b) => b.type === 'diagram' || b.type === 'columns');
        return (
          <section key={section.id} id={section.id} className={`${bandClass()} scroll-mt-24 py-16 md:py-24`}>
            <div className={`mx-auto px-4 sm:px-6 ${wide ? 'max-w-6xl' : 'max-w-[65ch]'}`}>
              <h2 className={`mb-8 text-3xl font-bold text-gray-950 dark:text-white md:text-4xl ${wide ? 'max-w-[30ch]' : ''}`}>
                {section.title}
              </h2>
              <div className="space-y-5 text-lg leading-8 text-gray-700 dark:text-gray-300">
                {section.blocks.map((block, i) => (
                  <div key={`${section.id}-${i}`} className={wide && block.type === 'p' ? 'max-w-[65ch]' : undefined}>
                    <BlockView block={block} language={language} offerSlug={offerSlug}/>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* S18 block 3: the form section, the page's one destination. `questionMarker` tells this page's leads apart
          in the shared inbox. Fields: name, email, company (the site's labels), the program or process to replace
          (the message field relabelled) and the budget band (required single choice, offer.yaml
          qualification.questions[2]). Since 2026-11-30 (offer-os smb-go-to-2026-12 D68) there is no "How did you hear
          about us?" field: `leadSourceMarker` sends the question marker, plus any utm_* of the link, as the inbox's
          `Lead source:` line in its place. Everything rides through
          src/lib/formDelivery.ts with the honeypot and elapsed_ms, as every form does. The booking line under the
          form is BOOKING_URL (src/lib/booking.ts); after a send with "under 5k" it hides and the success line says
          we reply by email (offer.yaml qualification.rule: under 5k gets no call), the build option 02-architecture.md
          left to G7. Since QA round 1 (2026-11-30, F10) the line shows only after a send with a 5-10k or higher band,
          so nobody books the call before the form has qualified them, and the page has one destination until then. */}
      <section id={FORM_ID} className={`${bandClass()} scroll-mt-24 py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-[65ch] text-center">
            <h2 className={`${c.formSubhead ? 'mb-4' : ''} text-3xl font-bold text-gray-950 dark:text-white md:text-4xl`}>{c.formTitle}</h2>
            {c.formSubhead ? <p className="text-lg leading-8 text-gray-700 dark:text-gray-300">{c.formSubhead}</p> : null}
          </div>
          <div className="mx-auto max-w-2xl">
            <ContactForm
              languageOverride={language}
              hideTitle
              presetQuestion={offer.questionMarker}
              leadSourceMarker={offer.questionMarker}
              offerSlug={offerSlug}
              emailLabelOverride={c.formEmailLabel}
              companyLabelOverride={c.formCompanyLabel}
              messageLabelOverride={c.formMessageLabel}
              messagePlaceholderOverride={c.formMessagePlaceholder}
              messageRequiredErrorOverride={c.formMessageRequired}
              messageInboxLabel="Program or process to replace"
              choiceQuestion={{
                label: c.budget.label,
                requiredError: c.budget.requiredError,
                inboxLabel: 'Budget band',
                options: c.budget.options.map((o) => ({
                  value: o.value,
                  label: o.label,
                  ...(o.under5k ? {successMessage: c.formSuccessUnder5k, hidesBookingLine: true} : {})
                }))
              }}
              submitLabelOverride={c.formSubmit}
              successMessageOverride={c.formSuccess}
              sendErrorOverride={c.formSendError}
              microcopyUnderButton={c.formMicrocopy}
              hideSamplePlaceholders
              bookingLine={{
                before: c.bookingBefore,
                link: c.bookingLink,
                after: c.bookingAfter,
                href: BOOKING_URL,
                ctaLocation: 'form-calendly',
                afterSendOnly: true
              }}
            />
          </div>
        </div>
      </section>

      {/* The reviews about the three projects S09 links. Below the form: a Google review's card links off site.
          Renders nothing until a review in src/data/reviews.ts names one of them. */}
      <ReviewSlot language={language} page="offers/replace-old-software"/>

      {/* ~~Where this offer sits: the offer graph's foot nav~~ removed 2026-11-30 on this page only (offer-os SMB plan
          D77, Charis). */}

      <SheetToAppStickyCta label={c.button} heroId={HERO_ID} formId={FORM_ID} language={language} offerSlug={offerSlug}/>
    </>
  );
}
