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
// RE-TERMED 2026-12-28 to the standard client offer of 2026-12-17 and 2026-12-21 (offer-os
// `companies/fiji-solutions/client-offer/`, vault ADR-047, ADR-049, ADR-050), the terms the Meta leads get. Free demo
// before signing; one fixed price in a written offer; 50% at signing, 50% at delivery of the first version; 1 to 2
// months from the start; hosting and maintenance free until 12 months after approval, then Care or Evolve; money back
// only for non-delivery against the offer, after a 30-day fix period, until approval. These replace the page's terms of
// 2026-11-30 (two approvals, a paid demo, refund for dissatisfaction, 1 month, at most 2 new clients a month). Every
// changed Greek line still has to be copied back into 03-copy.md, which held the older terms on 2026-12-28.
//
// PRICES. No build price: on 2026-12-28 the records gave no single one (this page's old figure, the Meta lead document
// and the offers sent in December all differ), and the standard offer prices each project after its demo. The only
// figures are Care and Evolve in S12, the same in every current record; change them together with the client-offer
// templates. Never a price per feature or part. Never in the hero, an FAQ answer, the metadata, the og alt text or the
// JSON-LD. The form's budget options are the buyer's own budget bands, not our price.
//
// NEVER on this page (ADR-050): running the program anywhere but on our servers, or a fee for installing it.
//
// PAP CENTER. Only what the records support: we built its own CRM, starting July 2026, to replace a Windows XP program.
// No claim of daily use, weekly changes, a go-live date or that it left the old program.
//
// SPEED ANCHOR (rule 6). "1 to 2 months from the start", and S05 box 4 says what the start is.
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
      riskRemover: 'Αν δεν παραδώσουμε αυτό που γράφει η προσφορά σου, σου επιστρέφουμε όσα έχεις πληρώσει.\n\nΗ εγγύηση ισχύει μέχρι να εγκρίνεις την πρώτη έκδοση, και οι όροι της γράφονται στη σύμβαση.',
      heroProof: 'Ξεκινώντας τον Ιούλιο του 2026, φτιάξαμε για το PAP Center στη Θεσσαλονίκη δικό του CRM, για να αντικαταστήσει ένα πρόγραμμα φτιαγμένο για Windows XP.',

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
                  text: 'Οι υπάλληλοί σου δουλεύουν σε ένα πρόγραμμα που ακολουθεί τη δική σου διαδικασία, και το έχεις ήδη δοκιμάσει με κλικ στο demo σου.\n\nΤο ERP σου μένει ως έχει, και η τιμολόγηση και το myDATA μένουν σε αυτό.'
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
                {title: 'Η γραπτή προσφορά.', text: 'Γράφει όλες τις λειτουργίες της πρώτης έκδοσης και μία σταθερή τιμή για όλες μαζί.\n\nΑν συμφωνείς, υπογράφουμε και πληρώνεις τα μισά.'},
                {title: 'Η πρώτη έκδοση, σε 1 με 2 μήνες από την έναρξη.', text: 'Έναρξη είναι η μέρα που έχουμε υπογράψει, έχεις πληρώσει την πρώτη δόση και έχουμε τις προσβάσεις και τα αρχεία που χρειαζόμαστε.\n\nΜε την παράδοση πληρώνεις τα άλλα μισά.'},
                {title: 'Η έγκρισή σου, και 12 μήνες χωρίς μηνιαία χρέωση.', text: 'Έχεις 10 εργάσιμες μέρες να μας γράψεις τι δεν δουλεύει όπως λέει η προσφορά, και το διορθώνουμε. Αν δεν μας γράψεις τίποτα ως τότε, η έκδοση θεωρείται εγκεκριμένη.\n\nΑπό την έγκριση και για 12 μήνες, η φιλοξενία και η συντήρηση είναι μέσα στην τιμή.'}
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's09-proof',
          title: 'Για το PAP Center φτιάξαμε δικό του CRM, για να αντικαταστήσει ένα πρόγραμμα φτιαγμένο για Windows XP',
          blocks: [
            {type: 'p', text: 'Το PAP Center είναι κέντρο τριχόπτωσης και προσθετικής μαλλιών στη Θεσσαλονίκη.'},
            {type: 'p', text: 'Όταν ξεκινήσαμε, τον Ιούλιο του 2026, οι πελάτες, η αποθήκη, τα έξοδα και οι αναφορές του ήταν σε ένα παλιό πρόγραμμα φτιαγμένο για Windows XP.'},
            {type: 'p', text: 'Στα σημερινά Windows δεν δούλευε πια σωστά, και το κέντρο φοβόταν ότι θα σταματήσει τελείως.'},
            {type: 'p', text: 'Του φτιάξαμε ένα CRM στα μέτρα του, για να αντικαταστήσει το παλιό πρόγραμμα.'},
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
                ['Η γραπτή προσφορά', 'Τι μπαίνει στην πρώτη έκδοση, τι μένει για αργότερα, πότε παραδίδεται και πόσο κοστίζει, με μία τιμή για όλα.'],
                ['Το πρόγραμμά σου', 'Μια εφαρμογή στα ελληνικά για τη διαδικασία που διαλέγεις, δίπλα στο ERP που έχεις, με όλες τις λειτουργίες που γράφει η προσφορά.\n\nΑν ταιριάζει στη διαδικασία σου, βάζουμε και μια δουλειά που την κάνει το AI, για παράδειγμα να διαβάζει τις παραγγελίες που σου έρχονται.\n\nΌταν εξοφλήσεις την τιμή, το πρόγραμμα ανήκει σε σένα.'],
                ['Φιλοξενία και συντήρηση για 12 μήνες', 'Μέσα στην τιμή, μέχρι να κλείσουν 12 μήνες από την έγκριση της πρώτης έκδοσης. Διορθώνουμε ό,τι δεν δουλεύει σωστά και κάνουμε μία μικρή αλλαγή τον μήνα.']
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
            {type: 'p', text: 'Απέναντι σε αυτό, η κατασκευή έχει μία σταθερή τιμή για όλα όσα γράφει η προσφορά σου.'},
            {type: 'p', text: 'Το ποσό εξαρτάται από τρία πράγματα: πόσο μεγάλη είναι η διαδικασία, με πόσα άλλα προγράμματα πρέπει να συνδεθεί και πόσα παλιά δεδομένα πρέπει να μεταφερθούν.'},
            {type: 'p', text: 'Πληρώνεις σε δύο δόσεις:'},
            {
              type: 'table',
              head: ['Πότε', 'Πόσο'],
              rowHeaders: true,
              rows: [
                ['Με την υπογραφή', '50%'],
                ['Με την παράδοση της πρώτης έκδοσης', '50%']
              ]
            },
            {type: 'p', text: 'Στην τιμή προστίθεται ΦΠΑ. Αν σε βολεύει άλλος τρόπος πληρωμής, το συζητάμε.'},
            {type: 'p', text: 'Από την υπογραφή μέχρι να κλείσουν 12 μήνες από την έγκριση της πρώτης έκδοσης, η φιλοξενία και η συντήρηση δεν έχουν μηνιαία χρέωση.'},
            {type: 'p', text: 'Έναν μήνα πριν τελειώσει αυτό το διάστημα σου το θυμίζουμε, και διαλέγεις ένα από τα δύο πλάνα:'},
            {
              type: 'ul',
              items: [
                {lead: 'Care, 290 € + ΦΠΑ τον μήνα:', text: 'φιλοξενία, αντίγραφα ασφαλείας, παρακολούθηση, διορθώσεις, ενημερώσεις ασφαλείας και μία μικρή αλλαγή τον μήνα.'},
                {lead: 'Evolve, 690 € + ΦΠΑ τον μήνα:', text: 'ό,τι έχει το Care, και αλλαγές κάθε εβδομάδα από μια λίστα που ορίζεις εσύ, με μία ωριαία συνάντηση τον μήνα.'}
              ]
            },
            {type: 'p', text: 'Το πρόγραμμα τρέχει στους servers μας όσο έχεις ένα από τα δύο. Αν δεν διαλέξεις, συνεχίζουμε με το Care.'},
            {type: 'p', text: 'Τα σταματάς όποτε θέλεις, και η χρέωση σταματά στο τέλος του επόμενου μήνα.'}
          ]
        },
        {
          kind: 'content',
          id: 's13-guarantee',
          title: 'Τα χρήματά σου πίσω, αν δεν παραδώσουμε αυτό που γράφει η προσφορά',
          blocks: [
            {type: 'p', text: 'Οι όροι της εγγύησης, που γράφονται και στη σύμβαση:'},
            {
              type: 'ol',
              items: [
                'Μετράει μόνο η γραπτή προσφορά σου, μαζί με όσες αλλαγές συμφωνήσαμε γραπτά.',
                'Αν λείπει κάτι, μας το γράφεις και έχουμε 30 μέρες να το διορθώσουμε. Αν χρειαζόμαστε στοιχεία από σένα ή από τρίτους, μπορεί να πάρει περισσότερο.',
                'Αν λείπει ακόμα και μετά από αυτό, μπορείς να λύσεις τη σύμβαση, και σου επιστρέφουμε όλα όσα έχεις πληρώσει.\n\nΤότε το πρόγραμμα μένει σε εμάς, κι εσύ παίρνεις τα δεδομένα σου σε αρχεία που ανοίγουν με κοινά προγράμματα, π.χ. με το Excel.',
                'Η εγγύηση ισχύει μέχρι να εγκρίνεις την πρώτη έκδοση.\n\nΔεν καλύπτει προβλήματα από δικές σου καθυστερήσεις ή ελλείψεις, από συστήματα τρίτων όπως το ERP σου, από αλλαγές νόμων ή από αλλαγές που ζήτησες εσύ.'
              ]
            },
            {type: 'p', text: 'Για ό,τι αφορά την εγγύηση, γράψε μας στο info@fijisolutions.net.'}
          ]
        },
        {
          kind: 'cta',
          id: 's18-cta-2',
          text: 'Δεν πληρώνεις τίποτα πριν δεις το demo σου και υπογράψουμε.'
        },
        {
          kind: 'content',
          id: 's16-comparison',
          title: 'Πέντε άλλοι δρόμοι, και πού μπορεί να σε αφήσει ο καθένας',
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
                ['Γενικό AI ή AI agent', 'Η υπόσχεση ότι θα τα κάνει μόνο του', 'Στις 30 Νοεμβρίου 2026 κοιτάξαμε στη Βιβλιοθήκη Διαφημίσεων της Meta 10 ελληνικές διαφημίσεις που αναφέρουν AI.\n\nΣτο κείμενο της προεπισκόπησής τους, καμία δεν δείχνει αποτέλεσμα από ελληνική επιχείρηση που να λέει ποια είναι και πότε το πέτυχε'],
                ['Ένας πιο φθηνός freelancer', 'Χαμηλότερη αμοιβή', 'Αν σταματήσει στη μέση, έχεις πληρώσει για κάτι που δεν τελείωσε'],
                ['Το δικό σου πρόγραμμα, με εμάς', 'Μια εφαρμογή στα ελληνικά για τη διαδικασία που διαλέγεις, δίπλα στο ERP σου', 'Τον χρόνο σου: την κλήση, το demo, τις προσβάσεις και τα αρχεία που θα χρειαστούμε, και τη δοκιμή της πρώτης έκδοσης']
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
            {type: 'p', text: 'Αν συμφωνείς, πληρώνεις τα μισά με την υπογραφή και τα άλλα μισά με την παράδοση της πρώτης έκδοσης, σε 1 με 2 μήνες από την έναρξη.'},
            {type: 'p', text: 'Αν δεν παραδώσουμε αυτό που γράφει η προσφορά σου, σου επιστρέφουμε όσα έχεις πληρώσει. Η εγγύηση ισχύει μέχρι να εγκρίνεις την πρώτη έκδοση.'},
            {type: 'p', text: 'Η φιλοξενία και η συντήρηση είναι μέσα στην τιμή, μέχρι να κλείσουν 12 μήνες από την έγκριση.'},
            {type: 'p', text: 'Επόμενο βήμα: συμπλήρωσε τη φόρμα παρακάτω.'}
          ]
        }
      ],

      // S15. Four answers since the D78 trim (2026-11-30). The questions are in the buyer's voice, so «Ποιοι είστε»
      // addresses Fiji. No answer carries a euro figure. Rendered as HTML only (no FAQPage node, faqFreeze.ts).
      faqs: [
        {q: '«Θα κρατήσει η τιμή και ό,τι συμφωνήσαμε, ή θα βγουν έξτρα στην πορεία;»', a: 'Η τιμή είναι σταθερή για όλα όσα γράφει η προσφορά σου, και την έχεις γραπτή πριν υπογράψεις.\n\nΑν αργότερα θελήσεις νέα λειτουργία, σου στέλνουμε χωριστή προσφορά πριν ξεκινήσουμε, και μπορείς να πεις όχι.'},
        {q: '«Έχουμε ήδη ERP. Πρέπει να το αλλάξουμε;»', a: 'Όχι. ERP δεν πουλάμε. Το νέο πρόγραμμα μπαίνει δίπλα σε αυτό που έχεις.'},
        {q: '«Δεν μπορεί πια να το κάνει αυτό το AI;»', a: 'Αν το AI ταιριάζει σε μία δουλειά της διαδικασίας σου, για παράδειγμα να διαβάζει τις παραγγελίες που έρχονται, το βάζουμε να την κάνει, και το γράφουμε στην προσφορά, στην ίδια σταθερή τιμή.\n\nΤο πρόγραμμα που ανοίγουν κάθε μέρα οι υπάλληλοί σου δεν εξαρτάται από το AI.'},
        {q: '«Ποιοι είστε;»', a: 'Η Fiji Solutions, εταιρεία λογισμικού στη Θεσσαλονίκη.\n\nΟ ιδρυτής μας έχει πάνω από δέκα χρόνια εμπειρία στην κατασκευή λογισμικού, σε τράπεζες, τουρισμό, τηλεπικοινωνίες, υγεία και διαδικτυακή εκπαίδευση.\n\nΔεσμευόμαστε ότι από την πρώτη κλήση μέχρι να μπει σε λειτουργία το πρόγραμμα, μιλάς απευθείας μαζί του.'}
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
      formMicrocopy: 'Δεν πληρώνεις τίποτα πριν δεις το demo σου και υπογράψουμε.',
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
      riskRemover: 'If we do not deliver what your offer says, you get back everything you have paid.\n\nThe guarantee runs until you approve the first version, and its terms are written in the contract.',
      heroProof: 'Starting in July 2026, we built PAP Center in Thessaloniki its own CRM, to replace a program made for Windows XP.',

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
                {title: 'The written offer.', text: 'It lists every feature of the first version and one fixed price for all of them together.\n\nIf you agree, we sign and you pay half.'},
                {title: 'The first version, 1 to 2 months from the start.', text: 'The start is the day we have signed, you have paid the first half and we have the access and files we need.\n\nYou pay the other half on delivery.'},
                {title: 'Your approval, and 12 months with no monthly fee.', text: 'You have 10 working days to write to us about anything that does not work as the offer says, and we fix it. If you write nothing by then, the version counts as approved.\n\nFor 12 months from the approval, hosting and maintenance are inside the price.'}
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's09-proof',
          title: 'We built PAP Center its own CRM, to replace a program made for Windows XP',
          blocks: [
            {type: 'p', text: 'PAP Center is a hair-loss and hair prosthetics centre in Thessaloniki.'},
            {type: 'p', text: 'When we started, in July 2026, its customers, stock, expenses and reports were in an old program built for Windows XP.'},
            {type: 'p', text: 'It no longer worked properly on current Windows, and they feared it would stop altogether.'},
            {type: 'p', text: 'We built them a custom CRM to replace the old program.'},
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
                ['The Written Offer', 'What goes into the first version, what stays for later, when it is delivered and what it costs, with one price for everything.'],
                ['Your Program', 'A Greek app for the process you name, next to the ERP you keep, with every feature the offer lists.\n\nIf it suits your process, we also add a job that AI does, for example reading incoming orders.\n\nOnce the price is paid in full, the program belongs to you.'],
                ['Hosting and Maintenance for 12 Months', 'Inside the price, until 12 months after you approve the first version. We fix what does not work properly and make one small change a month.']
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
            {type: 'p', text: 'Against that, the build has one fixed price for everything your offer lists.'},
            {type: 'p', text: 'The amount depends on three things: how big the process is, how many other programs it has to connect to, and how much old data has to be moved.'},
            {type: 'p', text: 'You pay it in two halves:'},
            {
              type: 'table',
              head: ['When', 'How much'],
              rowHeaders: true,
              rows: [
                ['When we sign', '50%'],
                ['When we deliver the first version', '50%']
              ]
            },
            {type: 'p', text: 'VAT is added to the price. If another way of paying suits you better, we can talk about it.'},
            {type: 'p', text: 'From signing until 12 months after you approve the first version, hosting and maintenance have no monthly fee.'},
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
          title: 'Your money back if we do not deliver what the offer says',
          blocks: [
            {type: 'p', text: 'The terms, which are also written in the contract:'},
            {
              type: 'ol',
              items: [
                'Only your written offer counts, together with any changes we agreed in writing.',
                'If something is missing, you write to us and we have 30 days to fix it. If we need something from you or from a third party, it can take longer.',
                'If it is still missing after that, you can end the contract and we refund everything you have paid.\n\nThe program then stays with us, and you get your data in files that open in common programs, such as Excel.',
                'The guarantee runs until you approve the first version.\n\nIt does not cover problems caused by delays or gaps on your side, by third-party systems such as your ERP, by changes in the law or by changes you asked for.'
              ]
            },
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
                ['Your own system, with us', 'A Greek app for the process you name, next to your ERP', 'Your time: the call, the demo, the access and files we will need, and testing the first version']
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
            {type: 'p', text: 'If you agree, you pay half when we sign and the other half when we deliver the first version, 1 to 2 months from the start.'},
            {type: 'p', text: 'If we do not deliver what your offer says, you get back everything you have paid. The guarantee runs until you approve the first version.'},
            {type: 'p', text: 'Hosting and maintenance are inside the price until 12 months after the approval.'},
            {type: 'p', text: 'Your next step: fill in the form below.'}
          ]
        }
      ],

      faqs: [
        {q: '"Will the price and the scope hold, or will extras turn up later?"', a: 'The price is fixed for everything your offer lists, and you have it in writing before you sign.\n\nIf you want a new feature later, we send you a separate offer before we start, and you can say no.'},
        {q: '"We already have an ERP. Do we have to change it?"', a: 'No. We never sell an ERP. The new system sits next to the one you keep.'},
        {q: '"Can\'t AI do this now?"', a: 'Where one job in your process suits it, for example reading incoming orders, we add AI for that job, and we write it in the offer, inside the same fixed price.\n\nThe system your staff use every day does not depend on it.'},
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
