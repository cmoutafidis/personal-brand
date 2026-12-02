import type {Metadata} from 'next';
import ReplaceOldSoftwareLanding from '@/components/ReplaceOldSoftwareLanding';
import AtlasFooter from '@/components/AtlasFooter';
import replaceOldSoftware from '@/data/offers/replace-old-software';
import {buildOfferMetadata, offerSchema} from '@/lib/offerSchema';
import {jsonLd} from '@/lib/jsonLd';

// «Το δικό σου πρόγραμμα, αντί για το παλιό» / "Your own program, in place of the old one" (D78; ~~"Version 1:
// The Replacement Build"~~), built 2026-11-30 in goal G7 of
// offer-os gtm/smb-go-to-2026-12 (D59, D60). It replaces five retired offers, whose URLs redirect here
// (next.config.ts, D62). Everything on it comes from src/data/offers/replace-old-software.ts and
// src/components/ReplaceOldSoftwareLanding.tsx. Metadata and JSON-LD carry no price (offerSchema.ts emits a Service
// node with no `offers`, and no FAQPage, since faqFreeze.ts lists this page nowhere).

export const metadata: Metadata = buildOfferMetadata(replaceOldSoftware, 'en');

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: jsonLd(offerSchema(replaceOldSoftware, 'en'))}}
      />
      <ReplaceOldSoftwareLanding offer={replaceOldSoftware} language="en"/>
      {/* The page collects a name, an email and a company name, so it needs the privacy-policy link. Since QA round 1
          (2026-11-30, offer-os 04-qa.md CRO1 and the 375px tap-target check) it gets the reduced footer the Atlas page
          uses: privacy policy and legal page only, 44px tap targets, none of the shared footer's 18 exits. */}
      <AtlasFooter language="en"/>
    </>
  );
}
