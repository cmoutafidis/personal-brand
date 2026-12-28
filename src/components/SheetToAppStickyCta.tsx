'use client';

import React, {useEffect, useRef, useState} from 'react';
import TrackedLink from '@/components/TrackedLink';
import {CTA_CLICK_EVENT} from '@/utils/gtag';
import type {Language} from '@/types/language';

// 2026-11-30: the sheet-to-app page is retired (offer-os gtm/smb-go-to-2026-12 D34); this bar keeps its name and
// serves /offers/atlas and /offers/replace-old-software (ReplaceOldSoftwareLanding.tsx).
// The sticky mobile bar of the sheet-to-app page (02-architecture.md, CTA plan: "a sticky bar with
// the same button, shown once the hero scrolls out"). Phones only. It hides again once the form
// section is on screen, so it never covers the form it points at. It sits at z-40, below the
// cookie banner (z-60), so the banner stays readable while it is open. Since 2026-11-30 (offer-os
// legacy-replacement QA round 1, CRO2) it rides on top of the open banner, using the --consent-h height
// CookieConsent sets on <html>, so the banner no longer covers it on a first visit.
// Since 2026-11-30 (legacy-replacement QA round 7, critic F4) it also shows while the hero's own button is not
// fully visible above the open cookie banner: at 375x667 the banner covered that button on a first visit, and the
// bar used to wait for the whole hero to scroll out.
// Since 2026-11-30 (legacy-replacement QA round 8, CRO4) it never covers hero text marked data-sticky-guard (the hero
// proof line): at 375x667 on a first visit the round-7 bar sat over that line. While any guarded element still
// reaches into the band the bar would occupy, the bar stays hidden; it shows once the line has scrolled above the
// bar's top. A hero with no guarded element (/offers/atlas) keeps the round-7 behaviour.

export default function SheetToAppStickyCta({
  label,
  heroId,
  formId,
  language,
  offerSlug
}: {
  label: string;
  heroId: string;
  formId: string;
  language: Language;
  offerSlug: string;
}) {
  const [visible, setVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const form = document.getElementById(formId);
    if (!hero || !form) return;

    const heroButton = hero.querySelector<HTMLElement>(`a[href="#${formId}"]`);
    const root = document.documentElement;

    const update = () => {
      const heroOut = hero.getBoundingClientRect().bottom <= 0;
      const formReached = form.getBoundingClientRect().top < window.innerHeight;
      // The part of the viewport the cookie banner leaves free (--consent-h is 0 once it closes).
      const consentH = parseFloat(getComputedStyle(root).getPropertyValue('--consent-h')) || 0;
      let heroButtonHidden = false;
      if (heroButton) {
        const r = heroButton.getBoundingClientRect();
        heroButtonHidden = r.top < 0 || r.bottom > window.innerHeight - consentH;
      }
      // The band the bar occupies when shown: from its top edge to the banner's top edge (offsetHeight ignores the
      // translate that hides it). Any guarded hero text inside that band keeps the bar hidden (QA round 8, CRO4).
      const barH = barRef.current?.offsetHeight ?? 0;
      const bandBottom = window.innerHeight - consentH;
      const bandTop = bandBottom - barH;
      const coversGuarded = Array.from(hero.querySelectorAll<HTMLElement>('[data-sticky-guard]')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > bandTop && r.top < bandBottom;
      });
      setVisible((heroOut || heroButtonHidden) && !coversGuarded && !formReached);
    };

    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    // The banner opens and closes without a scroll: re-check when CookieConsent changes <html>'s style or data.
    const observer = new MutationObserver(update);
    observer.observe(root, {attributes: true, attributeFilter: ['style', 'data-consent-open']});
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, [heroId, formId]);

  return (
    <div
      ref={barRef}
      aria-hidden={!visible}
      style={{bottom: 'var(--consent-h, 0px)'}}
      className={`fixed inset-x-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] backdrop-blur transition-transform duration-200 dark:border-gray-800 dark:bg-gray-900/95 md:hidden ${
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
    >
      <TrackedLink
        event={CTA_CLICK_EVENT}
        params={{cta_location: 'sticky-mobile', locale: language, offer_slug: offerSlug}}
        href={`#${formId}`}
        tabIndex={visible ? 0 : -1}
        className="flex w-full items-center justify-center rounded-lg bg-primary-600 px-4 py-3 text-center text-base font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
      >
        {label}
      </TrackedLink>
    </div>
  );
}
