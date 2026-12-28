import type {ReplaceOldSoftwareOffer} from '@/components/ReplaceOldSoftwareLanding';

// «Το δικό σου πρόγραμμα, αντί για το παλιό» / "Your own program, in place of the old one", the Greek entry offer
// (English name since 2026-11-30, offer-os SMB plan D78: ~~"Version 1: The Replacement Build"~~, D40's working name).
// Built 2026-11-30 in goal G7 of offer-os `gtm/smb-go-to-2026-12/plan/PLAN.md` (DECISIONS.md D32 to D45, D50,
// D59 to D63), from the offer-os record `offers/fiji-solutions--legacy-replacement`. Every page string below is
// copied verbatim from its 03-copy.md, per locale (Greek first and primary, D59), and the metadata from offer.yaml
// `seo`. To change a line, change it in 03-copy.md first (Greek through the greek-copy skill) and copy it here;
// this file is never the place a sentence is written.
//
// It replaces six retired offers (D34): sheet-to-app, software-prototype, ai-prototype, ai-development-sprint and
// ai-agent redirect here, website-google-ads to /offers/website-seo (D62, next.config.ts). Every site link to the six
// points here or to website-seo since the same change (D61).
//
// RE-TERMED 2026-12-28 to match the PDF the Meta leads receive (lead-magnet-2026-12-01.pdf, chapters 3, 4 and 6), on
// Charis's word the same day ("Change stuff to match Pdf"): free demo before signing; one fixed price agreed before the
// work starts; the first working version, the core of the process only, within one week of the start, then small rounds of
// changes up to the full program; money back if we do not deliver or if at any time the client is not satisfied with
// working with us. Kept from the standard client offer, because the PDF is silent on them: 50% at signing and 50% at
// delivery, the VAT line, the 10 working days for approval, and hosting and maintenance in the price until 12 months
// after approval, then Care or Evolve (the PDF names no end). Every changed line still has to be copied back into
// 03-copy.md.
//
// WORDS. "The first version" is ONLY the one-week core. "Your program" / "the full program" is everything the written
// offer lists: the second half, the approval and the 12 months all hang on that, never on the first version.
//
// PRICES, S12 only: the first project's range, 8.000 € to 10.000 €, from chapter 6 of the PDF, and Care and Evolve.
// Change the range together with the PDF, the plans together with the client-offer templates. Never a price per feature
// or part. Never in the hero, an FAQ answer, the metadata, the og alt text or the
// JSON-LD. The form's budget options are the buyer's own budget bands, not our price.
//
// NEVER on this page (ADR-050): running the program anywhere but on our servers, or a fee for installing it.
//
// PAP CENTER. Charis, 2026-12-28: "PAP Center project is delivered and they use it every day". We built its CRM to
// replace a Windows XP program: started July 2026, delivered December 2026, used by the staff every day. Never a
// September go-live, weekly changes, ongoing work or data entered by hand.
//
// SPEED ANCHOR (rule 6). "Within one week of the start", always for the first working version; S05 box 4 says what the
// start is. The full program carries no number: it depends on the size of the process and the rounds of changes.
//
// The form has 5 fields with no "How did you hear about us?" (D68: the component passes `questionMarker` as
// ContactForm's `leadSourceMarker`). "\n\n" inside a string renders as separate paragraphs, so none runs long on a
// phone; the S07 and S16 tables stack there (`stackOnPhone`).
//
// No FAQPage node: src/lib/faqFreeze.ts blocks new ones, so the FAQ renders as HTML only.

/** The project page S09 links, in the reader's locale (02-architecture.md, Attention ratio). New Era Learning
 *  left S09 on 2026-11-30 with the D78 trim, Ο Τόπος Μου the same day in QA round 10 (critic HS1). */
const PROJECT = {
  papCenter: {en: '/en/projects/pap-center-crm', el: '/el/projects/pap-center-crm'}
} as const;

