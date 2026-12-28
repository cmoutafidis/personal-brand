"use client";

import React, {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {AlertCircle, CheckCircle, Send} from 'lucide-react';
import {useLanguage} from '@/context/LanguageContext';
import {createTranslationFunction} from "@/translations";
import {BOOKING_CLICK_EVENT, CONTACT_FORM_EVENT, reportConversion, trackEvent} from '@/utils/gtag';
import {Language} from '@/types/language';
import {sendForm} from '@/lib/formDelivery';
import {ATLAS_PATH, ATLAS_THANK_YOU} from '@/data/offers/atlas';

/** One option of a required single-choice question. `value` is the English text the inbox receives. */
export type ChoiceOption = {
  value: string;
  label: string;
  /** Shown in place of the page's success message after a send with this option chosen. */
  successMessage?: string;
  /** After a send with this option chosen, the booking line under the form hides. */
  hidesBookingLine?: boolean;
};

/** The booking line under the form card: `before`, the link, `after`. Each click is a booking_click. */
export type BookingLine = {
  before: string;
  link: string;
  after: string;
  href: string;
  ctaLocation: string;
  /** Shown only after a successful send whose choice does not hide it (2026-11-30, /offers/replace-old-software QA round 1, F10). */
  afterSendOnly?: boolean;
};

interface ContactFormProps {
  languageOverride?: Language;
  hideTitle?: boolean;
  /** When set, the question field is hidden and this value is sent as `question` (lead-source marker). */
  presetQuestion?: string;
  /** When true, the message field is optional and skipped during validation. */
  messageOptional?: boolean;
  /** Visible labels for the three fixed fields, where a page's copy names them itself (added 2026-09-30 for /offers/sheet-to-app). */
  nameLabelOverride?: string;
  emailLabelOverride?: string;
  companyLabelOverride?: string;
  messageLabelOverride?: string;
  messagePlaceholderOverride?: string;
  /** The whole error line when the message field is empty, for a page whose message label does not read with "is required" (added 2026-09-30). */
  messageRequiredErrorOverride?: string;
  submitLabelOverride?: string;
  successMessageOverride?: string;
  /** A line rendered directly under the submit button, above the consent line (added 2026-09-30 for /offers/sheet-to-app). */
  microcopyUnderButton?: string;
  /** Leaves the name, email and company inputs without the site's sample placeholders, for a page whose copy gives none. */
  hideSamplePlaceholders?: boolean;
  /** Sent to GA4 as `offer_slug` on contact_form_submit, e.g. `business-process-audit`. */
  offerSlug?: string;
  /** Tighter spacing and a three row message box, for the homepages' closing band (2026-10-22, offer-os broad home BR-G05). */
  compact?: boolean;
  /**
   * Added 2026-11-30 for /offers/replace-old-software (offer-os SMB plan G7): a required single-choice question,
   * rendered as radio buttons after the message field (that page's budget band). The answer rides in `message` as
   * the labelled English line `<inboxLabel>: <value>`, as the endpoint emails no other key (src/lib/formDelivery.ts).
   */
  choiceQuestion?: {label: string; requiredError: string; inboxLabel: string; options: ChoiceOption[]};
  /** The English label the message rides under in the inbox, for a page whose message field asks one question (2026-11-30). */
  messageInboxLabel?: string;
  /** The whole error line when the send fails, for a page whose copy writes its own (2026-11-30). */
  sendErrorOverride?: string;
  /** A booking line rendered under the form card (2026-11-30), hidden after a send whose choice says so. */
  bookingLine?: BookingLine;
  /**
   * Added 2026-11-30 for /offers/replace-old-software (offer-os gtm/smb-go-to-2026-12 DECISIONS.md D68, Charis): when
   * set, the "How did you hear about us?" field is not rendered or required, and the inbox gets the line
   * `Lead source: <leadSourceMarker>` instead, followed by the page link's utm_* parameters when it carries any. D68
   * tracks that page's source from the link and the question marker. Every other caller keeps the heard-about field.
   */
  leadSourceMarker?: string;
}

/** The utm_* parameters of the page link, as `key=value` pairs, or '' when it carries none (D68 lead source). */
function utmFromLocation(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    return Array.from(params.entries())
      .filter(([key]) => key.toLowerCase().startsWith('utm_'))
      .map(([key, value]) => `${key}=${value}`)
      .join(', ');
  } catch {
    return '';
  }
}

export default function ContactForm({
  languageOverride,
  hideTitle = false,
  presetQuestion,
  messageOptional = false,
  nameLabelOverride,
  emailLabelOverride,
  companyLabelOverride,
  messageLabelOverride,
  messagePlaceholderOverride,
  messageRequiredErrorOverride,
  submitLabelOverride,
  successMessageOverride,
  microcopyUnderButton,
  hideSamplePlaceholders = false,
  offerSlug,
  compact = false,
  choiceQuestion,
  messageInboxLabel,
  sendErrorOverride,
  bookingLine,
  leadSourceMarker
}: ContactFormProps = {}) {
  const {language: contextLanguage} = useLanguage();
  const language = languageOverride ?? contextLanguage;

  const t = createTranslationFunction(language);

  // Form state.
  //
  // `heardAbout` is state only and is NOT a key of its own in the request body. The endpoint emails
  // name, email, company, question and message and ignores every other key, so the answer
  // rides at the end of `message`. It is asked because roughly 70-80% of B2B journeys strip
  // referrer data: someone who sees a post, searches the name days later and fills this form
  // arrives in analytics as "direct", and the content programme then gets judged on numbers that
  // cannot tell it apart from luck.
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    question: '',
    message: '',
    heardAbout: ''
  });

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // The Atlas line (offer-os gtm/atlas/DECISIONS.md AT-D9). Set on the first success and never
  // cleared, so it stays on screen after the success message above it hides. Since 2026-10-28 (AI-3) that
  // happens when the reader starts a new message, not after 5 seconds.
  const [showAtlasLine, setShowAtlasLine] = useState(false);
  // The choice question's answer (2026-11-30), and the option of the last successful send, which picks the success
  // message and whether the booking line stays. Kept apart from formData so the handlers above stay as they were.
  const [choice, setChoice] = useState('');
  const [sentChoice, setSentChoice] = useState<ChoiceOption | undefined>(undefined);

  // Spam screening, added 2026-10-08. `website` carries a honeypot nobody sees (its input is named `leave_empty`, a name password managers do not fill), and `elapsed_ms` is how
  // long the form was on screen before the submit; the endpoint drops a filled honeypot or a submit
  // under three seconds without emailing it. Both are read from the DOM and the clock, never state.
  const honeypot = useRef<HTMLInputElement>(null);
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = performance.now();
  }, []);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {name, value} = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (submitError) {
      setSubmitError('');
    }
    // A new message starts: the last success message goes (AI-3).
    if (submitSuccess) {
      setSubmitSuccess(false);
    }
  };

  // Validate form
  const validateForm = () => {
    const {name, email, company, question, message, heardAbout} = formData;

    if (!name.trim()) {
      setSubmitError((nameLabelOverride ?? t('contact.form.name')) + ' ' + t('contact.form.error.required'));
      return false;
    }

    if (!email.trim()) {
      setSubmitError((emailLabelOverride ?? t('contact.form.email')) + ' ' + t('contact.form.error.required'));
      return false;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setSubmitError(t('contact.form.error.email'));
      return false;
    }

    if (!company.trim()) {
      setSubmitError((companyLabelOverride ?? t('contact.form.company')) + ' ' + t('contact.form.error.required'));
      return false;
    }

    if (!presetQuestion && !question.trim()) {
      setSubmitError(t('contact.form.question') + ' ' + t('contact.form.error.required'));
      return false;
    }

    if (!messageOptional && !message.trim()) {
      setSubmitError(
        messageRequiredErrorOverride ??
          (messageLabelOverride ?? t('contact.form.message')) + ' ' + t('contact.form.error.required')
      );
      return false;
    }

    if (choiceQuestion && !choiceQuestion.options.some((o) => o.value === choice)) {
      setSubmitError(choiceQuestion.requiredError);
      return false;
    }

    // Required on every caller, including the ones that relax `message` and preset `question`. Until 2026-11-30 there
    // was deliberately no prop to switch it off: an opt-out is the hole through which this measurement quietly stops
    // covering the surfaces that matter most. D68 (Charis, 2026-11-30) made one exception, /offers/replace-old-software,
    // which sends `leadSourceMarker` in its place, so the measurement still covers that page.
    if (!leadSourceMarker && !heardAbout.trim()) {
      setSubmitError(t('contact.form.heardAbout.error'));
      return false;
    }

    return true;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset states
    setSubmitError('');
    setSubmitSuccess(false);

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // The attribution answer is appended to `message` rather than sent as its own key, and the
    // label is English on both locales so every submission reads the same way in one inbox.
    // Joined through filter(Boolean) because `messageOptional` callers can leave the message
    // empty, and a body that opens with two blank lines is a worse record than a short one.
    // 2026-11-30: a relabelled message rides under its English label, and the choice question's answer as its own
    // labelled line, so the inbox reads the same in both locales (the Atlas form's convention).
    const chosen = choiceQuestion?.options.find((o) => o.value === choice);
    const message = formData.message.trim();
    const utm = leadSourceMarker ? utmFromLocation() : '';
    const messageWithAttribution = [
      messageInboxLabel && message ? `${messageInboxLabel}: ${message}` : message,
      choiceQuestion && chosen ? `${choiceQuestion.inboxLabel}: ${chosen.value}` : '',
      leadSourceMarker
        ? `Lead source: ${leadSourceMarker}${utm ? ` (${utm})` : ''}`
        : `How did you hear about us: ${formData.heardAbout.trim()}`
    ].filter(Boolean).join('\n\n');

    try {
      // The shared delivery path (src/lib/formDelivery.ts), the same one the Atlas form uses.
      await sendForm({
        name: formData.name.trim(),
        email: formData.email.trim(),
        company: formData.company.trim(),
        message: messageWithAttribution,
        question: presetQuestion || formData.question.trim(),
        website: honeypot.current?.value ?? '',
        elapsed_ms: Math.round(performance.now() - shownAt.current)
      });

      // Success
      setSubmitSuccess(true);
      setShowAtlasLine(true);
      setSentChoice(chosen);
      reportConversion();
      // GA4, added 2026-09-30. Every form on the site renders this component, so this one call
      // covers all of them. `form_location` is the question marker, the same value the inbox uses
      // to tell the surfaces apart. Nothing the visitor typed is sent: the heard-about answer goes
      // to the inbox alone, as the privacy policy describes.
      trackEvent(CONTACT_FORM_EVENT, {
        locale: language,
        offer_slug: offerSlug,
        form_location: presetQuestion || 'contact'
      });
      setFormData({
        name: '',
        email: '',
        company: '',
        question: '',
        message: '',
        heardAbout: ''
      });
      setChoice('');

      // The success message stays until the reader starts a new message (handleInputChange) or leaves.
      // It hid after 5 seconds until 2026-10-28 (offer-os gtm/seo-plan-2026-10 C1, AI-3), so a reader who
      // looked away never saw that the message went through.

    } catch (error) {
      console.error('Form submission error:', error);
      if (sendErrorOverride) {
        setSubmitError(sendErrorOverride);
      } else if (error instanceof Error) {
        setSubmitError(`${t('contact.form.error.failed')}: ${error.message}`);
      } else {
        setSubmitError(t('contact.form.error.failed'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        {!hideTitle && (
          <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">{t('contact.form.title')}</h3>
        )}

        {/* Success Message */}
        {submitSuccess && (
          <div
            role="status"
            className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg flex items-center space-x-3">
            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0"/>
            <p className="text-green-800 dark:text-green-200">
              {sentChoice?.successMessage ?? successMessageOverride ?? t('contact.form.success')}
            </p>
          </div>
        )}

        {/* 2026-10-18 (offer-os gtm/atlas/DECISIONS.md AT-D9, AT-D10): every form's thank-you
            surface carries one qualifying line linking to Atlas, with the staff threshold only.
            Every form on the site renders this component, so this one block covers all of them,
            the Sheet-to-App forms included: AT-D29 confirms the line there, because it opens with
            the qualifier, and it renders after a send only, never in a page body (AT-D8 holds).
            It sits outside the success message, which hides once the reader starts a new message (AI-3,
            2026-10-28), so it stays on screen to click.
            Copy verbatim from offer-os offers/fiji-solutions--atlas/03-copy.md. */}
        {showAtlasLine && (
          <p className="mb-6 text-base leading-7 text-gray-700 dark:text-gray-300">
            {ATLAS_THANK_YOU[language].before}{' '}
            <Link
              href={`/${language}/${ATLAS_PATH}`}
              className="font-medium text-primary-600 underline underline-offset-4 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
            >
              {ATLAS_THANK_YOU[language].link}
            </Link>
          </p>
        )}

        {/* Error Message */}
        {submitError && (
          <div
            role="alert"
            className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center space-x-3">
            <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0"/>
            <p className="text-red-800 dark:text-red-200">{submitError}</p>
          </div>
        )}

        {/* noValidate: the fields carry `required` and `autoComplete` for autofill, assistive tech and agents (C1, AI-2,
            2026-10-28), but validateForm stays the one that speaks, in the page's language and with each offer's own
            wording. Without it the browser's bubble, in the browser's language, would block the submit first. */}
        <form noValidate onSubmit={handleSubmit} className={compact ? 'space-y-4' : 'space-y-6'}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {nameLabelOverride ?? t('contact.form.name')} *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder={hideSamplePlaceholders ? undefined : t('contact.form.name.placeholder')}
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {emailLabelOverride ?? t('contact.form.email')} *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder={hideSamplePlaceholders ? undefined : t('contact.form.email.placeholder')}
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {companyLabelOverride ?? t('contact.form.company')} *
            </label>
            <input
              type="text"
              id="company"
              name="company"
              autoComplete="organization"
              required
              value={formData.company}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder={hideSamplePlaceholders ? undefined : t('contact.form.company.placeholder')}
              disabled={isSubmitting}
            />
          </div>

          {!presetQuestion && (
            <div>
              <label htmlFor="question" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('contact.form.question')} *
              </label>
              <textarea
                id="question"
                name="question"
                required
                rows={1}
                value={formData.question}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder={t('contact.form.question.placeholder')}
                disabled={isSubmitting}
              ></textarea>
            </div>
          )}

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {messageLabelOverride ?? t('contact.form.message')}{!messageOptional && ' *'}
            </label>
            <textarea
              id="message"
              name="message"
              required={!messageOptional}
              rows={compact ? 3 : 4}
              value={formData.message}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder={messagePlaceholderOverride ?? t('contact.form.message.placeholder')}
              disabled={isSubmitting}
            ></textarea>
          </div>

          {choiceQuestion && (
            <fieldset>
              <legend className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {choiceQuestion.label} *
              </legend>
              <div className="space-y-2">
                {choiceQuestion.options.map((option, i) => (
                  <label
                    key={option.value}
                    htmlFor={`choice-${i}`}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 has-[:checked]:border-primary-500 has-[:checked]:ring-2 has-[:checked]:ring-primary-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  >
                    <input
                      type="radio"
                      id={`choice-${i}`}
                      name="choice"
                      value={option.value}
                      required
                      checked={choice === option.value}
                      onChange={() => {
                        setChoice(option.value);
                        if (submitError) setSubmitError('');
                        if (submitSuccess) setSubmitSuccess(false);
                      }}
                      className="h-4 w-4 accent-primary-600"
                      disabled={isSubmitting}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {/* Last on the form on purpose. It is the one question here that serves us rather than
              the reader, so it does not stand between them and the message they came to write.
              Free text rather than a dropdown: a fixed list of channels only ever answers which
              of the ones we thought of it was, and this exists to catch the ones we did not.
              Not rendered when `leadSourceMarker` is set (D68, 2026-11-30). */}
          {!leadSourceMarker && (
          <div>
            <label htmlFor="heardAbout" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('contact.form.heardAbout')} *
            </label>
            <input
              type="text"
              id="heardAbout"
              name="heardAbout"
              required
              value={formData.heardAbout}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder={t('contact.form.heardAbout.placeholder')}
              disabled={isSubmitting}
            />
          </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                {t('contact.form.sending')}
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2"/>
                {submitLabelOverride ?? t('contact.form.send')}
              </>
            )}
          </button>

          {microcopyUnderButton && (
            <p className="text-center text-sm font-medium leading-6 text-gray-700 dark:text-gray-300">
              {microcopyUnderButton}
            </p>
          )}

          {/* The honeypot. Off screen rather than display:none, which some bots skip. Never the form's
              first child: space-y-6 would then add a gap above the name field. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="leave-empty">Leave this field empty</label>
            <input type="text" id="leave-empty" name="leave_empty" ref={honeypot} tabIndex={-1} autoComplete="off" data-1p-ignore="" data-lpignore="true" data-bwignore="true" data-form-type="other" defaultValue=""/>
          </div>

          {/* Added 2026-08-15: this form sends a name, an email and a company name to a
              third-party endpoint. The page it sits on now says so and links to the policy. */}
          <p className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400">
            {t('contact.form.consent')}{' '}
            <Link
              href={`/${language}/privacy-policy`}
              className="inline-block py-3.5 underline underline-offset-2 hover:text-gray-700 dark:hover:text-gray-200"
            >
              {t('contact.form.consent.link')}
            </Link>
          </p>
        </form>
      </div>
      {/* 2026-11-30 (/offers/replace-old-software): the booking line under the card. It hides after a send whose
          option says so (that page: under 5k gets a reply by email, not a call, offer.yaml qualification.rule). */}
      {bookingLine &&
        (bookingLine.afterSendOnly
          ? submitSuccess && !sentChoice?.hidesBookingLine
          : !(submitSuccess && sentChoice?.hidesBookingLine)) && (
        <p className="mt-4 text-center text-sm leading-6 text-gray-600 dark:text-gray-400">
          {bookingLine.before}
          <a
            href={bookingLine.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent(BOOKING_CLICK_EVENT, {cta_location: bookingLine.ctaLocation, locale: language, offer_slug: offerSlug})
            }
            className="inline-block py-3 font-medium text-primary-600 underline underline-offset-4 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          >
            {bookingLine.link}
          </a>
          {bookingLine.after}
        </p>
      )}
    </div>
  );
}