const replaceOldSoftware: ReplaceOldSoftwareOffer = {
  slug: 'offers/replace-old-software',
  // The lead-source marker in the shared inbox and GA4's form_location (02-architecture.md, CTA plan).
  questionMarker: 'offer-replace-old-software',
  serviceType: 'Custom Software Development',
  copy: {
    el: {
      // offer.yaml seo.title.el (57 characters). The description changed 2026-12-28 with the terms; copy it into offer.yaml.
      metaTitle: 'Το δικό σου πρόγραμμα, αντί για το παλιό | Fiji Solutions',
      metaDescription:
        'Αφήνεις το παλιό πρόγραμμα, το Excel και τα μηνύματα για ένα δικό σου σύστημα, δίπλα στο ERP σου. Βλέπεις δωρεάν το demo σου πριν υπογράψεις οτιδήποτε.',
      // offer.yaml seo.primary_keyword and the Greek seo.secondary_keywords.
      metaKeywords:
        'αντικατάσταση προγράμματος, excel σε εφαρμογή, κατασκευή εφαρμογών, ανάπτυξη λογισμικού, custom software, εταιρεία λογισμικού',
      // The site card (defaultOgImage) with the H1 as its text, on the pattern of the other offers. No price.
      ogAlt: 'Fiji Solutions: Το δικό σου πρόγραμμα, αντί για το παλιό. Βλέπεις το demo σου πριν πληρώσεις οτιδήποτε.',

      // S01. The eyebrow is also the anchor text of every link to this page (offerLinks.ts reads `eyebrow`).
      eyebrow: 'Για επιχειρήσεις που δουλεύουν ακόμα με παλιό πρόγραμμα, με Excel και με μηνύματα',
      title: 'Το δικό σου πρόγραμμα, αντί για το παλιό. Βλέπεις το demo σου πριν πληρώσεις οτιδήποτε.',
      subhead:
        'Το demo είναι δωρεάν. Αν σου κάνει, παίρνεις γραπτή προσφορά με μία σταθερή τιμή, και υπογράφεις μόνο αν συμφωνείς.',
      button: 'Κλείνω τη δωρεάν κλήση των 30 λεπτών',
      riskRemover: 'Αν δεν παραδώσουμε, ή αν οποιαδήποτε στιγμή δεν σε ικανοποιεί η συνεργασία μας, παίρνεις πίσω τα χρήματά σου.\n\nΗ εγγύηση γράφεται στη σύμβαση.',
      heroProof: 'Το προσωπικό του PAP Center χρησιμοποιεί κάθε μέρα το CRM που φτιάξαμε για να αντικαταστήσει ένα πρόγραμμα για Windows XP. Το παραδώσαμε τον Δεκέμβριο του 2026.',

      sections: [
        {
          kind: 'content',
          id: 's06-transformation',
          title: 'Αφήνεις το παλιό πρόγραμμα, το Excel και τα μηνύματα για ένα δικό σου πρόγραμμα',
          blocks: [
            {
              type: 'columns',
              items: [
                {
                  lead: 'Σήμερα:',
                  text: 'Η δουλειά μοιράζεται σε ένα παλιό πρόγραμμα, σε Excel, σε σημειώσεις και σε μηνύματα στο κινητό.\n\nΚαι το παλιό πρόγραμμα μπορεί μια μέρα να σταματήσει να δουλεύει.'
                },
                {
                  lead: 'Μετά:',
                  text: 'Οι υπάλληλοί σου δουλεύουν σε ένα πρόγραμμα που ακολουθεί τη δική σου διαδικασία, όπως την έχεις ήδη δοκιμάσει με κλικ στο demo σου.\n\nΤο ERP σου μένει ως έχει, και η τιμολόγηση και το myDATA μένουν σε αυτό.'
                }
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's05-mechanism',
          title: 'Πρώτα βλέπεις το demo σου, μετά υπογράφεις',
          blocks: [
            {
              type: 'diagram',
              boxes: [
                {title: 'Η κλήση των 30 λεπτών, δωρεάν.', text: 'Βλέπουμε μαζί το πρόγραμμα ή τη διαδικασία που σε δυσκολεύει περισσότερο.'},
                {title: 'Το demo σου, δωρεάν.', text: 'Αν αποφασίσουμε μαζί ότι αξίζει να προχωρήσουμε, φτιάχνουμε ένα demo για τη δική σου διαδικασία.\n\nΤο δοκιμάζεις με κλικ, μας λες τι δεν στέκει και το διορθώνουμε.'},
                {title: 'Η γραπτή προσφορά.', text: 'Γράφει όλες τις λειτουργίες του προγράμματος και μία σταθερή τιμή για όλες μαζί.\n\nΑν συμφωνείς, υπογράφουμε και πληρώνεις τα μισά.'},
                {title: 'Η πρώτη λειτουργική έκδοση, μέσα σε μία εβδομάδα από την έναρξη.', text: 'Καλύπτει μόνο τον πυρήνα της διαδικασίας σου. Τρέχει όμως ήδη σε πραγματική υποδομή, ώστε να αρχίσεις να τη χρησιμοποιείς με την ομάδα σου και να μας λες τι θα άλλαζες.\n\nΈναρξη είναι η μέρα που έχουμε υπογράψει, έχεις πληρώσει την πρώτη δόση και έχουμε τις προσβάσεις και τα αρχεία που χρειαζόμαστε.'},
                {title: 'Μικροί γύροι αλλαγών, μέχρι το πλήρες πρόγραμμα.', text: 'Εσύ το χρησιμοποιείς και μας λες τι θέλεις να αλλάξει σε όσα γράφει η προσφορά, κι εμείς το αλλάζουμε.\n\nΤο πλήρες πρόγραμμα παίρνει περισσότερο χρόνο, ανάλογα με το πόσο μεγάλη είναι η διαδικασία και πόσους γύρους αλλαγών θα θελήσεις.\n\nΌταν παραδώσουμε όλα όσα γράφει η προσφορά, πληρώνεις τα άλλα μισά.'},
                {title: 'Η έγκρισή σου, και 12 μήνες χωρίς μηνιαία χρέωση.', text: 'Μετά την παράδοση έχεις 10 εργάσιμες μέρες να μας γράψεις τι δεν δουλεύει όπως λέει η προσφορά, και το διορθώνουμε. Αν δεν μας γράψεις τίποτα ως τότε, το πρόγραμμα θεωρείται εγκεκριμένο.\n\nΗ φιλοξενία και η συντήρηση είναι μέσα στην τιμή, από την υπογραφή μέχρι να κλείσουν 12 μήνες από την έγκριση.'}
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's09-proof',
          title: 'Το CRM που φτιάξαμε για το PAP Center το χρησιμοποιεί κάθε μέρα το προσωπικό του',
          blocks: [
            {type: 'p', text: 'Το PAP Center είναι κέντρο τριχόπτωσης και προσθετικής μαλλιών στη Θεσσαλονίκη.'},
            {type: 'p', text: 'Όταν ξεκινήσαμε, τον Ιούλιο του 2026, το κέντρο είχε τους πελάτες, την αποθήκη, τα έξοδα και τις αναφορές του σε ένα παλιό πρόγραμμα φτιαγμένο για Windows XP.'},
            {type: 'p', text: 'Στα σημερινά Windows δεν δούλευε πια σωστά, και το κέντρο φοβόταν ότι το πρόγραμμα θα σταματήσει τελείως.'},
            {type: 'p', text: 'Του φτιάξαμε ένα CRM στα μέτρα του, για να αντικαταστήσει το παλιό πρόγραμμα. Το παραδώσαμε τον Δεκέμβριο του 2026, και το προσωπικό το χρησιμοποιεί κάθε μέρα.'},
            {type: 'caseStudy', text: 'Δες πώς φτιάξαμε το CRM του PAP Center', href: PROJECT.papCenter.el, location: 's09-project-pap-center'},
            {type: 'p', text: 'Η Fiji Solutions είναι Snowflake AI Data Cloud Select Partner, και θα μας βρεις στον κατάλογο συνεργατών της Snowflake.'}
          ]
        },
        {
          kind: 'content',
          id: 's07-offer-stack',
          title: 'Από τη δωρεάν κλήση ως τους 12 μήνες φιλοξενίας',
          blocks: [
            {
              type: 'table',
              head: ['', 'Τι παίρνεις'],
              stackOnPhone: true,
              rowHeaders: true,
              rows: [
                ['Η κλήση των 30 λεπτών', 'Δωρεάν, για ένα πρόγραμμα ή μία διαδικασία που θέλεις να αλλάξεις. Δεν έχεις καμία υποχρέωση να προχωρήσεις.'],
                ['Το δικό σου demo', 'Δωρεάν, πριν υπογράψεις. Βλέπεις τη δική σου διαδικασία στην οθόνη, με δοκιμαστικά δεδομένα, και τη δοκιμάζεις με κλικ.'],
                ['Η γραπτή προσφορά', 'Τι μπαίνει στο πρόγραμμά σου, τι μένει για αργότερα, πότε παραδίδεται και πόσο κοστίζει, με μία τιμή για όλα.'],
                ['Το πρόγραμμά σου', 'Μια εφαρμογή στα ελληνικά για τη διαδικασία που διαλέγεις, δίπλα στο ERP που έχεις, με όλες τις λειτουργίες που γράφει η προσφορά. Στην τιμή μπαίνουν και οι γύροι διορθώσεων μέχρι να βγει σωστή.\n\nΑν ταιριάζει στη διαδικασία σου, βάζουμε το AI να κάνει και μια δουλειά, για παράδειγμα να διαβάζει τις παραγγελίες που σου έρχονται.\n\nΌταν εξοφλήσεις την τιμή, το πρόγραμμα ανήκει σε σένα.'],
                ['Φιλοξενία και συντήρηση για 12 μήνες', 'Μέσα στην τιμή, μέχρι να κλείσουν 12 μήνες από την έγκριση του προγράμματος. Διορθώνουμε ό,τι δεν δουλεύει σωστά και κάνουμε μία μικρή αλλαγή τον μήνα.']
              ]
            },
            {type: 'p', text: 'Δεν περιλαμβάνει νέο ERP, myDATA ή ηλεκτρονική τιμολόγηση, e-shop ή site.'},
            {type: 'p', text: 'Ξεκινάμε από μία διαδικασία, γιατί με καθαρά όρια η τιμή μένει σταθερή.'},
            {type: 'p', text: 'Αν θέλεις να αλλάξεις όλη την επιχείρηση μονομιάς, αυτή η πρόταση δεν σου κάνει.'}
          ]
        },
        {
          kind: 'cta',
          id: 's18-cta-1',
          text: 'Στην κλήση των 30 λεπτών μας δείχνεις πού γίνεται σήμερα η δουλειά.'
        },
        {
          kind: 'content',
          id: 's12-what-it-costs',
          title: 'Μία σταθερή τιμή, και την ξέρεις πριν υπογράψεις',
          blocks: [
            {type: 'p', text: 'Πρώτα οι δικοί σου αριθμοί: ώρες την εβδομάδα σε αυτή τη δουλειά × άτομα × εβδομάδες τον χρόνο × ωριαίο κόστος ανά άτομο.'},
            {type: 'p', text: 'Τόσο σου κοστίζει κάθε χρόνο αν η δουλειά μείνει όπως είναι.'},
            {type: 'p', text: 'Απέναντι σε αυτό, το πρώτο έργο κοστίζει από 8.000 € έως 10.000 €.'},
            {type: 'p', text: 'Η τιμή είναι μία και σταθερή για όλα όσα γράφει η προσφορά σου, και τη συμφωνούμε πριν ξεκινήσει η δουλειά.'},
            {type: 'p', text: 'Το ποσό εξαρτάται από τρία πράγματα: πόσο μεγάλη είναι η διαδικασία, με πόσα άλλα προγράμματα πρέπει να συνδεθεί το δικό σου και πόσα παλιά δεδομένα πρέπει να μεταφερθούν.'},
            {type: 'p', text: 'Το βασικό πρώτο έργο κοστίζει 8.000 €. Πιο κοντά στις 10.000 € πάνε τα έργα όπου η διαδικασία έχει περισσότερα βήματα και εξαιρέσεις, όπου το πρόγραμμα πρέπει να συνδεθεί με αρκετά άλλα συστήματα ή όπου πρέπει να μεταφερθούν περισσότερα δεδομένα.'},
            {type: 'p', text: 'Πληρώνεις σε δύο δόσεις:'},
            {
              type: 'table',
              head: ['Πότε', 'Πόσο'],
              rowHeaders: true,
              rows: [
                ['Με την υπογραφή', '50%'],
                ['Με την παράδοση όλων όσων γράφει η προσφορά', '50%']
              ]
            },
            {type: 'p', text: 'Στην τιμή προστίθεται ΦΠΑ. Αν σε βολεύει άλλος τρόπος πληρωμής, το συζητάμε.'},
            {type: 'p', text: 'Από την υπογραφή μέχρι να κλείσουν 12 μήνες από την έγκριση του προγράμματος, η φιλοξενία και η συντήρηση δεν έχουν μηνιαία χρέωση.'},
            {type: 'p', text: 'Έναν μήνα πριν τελειώσει αυτό το διάστημα σου το θυμίζουμε, και διαλέγεις ένα από τα δύο πλάνα:'},
            {
              type: 'ul',
              items: [
                {lead: 'Care, 290 € + ΦΠΑ τον μήνα:', text: 'φιλοξενία, αντίγραφα ασφαλείας, παρακολούθηση, διορθώσεις, ενημερώσεις ασφαλείας και μία μικρή αλλαγή τον μήνα.'},
                {lead: 'Evolve, 690 € + ΦΠΑ τον μήνα:', text: 'ό,τι έχει το Care, και αλλαγές κάθε εβδομάδα από μια λίστα που ορίζεις εσύ, με μία συνάντηση μίας ώρας τον μήνα.'}
              ]
            },
            {type: 'p', text: 'Το πρόγραμμα τρέχει στους servers μας όσο έχεις ένα από τα δύο. Αν δεν διαλέξεις, συνεχίζουμε με το Care.'},
            {type: 'p', text: 'Σταματάς το πλάνο σου όποτε θέλεις, και η χρέωση σταματά στο τέλος του επόμενου μήνα.'}
          ]
        },
        {
          kind: 'content',
          id: 's13-guarantee',
          title: 'Παίρνεις πίσω τα χρήματά σου αν δεν παραδώσουμε, ή αν δεν σε ικανοποιεί η συνεργασία μας',
          blocks: [
            {type: 'p', text: 'Η εγγύηση επιστροφής χρημάτων γράφεται στη σύμβαση. Παίρνεις πίσω τα χρήματά σου σε δύο περιπτώσεις:'},
            {
              type: 'ol',
              items: [
                'Αν δεν παραδώσουμε.',
                'Αν οποιαδήποτε στιγμή δεν σε ικανοποιεί η συνεργασία μας.'
              ]
            },
            {type: 'p', text: 'Η εγγύηση καλύπτει όλα όσα μπαίνουν στην τιμή.'},
            {type: 'p', text: 'Αν δεν σε βοηθάμε στ’ αλήθεια, δεν θέλουμε τα λεφτά σου.'},
            {type: 'p', text: 'Για ό,τι αφορά την εγγύηση, γράψε μας στο info@fijisolutions.net.'}
          ]
        },
        {
          kind: 'cta',
          id: 's18-cta-2',
          text: 'Δεν πληρώνεις τίποτα πριν δεις το demo σου και πριν υπογράψουμε.'
        },
        {
          kind: 'content',
          id: 's16-comparison',
          title: 'Πέντε άλλοι δρόμοι, και πού μπορεί να σε βγάλει ο καθένας',
          blocks: [
            {
              type: 'table',
              head: ['Δρόμος', 'Τι κερδίζεις', 'Τι ρισκάρεις'],
              stackOnPhone: true,
              rowHeaders: true,
              rows: [
                ['Μένεις όπως είσαι', 'Τίποτα δεν αλλάζει σήμερα', 'Το παλιό πρόγραμμα μπορεί να σταματήσει, και η δουλειά μένει σε Excel, σημειώσεις και μηνύματα'],
                ['Έτοιμο πρόγραμμα ή συνδρομή', 'Χαμηλή τιμή τον μήνα', 'Η επιχείρησή σου προσαρμόζεται στο πρόγραμμα'],
                ['Νέο ERP, ή ο συνεργάτης του ERP σου', 'Ένα σύστημα για όλη την επιχείρηση', 'Ένα μεγάλο έργο που αλλάζει ό,τι ήδη έχεις'],
                ['Γενικό AI ή AI agent', 'Η υπόσχεση ότι θα τα κάνει μόνο του', 'Στις 30 Νοεμβρίου 2026 κοιτάξαμε στη Βιβλιοθήκη Διαφημίσεων της Meta 10 ελληνικές διαφημίσεις που αναφέρουν AI.\n\nΣτο κείμενο της προεπισκόπησής τους, καμία δεν δείχνει αποτέλεσμα ελληνικής επιχείρησης με το όνομά της και με ημερομηνία'],
                ['Ένας πιο φθηνός freelancer', 'Χαμηλότερη αμοιβή', 'Αν σταματήσει στη μέση, έχεις πληρώσει για κάτι που δεν τελείωσε'],
                ['Το δικό σου πρόγραμμα, με εμάς', 'Μια εφαρμογή στα ελληνικά για τη διαδικασία που διαλέγεις, δίπλα στο ERP σου', 'Τον χρόνο σου: την κλήση, το demo, τις προσβάσεις και τα αρχεία που θα χρειαστούμε, τη δοκιμή της πρώτης έκδοσης και τους γύρους αλλαγών']
              ]
            }
          ]
        },
        {kind: 'faq', id: 's15-faq', title: 'Η τιμή είναι σταθερή, το ERP σου μένει και το AI μπαίνει όπου ταιριάζει'},
        {
          kind: 'content',
          id: 's19-close',
          title: 'Ένα δικό σου πρόγραμμα στη θέση του παλιού',
          blocks: [
            {type: 'p', text: 'Βλέπεις δωρεάν το δικό σου demo, και αν σου κάνει, παίρνεις γραπτή προσφορά με μία σταθερή τιμή.'},
            {type: 'p', text: 'Αν συμφωνείς, πληρώνεις τα μισά με την υπογραφή. Μέσα σε μία εβδομάδα από την έναρξη έχεις την πρώτη λειτουργική έκδοση, με τον πυρήνα της διαδικασίας σου.'},
            {type: 'p', text: 'Συνεχίζουμε με μικρούς γύρους αλλαγών, και πληρώνεις τα άλλα μισά όταν παραδώσουμε όλα όσα γράφει η προσφορά.'},
            {type: 'p', text: 'Αν δεν παραδώσουμε, ή αν οποιαδήποτε στιγμή δεν σε ικανοποιεί η συνεργασία μας, παίρνεις πίσω τα χρήματά σου.'},
            {type: 'p', text: 'Η φιλοξενία και η συντήρηση είναι μέσα στην τιμή, μέχρι να κλείσουν 12 μήνες από την έγκριση του προγράμματος.'},
            {type: 'p', text: 'Επόμενο βήμα: συμπλήρωσε τη φόρμα παρακάτω.'}
          ]
        }
      ],

      // S15. Four answers since the D78 trim (2026-11-30). The questions are in the buyer's voice, so «Ποιοι είστε»
      // addresses Fiji. No answer carries a euro figure. Rendered as HTML only (no FAQPage node, faqFreeze.ts).
      faqs: [
        {q: '«Θα κρατήσει η τιμή και ό,τι συμφωνήσαμε, ή θα βγουν έξτρα στην πορεία;»', a: 'Η τιμή είναι σταθερή για όλα όσα γράφει η προσφορά σου, και την έχεις γραπτή πριν υπογράψεις.\n\nΑν αργότερα θελήσεις νέα λειτουργία, σου στέλνουμε χωριστή προσφορά πριν ξεκινήσουμε, και μπορείς να πεις όχι.'},
        {q: '«Έχουμε ήδη ERP. Πρέπει να το αλλάξουμε;»', a: 'Όχι. ERP δεν πουλάμε. Το νέο πρόγραμμα μπαίνει δίπλα σε αυτό που έχεις.'},
        {q: '«Αυτό δεν μπορεί να το κάνει σήμερα το AI;»', a: 'Αν το AI ταιριάζει σε μία δουλειά της διαδικασίας σου, για παράδειγμα να διαβάζει τις παραγγελίες που έρχονται, το βάζουμε να την κάνει, και το γράφουμε στην προσφορά, στην ίδια σταθερή τιμή.'},
        {q: '«Ποιοι είστε;»', a: 'Η Fiji Solutions, εταιρεία λογισμικού στη Θεσσαλονίκη.\n\nΟ ιδρυτής μας έχει πάνω από δέκα χρόνια εμπειρία στην κατασκευή λογισμικού, σε τράπεζες, τουρισμό, τηλεπικοινωνίες, υγεία και διαδικτυακή εκπαίδευση.\n\nΔεσμευόμαστε ότι από την πρώτη κλήση μέχρι να μπει σε λειτουργία το πρόγραμμα, μιλάς απευθείας με τον ιδρυτή μας.'}
      ],

      // S18 block 3, the form section (#replace-old-software-form). Five fields (D68): 1 to 3 keep the site's own labels
      // (contact.form.*), as 03-copy.md says; field 4 is the message field relabelled, field 5 the budget band. No
      // "How did you hear about us?": the component sends `questionMarker` as the lead-source marker instead.
      formTitle: 'Πες μας ποιο πρόγραμμα θέλεις να αντικαταστήσεις',
      // Fields 2 and 3 on this page only (03-copy.md round 10): the sitewide contact.form.email / contact.form.company
      // («Το Email σου» / «Η Εταιρεία σου») are unchanged. ~~formSubhead~~ cut from 03-copy.md (round 10, D78 cap).
      formEmailLabel: 'Το email σου',
      formCompanyLabel: 'Η εταιρεία σου',
      formMessageLabel: 'Ποιο πρόγραμμα ή ποια διαδικασία θέλεις να αντικαταστήσεις;',
      formMessagePlaceholder: 'Π.χ. το παλιό πρόγραμμα της αποθήκης, ή το Excel και τα μηνύματα για τους πελάτες.',
      formMessageRequired: 'Γράψε ποιο πρόγραμμα ή ποια διαδικασία θέλεις να αντικαταστήσεις.',
      budget: {
        label: 'Τι προϋπολογισμό έχεις βάλει;',
        requiredError: 'Διάλεξε ένα από τα τρία.',
        options: [
          {value: 'Under EUR 5,000', label: 'Κάτω από 5.000 €', under5k: true},
          {value: 'EUR 5,000-10,000', label: '5.000-10.000 €'},
          {value: 'More than EUR 10,000', label: 'Πάνω από 10.000 €'}
        ]
      },
      // QA round 2 (2026-11-30, critic F15): the submit button says what it does; the in-page buttons keep `button`.
      formSubmit: 'Στέλνω τις απαντήσεις μου',
      formMicrocopy: 'Δεν πληρώνεις τίποτα πριν δεις το demo σου και πριν υπογράψουμε.',
      formSuccess: 'Ευχαριστούμε, το λάβαμε. Διάλεξε τώρα ώρα για την κλήση των 30 λεπτών.',
      formSuccessUnder5k: 'Ευχαριστούμε, το λάβαμε. Θα σου απαντήσουμε με email.',
      formSendError: 'Κάτι πήγε στραβά. Δοκίμασε ξανά ή γράψε μας στο info@fijisolutions.net.',
      bookingBefore: '',
      bookingLink: 'Άνοιξε το ημερολόγιο',
      bookingAfter: '.'
    },

    en: {
      // offer.yaml seo.title.en (58 characters). The description changed 2026-12-28 with the terms; copy it into offer.yaml.
      metaTitle: 'Replace old software with your own system | Fiji Solutions',
      metaDescription:
        'Move work from the old program, Excel and messages into a system of your own, next to the ERP you keep. You see your demo free, before you sign anything.',
      // TODO(charis): no English keyword research exists (offer.yaml seo.secondary_keywords); no metaKeywords until one is confirmed.
      ogAlt: 'Fiji Solutions: Replace your old program with one of your own. See your demo before you pay a cent.',

      // 2026-11-30 (D78): the offer's English name, ~~'Version 1: The Replacement Build'~~. Also the anchor text of
      // every English link to this page (offerLinks.ts, AboutPage, PortfolioOfferLink, the audit and service blocks).
      eyebrow: 'Your own program, in place of the old one',
      title: 'Replace your old program with one of your own. See your demo before you pay a cent.',
      subhead:
        'The demo is free. If it suits you, you get a written offer with one fixed price, and you sign only if you agree.',
      button: 'Book my free 30-minute call',
      riskRemover: 'If we do not deliver, or if at any time you are not satisfied with working with us, you get your money back.\n\nThe guarantee is written in the contract.',
      heroProof: 'We built PAP Center in Thessaloniki a CRM to replace a program made for Windows XP. We delivered it in December 2026, and the staff use it every day.',

      sections: [
        {
          kind: 'content',
          id: 's06-transformation',
          title: 'From the old program, the Excel and the messages to one program of your own',
          blocks: [
            {
              type: 'columns',
              items: [
                {lead: 'Today:', text: 'The work lives in an old program, in Excel, in notes and in messages on a phone.\n\nAnd one day the old program may stop working.'},
                {lead: 'After:', text: 'Your staff work in one program that follows your own process, one you already clicked through in your demo.\n\nYour ERP stays as it is, and invoicing and myDATA stay with it.'}
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's05-mechanism',
          title: 'First you see your demo, then you sign',
          blocks: [
            {
              type: 'diagram',
              boxes: [
                {title: 'The 30-minute call, free.', text: 'We look together at the program or process that gives you the most trouble.'},
                {title: 'Your demo, free.', text: 'If we decide together that it is worth going ahead, we make a demo for your own process.\n\nYou click through it, tell us what is off, and we correct it.'},
                {title: 'The written offer.', text: 'It lists every feature of the program and one fixed price for all of them together.\n\nIf you agree, we sign and you pay half.'},
                {title: 'The first working version, within one week of the start.', text: 'It covers only the core of your process. It already runs on real infrastructure, so you and your team can start using it and tell us what you would change.\n\nThe start is the day we have signed, you have paid the first half and we have the access and files we need.'},
                {title: 'Small rounds of changes, up to the full program.', text: 'You use it and tell us what you want changed in what the offer lists, and we change it.\n\nThe full program takes longer, depending on how big the process is and how many rounds of changes you want.\n\nWhen we have delivered everything the offer lists, you pay the other half.'},
                {title: 'Your approval, and 12 months with no monthly fee.', text: 'After delivery you have 10 working days to write to us about anything that does not work as the offer says, and we fix it. If you write nothing by then, the program counts as approved.\n\nHosting and maintenance are inside the price from signing until 12 months after the approval.'}
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's09-proof',
          title: 'The CRM we built for PAP Center is in daily use',
          blocks: [
            {type: 'p', text: 'PAP Center is a hair-loss and hair prosthetics centre in Thessaloniki.'},
            {type: 'p', text: 'When we started, in July 2026, its customers, stock, expenses and reports were in an old program built for Windows XP.'},
            {type: 'p', text: 'It no longer worked properly on current Windows, and they feared it would stop altogether.'},
            {type: 'p', text: 'We built them a custom CRM to replace the old program. We delivered it in December 2026, and the staff use it every day.'},
            {type: 'caseStudy', text: 'See how we built PAP Center\'s CRM', href: PROJECT.papCenter.en, location: 's09-project-pap-center'},
            {type: 'p', text: 'Fiji Solutions is a Snowflake AI Data Cloud Select Partner, listed in Snowflake\'s partner directory.'}
          ]
        },
        {
          kind: 'content',
          id: 's07-offer-stack',
          title: 'From the free call to 12 months of hosting',
          blocks: [
            {
              type: 'table',
              head: ['', 'What you get'],
              stackOnPhone: true,
              rowHeaders: true,
              rows: [
                ['The 30-Minute Call', 'Free, on the one program or process you want replaced. You are under no obligation to go ahead.'],
                ['Your Own Demo', 'Free, before you sign. You see your own process on the screen, on mock data, and click through it.'],
                ['The Written Offer', 'What goes into your program, what stays for later, when it is delivered and what it costs, with one price for everything.'],
                ['Your Program', 'A Greek app for the process you name, next to the ERP you keep, with every feature the offer lists. The price also covers the rounds of corrections until it is right.\n\nIf it suits your process, we also add a job that AI does, for example reading incoming orders.\n\nOnce the price is paid in full, the program belongs to you.'],
                ['Hosting and Maintenance for 12 Months', 'Inside the price, until 12 months after you approve the program. We fix what does not work properly and make one small change a month.']
              ]
            },
            {type: 'p', text: 'Not included: a new ERP, myDATA or e-invoicing, an e-shop or a website.'},
            {type: 'p', text: 'We start from one process, because clear limits are what keep the price fixed.'},
            {type: 'p', text: 'If you want to change the whole business in one go, this is the wrong offer for you.'}
          ]
        },
        {
          kind: 'cta',
          id: 's18-cta-1',
          text: 'On the 30-minute call you show us where the work lives today.'
        },
        {
          kind: 'content',
          id: 's12-what-it-costs',
          title: 'One fixed price, and you know it before you sign',
          blocks: [
            {type: 'p', text: 'First, your own numbers: hours a week on this process × people × weeks a year × the cost of one of their hours.'},
            {type: 'p', text: 'That is what keeping the process as it is costs you each year.'},
            {type: 'p', text: 'Against that, the first project costs from EUR 8,000 to EUR 10,000.'},
            {type: 'p', text: 'It is one fixed price for everything your offer lists, and we agree it before the work starts.'},
            {type: 'p', text: 'The amount depends on three things: how big the process is, how many other programs it has to connect to, and how much old data has to be moved.'},
            {type: 'p', text: 'The basic first project costs EUR 8,000. Projects come closer to EUR 10,000 when the process has more steps and exceptions, when the program has to connect to several other systems, or when more data has to be moved.'},
            {type: 'p', text: 'You pay it in two halves:'},
            {
              type: 'table',
              head: ['When', 'How much'],
              rowHeaders: true,
              rows: [
                ['When we sign', '50%'],
                ['When we have delivered everything the offer lists', '50%']
              ]
            },
            {type: 'p', text: 'VAT is added to the price. If another way of paying suits you better, we can talk about it.'},
            {type: 'p', text: 'From signing until 12 months after you approve the program, hosting and maintenance have no monthly fee.'},
            {type: 'p', text: 'One month before that period ends we remind you, and you choose one of two plans:'},
            {
              type: 'ul',
              items: [
                {lead: 'Care, EUR 290 a month plus VAT:', text: 'hosting, backups, monitoring, fixes, security updates and one small change a month.'},
                {lead: 'Evolve, EUR 690 a month plus VAT:', text: 'everything in Care, plus changes every week from a list you set, and one 1-hour meeting a month.'}
              ]
            },
            {type: 'p', text: 'The program runs on our servers for as long as you have one of the two. If you do not choose, we continue with Care.'},
            {type: 'p', text: 'You can stop either plan whenever you like, and billing stops at the end of the following month.'}
          ]
        },
        {
          kind: 'content',
          id: 's13-guarantee',
          title: 'Your money back if we do not deliver, or if you are not satisfied with working with us',
          blocks: [
            {type: 'p', text: 'The money-back guarantee is written in the contract. You get your money back in two cases:'},
            {
              type: 'ol',
              items: [
                'If we do not deliver.',
                'If at any time you are not satisfied with working with us.'
              ]
            },
            {type: 'p', text: 'The guarantee covers everything that is inside the price.'},
            {type: 'p', text: 'If we are not really helping you, we do not want your money.'},
            {type: 'p', text: 'Anything about the guarantee: write to info@fijisolutions.net.'}
          ]
        },
        {
          kind: 'cta',
          id: 's18-cta-2',
          text: 'You pay nothing before you have seen your demo and we have signed.'
        },
        {
          kind: 'content',
          id: 's16-comparison',
          title: 'Five other routes, and where each one can leave you',
          blocks: [
            {
              type: 'table',
              head: ['Route', 'What you get', 'What you risk'],
              stackOnPhone: true,
              rowHeaders: true,
              rows: [
                ['Do nothing', 'Nothing changes today', 'The old program may stop, and the work stays in Excel, notes and messages'],
                ['A packaged program or subscription', 'A low monthly price', 'Your business bends to fit the program'],
                ['A new ERP, or your ERP partner', 'One system for the whole business', 'A large project that changes what you already have'],
                ['Generic AI or an AI agent', 'The promise that it runs itself', 'In the preview text of the 10 Greek ads mentioning AI that we looked at in Meta\'s Ad Library on 30 November 2026, none shows a dated result from a named Greek business'],
                ['A cheaper freelancer', 'A lower fee', 'If they stop halfway, you have paid for something unfinished'],
                ['Your own system, with us', 'A Greek app for the process you name, next to your ERP', 'Your time: the call, the demo, the access and files we will need, testing the first version, and the rounds of changes']
              ]
            }
          ]
        },
        {kind: 'faq', id: 's15-faq', title: 'The price is fixed, your ERP stays, and AI goes where it fits'},
        {
          kind: 'content',
          id: 's19-close',
          title: 'Your own program in place of the old one',
          blocks: [
            {type: 'p', text: 'You see your own demo free, and if it suits you, you get a written offer with one fixed price.'},
            {type: 'p', text: 'If you agree, you pay half when we sign. Within one week of the start you have the first working version, with the core of your process.'},
            {type: 'p', text: 'We go on in small rounds of changes, and you pay the other half when we have delivered everything the offer lists.'},
            {type: 'p', text: 'If we do not deliver, or if at any time you are not satisfied with working with us, you get your money back.'},
            {type: 'p', text: 'Hosting and maintenance are inside the price until 12 months after you approve the program.'},
            {type: 'p', text: 'Your next step: fill in the form below.'}
          ]
        }
      ],

      faqs: [
        {q: '"Will the price and the scope hold, or will extras turn up later?"', a: 'The price is fixed for everything your offer lists, and you have it in writing before you sign.\n\nIf you want a new feature later, we send you a separate offer before we start, and you can say no.'},
        {q: '"We already have an ERP. Do we have to change it?"', a: 'No. We never sell an ERP. The new system sits next to the one you keep.'},
        {q: '"Can\'t AI do this now?"', a: 'Where one job in your process suits it, for example reading incoming orders, we add AI for that job, and we write it in the offer, inside the same fixed price.'},
        {q: '"Who are you?"', a: 'Fiji Solutions, a software company in Thessaloniki.\n\nOur founder has more than ten years of building software in banking, travel, telecom, health and online education.\n\nOur commitment: from the first call to go-live, you deal with him directly.'}
      ],

      formTitle: 'Tell us which program you want to replace',
      // ~~formSubhead~~ cut from 03-copy.md (round 10, D78 cap). Fields 1 to 3 keep the site's own labels.
      formMessageLabel: 'Which program or process should it replace?',
      formMessagePlaceholder: 'For example, the old stock program, or the Excel and messages you track customers in.',
      formMessageRequired: 'Tell us which program or process it should replace.',
      budget: {
        label: 'What budget have you set?',
        requiredError: 'Pick one of the three.',
        options: [
          {value: 'Under EUR 5,000', label: 'Under EUR 5,000', under5k: true},
          {value: 'EUR 5,000-10,000', label: 'EUR 5,000-10,000'},
          {value: 'More than EUR 10,000', label: 'More than EUR 10,000'}
        ]
      },
      formSubmit: 'Send my answers',
      formMicrocopy: 'You pay nothing before you have seen your demo and we have signed.',
      formSuccess: 'Thanks, we have it. Now pick a time for the 30-minute call.',
      formSuccessUnder5k: 'Thanks, we have it. We will reply by email.',
      formSendError: 'Something went wrong. Please try again, or write to info@fijisolutions.net.',
      bookingBefore: '',
      bookingLink: 'Open the calendar',
      bookingAfter: '.'
    }
  }
};

export default replaceOldSoftware;
