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
// PRICES. A set price, shown on its own page in euros (offer-os seo-plan-2026-10 D-08, CLAUDE.md rule 7), and only
// where 03-copy.md places it: S12 and S19 (S07 lost its heading figure in QA round 1, KN4). Never in the hero, an FAQ answer, the metadata, the og alt text or
// the JSON-LD (offerSchema.ts emits no `offers` node). Since 2026-11-30 (D69) every price excludes VAT and says so
// («+ ΦΠΑ» / "plus VAT"): 7.500, 2.000, 5.500, Care 290 a month, Evolve 690 a month and the 1.000 setup. The form's
// budget options are the buyer's own budget bands (offer.yaml qualification.questions[2]), not our price. No key in
// this file is named `price`.
//
// SPEED ANCHOR (rule 6). Since 2026-11-30 (D65) the commitment is "the first version live within 1 month of the build
// starting", always with that anchor, as 03-copy.md writes it. The build starts the moment the demo is approved (D66).
//
// Synced to 03-copy.md after DECISIONS.md D64 to D71 (2026-11-30): claim mechanics stay off the page (D67), the 2.000
// always counts (D66), the form has 5 fields with no "How did you hear about us?" (D68: the component passes
// `questionMarker` as ContactForm's `leadSourceMarker`), no bonus (D71).
//
// QA round 5 (2026-11-30): the S16 AI row names its sample of 10 (critic F17), the en S07 row 1 is "The 30-Minute
// Call" and the el S07 row 5 says «πλάνα φροντίδας» (critic F18, voice.md). For the 375 px check (mobile check 6)
// long paragraphs are split at their sentence breaks, words unchanged: a 'p' block per paragraph, and "\n\n" inside
// an FAQ answer, a column, a CTA line or a list item, which the component renders as separate paragraphs. The S07
// and S16 tables stack on a phone (`stackOnPhone`, mobile check 7).
//
// Re-synced 2026-11-30 to 03-copy.md after DECISIONS.md D73 to D80 and the greek-copy round 3 drift check:
// capacity is at most 2 projects in progress at once (D73; ~~«Ξεκινάμε το πολύ 2 νέα έργα τον μήνα» / "We start at
// most 2 new builds a month"~~, D50), hosting and further work on the live first version until approval are inside the
// build price and Care or Evolve is billed from the month after approval (D74), the money back runs until 14 days after
// the client approves and pays for the finished app (D75; ~~"until you accept the finished app"~~, D64), the Greek
// verb is «εγκρίνεις» and the mechanism «Δύο εγκρίσεις» (D80; ~~«δεχτείς»~~, ~~«Κατασκευή με δύο ναι»~~, ~~«Το πρώτο
// ναι»~~), the English verb "approve", the English eyebrow is the offer's English name (D78), and the page is trimmed to
// at most 1,200 counted words per locale (D78: the S05 and S16 intros, the New Era Learning paragraph, 3 FAQ answers,
// the S19 capacity line and the CTA blocks' risk removers are cut; the component renders the risk remover in the hero
// only). The "where this sits" foot links left this page the same day (D77, the component).
//
// Re-synced 2026-11-30 to 03-copy.md round 10 (DECISIONS.md D81 to D85): capacity is at most 2 new clients a month,
// and when a month's 2 places are taken the next client waits for the following month (D83; ~~«Δουλεύουμε το πολύ 2
// έργα ταυτόχρονα» / "We work on at most 2 projects at once"~~, D73, and ~~«Το demo σου το φτιάχνουμε μόνο όταν
// υπάρχει ελεύθερη θέση.» / "We make your demo only when a place is open."~~ struck); the finished app is presented
// at the latest 2 weeks after the first version goes live, with 14 days to approve or ask for the money back (D81,
// S05 box 4); a refund switches the app off and returns the data as an export, without the code (D82, S13 term 3);
// one AI job is in the build price and the model's running cost is paid at cost (D84, S07 row 3, FAQ 3); S09's
// 2004-2020 articles are the website's; the S16 AI row reads "dated, named"; the S12 demo-fee line, the form subhead
// and the S19 "pick a time" clause are cut (D78 cap); the Greek form labels «Το email σου» / «Η εταιρεία σου» are
// set on this page only (formEmailLabel, formCompanyLabel).
//
// Re-synced 2026-11-30 to 03-copy.md QA round 10: the money back runs until 14 days after the client approves the
// finished app, counted from the approval (D81; ~~"approve and pay for"~~ / ~~«εγκρίνεις και πληρώσεις»~~); the Ο Τόπος
// Μου unit and its link leave S09 (its archive address redirects to otoposmou.gr, checked 2026-11-30); S05 box 2 no
// longer ties the written Build Plan to approval; FAQ 3 (el), the S16 AI row and the S15 heading are reworded; S05 box
// 4, S07 row 3 and S13 terms 3 and 4 (en) render as short paragraphs ("\n\n", which the component now splits in
// diagram boxes and table cells too), words unchanged.
//
// Re-synced 2026-12-01 to 03-copy.md QA round 11: the hero subhead says the finished app is paid when it is approved
// (~~"only if you approve that too"~~ / ~~«μόνο αν εγκρίνεις κι αυτό»~~), and S12 states D81's deemed approval under its
// table (critic F1); the written Build Plan comes with the demo's approval (S07 row 2, FAQ 1; critic F3); the S19
// commitment moves from the H2 into its first paragraph; S07 rows 1 and 2 and the el S16 AI cell split at their
// sentence breaks (mobile check 6), words unchanged.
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
      // offer.yaml seo.title.el (57 characters) and seo.description.el (155), verbatim.
      metaTitle: 'Το δικό σου πρόγραμμα, αντί για το παλιό | Fiji Solutions',
      metaDescription:
        'Αφήνεις το παλιό πρόγραμμα, το Excel και τα μηνύματα για ένα δικό σου σύστημα, δίπλα στο ERP σου. Δεν πληρώνεις τίποτα πριν δεις και εγκρίνεις το demo σου.',
      // offer.yaml seo.primary_keyword and the Greek seo.secondary_keywords.
      metaKeywords:
        'αντικατάσταση προγράμματος, excel σε εφαρμογή, κατασκευή εφαρμογών, ανάπτυξη λογισμικού, custom software, εταιρεία λογισμικού',
      // The site card (defaultOgImage) with the H1 as its text, on the pattern of the other offers. No price.
      ogAlt: 'Fiji Solutions: Το δικό σου πρόγραμμα, αντί για το παλιό. Βλέπεις το demo σου πριν πληρώσεις οτιδήποτε.',

      // S01. The eyebrow is also the anchor text of every link to this page (offerLinks.ts reads `eyebrow`).
      eyebrow: 'Για επιχειρήσεις που δουλεύουν ακόμα με παλιό πρόγραμμα, με Excel και με μηνύματα',
      title: 'Το δικό σου πρόγραμμα, αντί για το παλιό. Βλέπεις το demo σου πριν πληρώσεις οτιδήποτε.',
      subhead:
        'Δουλεύουμε με δύο εγκρίσεις: πληρώνεις το demo σου μόνο αν το εγκρίνεις, και το έτοιμο πρόγραμμα όταν εγκρίνεις κι αυτό.',
      button: 'Κλείνω τη δωρεάν κλήση των 30 λεπτών',
      // QA round 8 (2026-11-30, critic HS2): the hero names the guarantee's two cases, as S13 and S19 do; two paragraphs.
      riskRemover: 'Αν δεν παραδώσουμε ή δεν σε ικανοποιεί η συνεργασία μας, σου επιστρέφουμε όλα τα χρήματα που έχεις πληρώσει για την κατασκευή.\n\nΑυτό ισχύει οποιαδήποτε στιγμή μέχρι 14 μέρες αφού εγκρίνεις το έτοιμο πρόγραμμα.',
      heroProof: 'Το PAP Center στη Θεσσαλονίκη άφησε το παλιό του πρόγραμμα για ένα CRM που φτιάξαμε εμείς, σε λειτουργία από τον Σεπτέμβριο του 2026.',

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
          title: 'Δύο εγκρίσεις: το πρόγραμμά σου προχωράει όταν το εγκρίνεις εσύ',
          blocks: [
            {
              type: 'diagram',
              boxes: [
                {title: 'Πρώτα: η κλήση των 30 λεπτών.', text: 'Σου δείχνουμε σε demo ένα πρόγραμμα που έχουμε φτιάξει, με δοκιμαστικά δεδομένα.'},
                {
                  title: 'Πρώτη έγκριση: το demo.',
                  text: 'Σου το παρουσιάζουμε, και αν το εγκρίνεις, πληρώνεις την αμοιβή του demo και ξεκινάμε αμέσως. Αν έχουν ήδη καλυφθεί οι 2 θέσεις του μήνα, ξεκινάμε τον επόμενο μήνα.'
                },
                {
                  title: 'Η δέσμευσή μας: η πρώτη έκδοση σε λειτουργία μέσα σε 1 μήνα από την έναρξη.',
                  text: 'Μέχρι να εγκρίνεις το έτοιμο πρόγραμμα, τη φιλοξενούμε και συνεχίζουμε να την εξελίσσουμε, χωρίς επιπλέον χρέωση.'
                },
                {
                  title: 'Δεύτερη έγκριση: το έτοιμο πρόγραμμα.',
                  text: 'Σου το παρουσιάζουμε το αργότερο 2 εβδομάδες αφού μπει σε λειτουργία η πρώτη έκδοση.\n\nΩς τότε έχουμε περάσει τα παλιά δεδομένα, όσα μπορούν να βγουν από το παλιό πρόγραμμα ή το Excel, και έχουμε εκπαιδεύσει τους υπαλλήλους σου.\n\nΜετά την παρουσίαση έχεις 14 μέρες να το εγκρίνεις και να πληρώσεις το υπόλοιπο, ή να ζητήσεις πίσω τα χρήματά σου.\n\nΑν δεν μας απαντήσεις μέσα σε αυτές τις 14 μέρες, το θεωρούμε εγκεκριμένο.'
                },
                {title: 'Μετά τη δεύτερη έγκριση:', text: 'Care ή Evolve, με χρέωση από τον επόμενο μήνα, ή παίρνεις τον κώδικα.'}
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's09-proof',
          title: 'Το PAP Center στη Θεσσαλονίκη άφησε το παλιό του πρόγραμμα για ένα που φτιάξαμε εμείς, σε λειτουργία από τον Σεπτέμβριο του 2026',
          blocks: [
            {type: 'p', text: 'Το PAP Center είναι κέντρο τριχόπτωσης και προσθετικής μαλλιών στη Θεσσαλονίκη.'},
            {type: 'p', text: 'Διαχειριζόταν τους πελάτες, την αποθήκη, τα έξοδα και τις αναφορές του με ένα παλιό πρόγραμμα φτιαγμένο για Windows XP.'},
            {type: 'p', text: 'Στα σημερινά Windows δεν δούλευε πια σωστά, και το κέντρο φοβόταν ότι θα σταματήσει τελείως.'},
            {type: 'p', text: 'Ξεκινήσαμε να φτιάχνουμε το νέο του CRM τον Ιούλιο του 2026, και μπήκε σε λειτουργία τον Σεπτέμβριο του 2026.'},
            {type: 'p', text: 'Το προσωπικό το χρησιμοποιεί κάθε μέρα, και από τον Ιούλιο του 2026 κάνουμε αλλαγές κάθε εβδομάδα.'},
            {type: 'caseStudy', text: 'Δες πώς φτιάξαμε το CRM του PAP Center', href: PROJECT.papCenter.el, location: 's09-project-pap-center'},
            {type: 'p', text: 'Η Fiji Solutions είναι Snowflake AI Data Cloud Select Partner, και θα μας βρεις στον κατάλογο συνεργατών της Snowflake.'}
          ]
        },
        {
          kind: 'content',
          id: 's07-offer-stack',
          title: 'Πέντε μέρη, και η κατασκευή έχει μία σταθερή τιμή',
          blocks: [
            {
              type: 'table',
              head: ['', 'Τι παίρνεις'],
              stackOnPhone: true,
              rowHeaders: true,
              rows: [
                ['Η κλήση των 30 λεπτών', 'Δωρεάν, για ένα πρόγραμμα ή μία διαδικασία που θέλεις να αλλάξεις.\n\nΣου δείχνουμε σε demo ένα πρόγραμμα που έχουμε φτιάξει, με δοκιμαστικά δεδομένα, και στο τέλος ξέρεις αν σου ταιριάζει.\n\nΣτην κλήση δεν φτιάχνουμε σχέδια για σένα.'],
                ['Το δικό σου demo', 'Η δική σου διαδικασία σε σχέδιο Figma και σε demo που το δοκιμάζεις με κλικ.\n\nΑν το εγκρίνεις στην παρουσίασή του, παίρνεις και το γραπτό σχέδιο κατασκευής: οθόνες, ρόλοι, η μεταφορά των δεδομένων και τι μένει απέξω.'],
                ['Το πρόγραμμά σου, σε λειτουργία', 'Μια web εφαρμογή στα ελληνικά για τη διαδικασία που διαλέγεις, δίπλα στο ERP που έχεις: έως 5 οθόνες και 3 ρόλους, με το πολύ 4 συναντήσεις.\n\nΑν ταιριάζει στη διαδικασία σου, περιλαμβάνει και μία δουλειά που την κάνει το AI, για παράδειγμα διαβάζει τις παραγγελίες που σου έρχονται.\n\nΤη χρήση του μοντέλου AI την πληρώνεις εσύ, ακριβώς όσο κοστίζει.\n\nΔεσμευόμαστε ότι η πρώτη έκδοση μπαίνει σε λειτουργία μέσα σε 1 μήνα από την έναρξη της κατασκευής, και εκπαιδεύουμε τους υπαλλήλους σου.'],
                ['Τα παλιά σου δεδομένα, στο νέο πρόγραμμα', 'Μία μεταφορά των παλιών δεδομένων, όπου το παλιό πρόγραμμα ή το Excel επιτρέπει εξαγωγή.'],
                ['Ο κώδικας, δικός σου', 'Μετά τη δεύτερη έγκριση διαλέγεις Care ή Evolve, μηνιαία πλάνα φροντίδας με δική τους τιμή. Ή, αφού εξοφλήσεις, παίρνεις όλο τον κώδικα χωρίς επιπλέον χρέωση.']
              ]
            },
            {type: 'p', text: 'Δεν περιλαμβάνει νέο ERP, myDATA ή ηλεκτρονική τιμολόγηση, e-shop, site ή εφαρμογή για κινητό.'},
            {type: 'p', text: 'Η πρώτη έκδοση είναι μικρή επίτηδες, γιατί με αυτά τα όρια η τιμή μένει σταθερή.'},
            {type: 'p', text: 'Αν θέλεις να αλλάξεις όλη την επιχείρηση μονομιάς, αυτή η πρόταση δεν σου κάνει.'}
          ]
        },
        {
          kind: 'cta',
          id: 's18-cta-1',
          text: 'Στην κλήση των 30 λεπτών μας δείχνεις πού γίνεται σήμερα η δουλειά.\n\nΑναλαμβάνουμε το πολύ 2 νέους πελάτες τον μήνα.'
        },
        {
          kind: 'content',
          id: 's12-what-it-costs',
          title: 'Δύο πληρωμές, και την καθεμία την πληρώνεις μετά από δική σου έγκριση',
          blocks: [
            {type: 'p', text: 'Πρώτα οι δικοί σου αριθμοί: ώρες την εβδομάδα σε αυτή τη δουλειά × άτομα × εβδομάδες τον χρόνο × ωριαίο κόστος ανά άτομο.'},
            {type: 'p', text: 'Τόσο σου κοστίζει κάθε χρόνο αν η δουλειά μείνει όπως είναι.'},
            {type: 'p', text: 'Απέναντι σε αυτό, η κατασκευή κοστίζει 7.500 € + ΦΠΑ, σε δύο πληρωμές:'},
            {
              type: 'table',
              head: ['Πότε', 'Ποσό'],
              rowHeaders: true,
              rows: [
                ['Όταν εγκρίνεις το demo σου', '2.000 € + ΦΠΑ'],
                ['Όταν εγκρίνεις το έτοιμο πρόγραμμα', '5.500 € + ΦΠΑ'],
                ['Σύνολο', '7.500 € + ΦΠΑ']
              ]
            },
            {type: 'p', text: 'Αν δεν μας απαντήσεις μέσα σε 14 μέρες από την παρουσίαση του έτοιμου προγράμματος, το θεωρούμε εγκεκριμένο.'},
            {type: 'p', text: 'Μέχρι να εγκρίνεις το έτοιμο πρόγραμμα, φιλοξενούμε την πρώτη έκδοση και συνεχίζουμε να την εξελίσσουμε χωρίς επιπλέον χρέωση.'},
            {type: 'p', text: 'Αν τα παλιά δεδομένα δεν μπορούν να εξαχθούν μέσα σε 3 εργάσιμες μέρες, η μεταφορά βγαίνει από τη συμφωνία.'},
            {type: 'p', text: 'Τότε αφαιρούμε 500 € από την τελική πληρωμή.'},
            {type: 'p', text: 'Μετά τη δεύτερη έγκριση διαλέγεις ανάμεσα σε τρία. Το Care και το Evolve χρεώνονται από τον επόμενο μήνα:'},
            {
              type: 'ul',
              items: [
                {lead: 'Care, 290 € + ΦΠΑ τον μήνα:', text: 'φιλοξενία, αντίγραφα ασφαλείας, παρακολούθηση, διορθώσεις, ενημερώσεις ασφαλείας και μία μικρή αλλαγή τον μήνα.'},
                {lead: 'Evolve, 690 € + ΦΠΑ τον μήνα:', text: 'ό,τι έχει το Care, και αλλαγές κάθε εβδομάδα από μια λίστα που κρατάμε μαζί, με μία ωριαία συνάντηση τον μήνα.'},
                {lead: 'Ο κώδικας:', text: 'τον διαχειρίζεσαι εσύ, με δική σου ευθύνη.\n\nΑν θέλεις να τον εγκαταστήσουμε εμείς σε δικό σου υπολογιστή ή server, κοστίζει 1.000 € + ΦΠΑ, μία φορά.'}
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's13-guarantee',
          title: 'Τα χρήματα πίσω, οποιαδήποτε στιγμή μέχρι 14 μέρες αφού εγκρίνεις το έτοιμο πρόγραμμα',
          blocks: [
            {type: 'p', text: 'Οι όροι της εγγύησης:'},
            {
              type: 'ol',
              items: [
                'Ισχύει από την πρώτη σου πληρωμή, την αμοιβή του demo.',
                'Ισχύει σε δύο περιπτώσεις: αν δεν παραδώσουμε, ή αν δεν σε ικανοποιεί η συνεργασία μας.',
                'Σου επιστρέφουμε όλα τα χρήματα που μας έχεις πληρώσει για την κατασκευή: την αμοιβή του demo και την τελική πληρωμή.\n\nΑν πάρεις πίσω τα χρήματα, κλείνουμε το πρόγραμμα και σου δίνουμε τα δεδομένα σου σε αρχείο, χωρίς τον κώδικα.',
                'Η εγγύηση τελειώνει 14 μέρες αφού εγκρίνεις το έτοιμο πρόγραμμα.\n\nΔεν καλύπτει το Care, το Evolve ή την εγκατάσταση του κώδικα.'
              ]
            },
            {type: 'p', text: 'Για ό,τι αφορά την εγγύηση, γράψε μας στο info@fijisolutions.net.'}
          ]
        },
        {
          kind: 'cta',
          id: 's18-cta-2',
          text: 'Δεν πληρώνεις τίποτα πριν εγκρίνεις το demo σου.'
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
                ['Το δικό σου πρόγραμμα, με εμάς', 'Μια web εφαρμογή στα ελληνικά για τη διαδικασία που διαλέγεις, δίπλα στο ERP σου', 'Τον χρόνο σου: την κλήση, την παρουσίαση του demo και το πολύ 4 συναντήσεις']
              ]
            }
          ]
        },
        {kind: 'faq', id: 's15-faq', title: 'Η τιμή είναι σταθερή, το ERP σου μένει και το AI μπαίνει όπου ταιριάζει'},
        {
          kind: 'content',
          id: 's14-capacity',
          title: 'Αναλαμβάνουμε το πολύ 2 νέους πελάτες τον μήνα',
          blocks: [
            {type: 'p', text: 'Όταν καλυφθούν οι 2 θέσεις ενός μήνα, όποιος έρθει μετά περιμένει ως τον επόμενο μήνα.'}
          ]
        },
        {
          kind: 'content',
          id: 's19-close',
          title: 'Ένα δικό σου πρόγραμμα στη θέση του παλιού',
          blocks: [
            {type: 'p', text: 'Δεσμευόμαστε ότι η πρώτη έκδοση μπαίνει σε λειτουργία μέσα σε 1 μήνα από την έναρξη της κατασκευής.'},
            // QA round 7 (2026-11-30, KN7): the capacity line is back as the second-to-last paragraph (D73, worded per D83 since
            // round 10); ~~«Στην κλήση των 30
            // λεπτών μας δείχνεις πού γίνεται σήμερα η δουλειά. Ύστερα βλέπεις»~~ is cut (CTA block 1 says it).
            {type: 'p', text: 'Βλέπεις το δικό σου demo, και αν το εγκρίνεις, πληρώνεις 2.000 € + ΦΠΑ και ξεκινάμε την κατασκευή.'},
            {type: 'p', text: 'Αν εγκρίνεις το έτοιμο πρόγραμμα, πληρώνεις τα υπόλοιπα 5.500 € + ΦΠΑ, συνολικά 7.500 € + ΦΠΑ.'},
            {type: 'p', text: 'Αν δεν παραδώσουμε ή δεν σε ικανοποιεί η συνεργασία μας, σου επιστρέφουμε όλα τα χρήματα που έχεις πληρώσει για την κατασκευή.'},
            {type: 'p', text: 'Αυτό ισχύει οποιαδήποτε στιγμή μέχρι 14 μέρες αφού εγκρίνεις το έτοιμο πρόγραμμα.'},
            {type: 'p', text: 'Αναλαμβάνουμε το πολύ 2 νέους πελάτες τον μήνα.'},
            {type: 'p', text: 'Επόμενο βήμα: συμπλήρωσε τη φόρμα παρακάτω.'}
          ]
        }
      ],

      // S15. Four answers since the D78 trim (2026-11-30). The questions are in the buyer's voice, so «Ποιοι είστε»
      // addresses Fiji. No answer carries a euro figure. Rendered as HTML only (no FAQPage node, faqFreeze.ts).
      faqs: [
        {q: '«Θα κρατήσει η τιμή και ό,τι συμφωνήσαμε, ή θα βγουν έξτρα στην πορεία;»', a: 'Η τιμή είναι σταθερή για ό,τι γράφει το σχέδιο κατασκευής, που το παίρνεις γραπτό όταν εγκρίνεις το demo σου: τι μπαίνει και τι μένει απέξω.\n\nΌ,τι βγαίνει έξω από αυτό γίνεται δεύτερη έκδοση με δική της τιμή, και μπορείς να πεις όχι.'},
        {q: '«Έχουμε ήδη ERP. Πρέπει να το αλλάξουμε;»', a: 'Όχι. ERP δεν πουλάμε. Το νέο πρόγραμμα μπαίνει δίπλα σε αυτό που έχεις.'},
        {q: '«Δεν μπορεί πια να το κάνει αυτό το AI;»', a: 'Αν το AI ταιριάζει σε μία δουλειά της διαδικασίας σου, για παράδειγμα να διαβάζει τις παραγγελίες που έρχονται, το βάζουμε να την κάνει, και αυτό μπαίνει στην τιμή της κατασκευής.\n\nΤη χρήση του μοντέλου AI την πληρώνεις εσύ, ακριβώς όσο κοστίζει.\n\nΤο πρόγραμμα που ανοίγουν κάθε μέρα οι υπάλληλοί σου δεν εξαρτάται από το AI.'},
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
      formMicrocopy: 'Δεν πληρώνεις τίποτα πριν εγκρίνεις το demo σου.',
      formSuccess: 'Ευχαριστούμε, το λάβαμε. Διάλεξε τώρα ώρα για την κλήση των 30 λεπτών.',
      formSuccessUnder5k: 'Ευχαριστούμε, το λάβαμε. Θα σου απαντήσουμε με email.',
      formSendError: 'Κάτι πήγε στραβά. Δοκίμασε ξανά ή γράψε μας στο info@fijisolutions.net.',
      bookingBefore: '',
      bookingLink: 'Άνοιξε το ημερολόγιο',
      bookingAfter: '.'
    },

    en: {
      // offer.yaml seo.title.en (58 characters) and seo.description.en (153), verbatim.
      metaTitle: 'Replace old software with your own system | Fiji Solutions',
      metaDescription:
        'Move work from the old program, Excel and messages into a system of your own, next to the ERP you keep. Pay nothing before you see and approve your demo.',
      // TODO(charis): no English keyword research exists (offer.yaml seo.secondary_keywords); no metaKeywords until one is confirmed.
      ogAlt: 'Fiji Solutions: Replace your old program with one of your own. See your demo before you pay a cent.',

      // 2026-11-30 (D78): the offer's English name, ~~'Version 1: The Replacement Build'~~. Also the anchor text of
      // every English link to this page (offerLinks.ts, AboutPage, PortfolioOfferLink, the audit and service blocks).
      eyebrow: 'Your own program, in place of the old one',
      title: 'Replace your old program with one of your own. See your demo before you pay a cent.',
      subhead:
        'We call it the Two-Yes Build: you pay for your own demo only if you approve it, and for the finished app when you approve that too.',
      button: 'Book my free 30-minute call',
      riskRemover: 'If we do not deliver or you are not happy with how we work together, you get back all the money you have paid for the build.\n\nThat holds at any point until 14 days after you approve the finished app.',
      heroProof: 'PAP Center in Thessaloniki replaced its old program with a CRM we built, live since September 2026.',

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
          title: 'The Two-Yes Build: your system moves forward on your two yeses',
          blocks: [
            {
              type: 'diagram',
              boxes: [
                {title: 'First: the 30-minute call.', text: 'We show you a demo of a system we have built, on mock data.'},
                {title: 'Yes one: your demo walkthrough.', text: 'If you approve it, you pay its fee and the build starts right away. If this month\'s 2 places are already taken, it starts the next month.'},
                {
                  title: 'Within 1 month of the build starting: the first version live, as we commit.',
                  text: 'Until you approve the finished app, we host it and keep developing it, inside the build price.'
                },
                {
                  title: 'Yes two: the finished app.',
                  text: 'We present it at the latest 2 weeks after the first version goes live, with your old data moved in where it could be exported and your staff trained.\n\nYou then have 14 days to approve it and pay the rest, or to ask for your money back.\n\nIf you do not answer within those 14 days, it counts as approved.'
                },
                {title: 'After yes two.', text: 'Care or Evolve, billed from the following month, or you take the code.'}
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's09-proof',
          title: 'PAP Center in Thessaloniki left its old program for one we built, live since September 2026',
          blocks: [
            {type: 'p', text: 'PAP Center is a hair-loss and hair prosthetics centre in Thessaloniki.'},
            {type: 'p', text: 'It ran its customers, stock, expenses and reports on an old program built for Windows XP.'},
            {type: 'p', text: 'It no longer worked properly on current Windows, and they feared it would stop altogether.'},
            {type: 'p', text: 'We started building their new CRM in July 2026, and it went live in September 2026.'},
            {type: 'p', text: 'Their staff use it every day, and we have shipped changes every week since July 2026.'},
            {type: 'caseStudy', text: 'See how we built PAP Center\'s CRM', href: PROJECT.papCenter.en, location: 's09-project-pap-center'},
            {type: 'p', text: 'Fiji Solutions is a Snowflake AI Data Cloud Select Partner, listed in Snowflake\'s partner directory.'}
          ]
        },
        {
          kind: 'content',
          id: 's07-offer-stack',
          title: 'Five parts, and the build has one fixed price',
          blocks: [
            {
              type: 'table',
              head: ['', 'What you get'],
              stackOnPhone: true,
              rowHeaders: true,
              rows: [
                ['The 30-Minute Call', 'Thirty minutes, free, on the one program or process you want replaced.\n\nWe show you a demo of a system we have built, on mock data, and you leave knowing whether this fits you.\n\nWe make no designs for you on the call.'],
                ['Your Own Demo', 'Your own process as a Figma design and a clickable prototype.\n\nIf you approve it at the walkthrough, you also get the Build Plan: your screens, roles, the data import and what stays out, in writing.'],
                ['Your System, Live', 'A Greek web app for the process you name, next to the ERP you keep: up to 5 screens and 3 roles, with at most 4 build meetings.\n\nIf it suits your process, it includes one AI job, for example reading incoming orders.\n\nYou pay what the AI model costs to run, with nothing added.\n\nWe commit to having the first version live within 1 month of the build starting, and we train your staff.'],
                ['Your Old Data, Moved In', 'One import of your old data, where the old program or sheet lets it be exported.'],
                ['Your Code, Yours', 'After yes two you choose Care or Evolve, monthly plans with their own price. Or, once the full price is paid, you take all the source code at no extra charge.']
              ]
            },
            {type: 'p', text: 'Not included: a new ERP, myDATA or e-invoicing, an e-shop, a website or a mobile app.'},
            {type: 'p', text: 'The first version is small on purpose, because those limits are what keep the price fixed.'},
            {type: 'p', text: 'If you want to change the whole business in one go, this is the wrong offer for you.'}
          ]
        },
        {
          kind: 'cta',
          id: 's18-cta-1',
          text: 'On the 30-minute call you show us where the work lives today.\n\nWe take on at most 2 new clients a month.'
        },
        {
          kind: 'content',
          id: 's12-what-it-costs',
          title: 'Two payments, each due when you approve',
          blocks: [
            {type: 'p', text: 'First, your own numbers: hours a week on this process × people × weeks a year × the cost of one of their hours.'},
            {type: 'p', text: 'That is what keeping the process as it is costs you each year.'},
            {type: 'p', text: 'Against that, the build is EUR 7,500 plus VAT, in two payments:'},
            {
              type: 'table',
              head: ['When', 'Amount'],
              rowHeaders: true,
              rows: [
                ['When you approve your demo', 'EUR 2,000 plus VAT'],
                ['When you approve the finished app', 'EUR 5,500 plus VAT'],
                ['Total', 'EUR 7,500 plus VAT']
              ]
            },
            {type: 'p', text: 'If you do not answer within 14 days of the finished app\'s presentation, it counts as approved.'},
            {type: 'p', text: 'Until you approve the finished app, hosting and further work on the live first version are included in the build price.'},
            {type: 'p', text: 'If your old data cannot be extracted within 3 working days, the import leaves the scope and EUR 500 comes off the final payment.'},
            {type: 'p', text: 'After yes two you choose, and Care or Evolve is billed from the following month:'},
            {
              type: 'ul',
              items: [
                {lead: 'Care, EUR 290 a month plus VAT:', text: 'hosting, backups, monitoring, fixes, security updates and one small change a month.'},
                {lead: 'Evolve, EUR 690 a month plus VAT:', text: 'everything in Care, plus changes shipped every week from a ticket list, and one 1-hour meeting a month.'},
                {lead: 'The code:', text: 'you run it yourself, at your own responsibility.\n\nIf you want us to install it on your own PC or server, that is EUR 1,000 plus VAT, once.'}
              ]
            }
          ]
        },
        {
          kind: 'content',
          id: 's13-guarantee',
          title: 'Money back at any point until 14 days after you approve the finished app',
          blocks: [
            {type: 'p', text: 'The terms:'},
            {
              type: 'ol',
              items: [
                'It starts with your first payment, the demo fee.',
                'It applies in two cases: we do not deliver, or you are not happy with how we work together.',
                'We refund all the money you have paid us for the build: the demo fee and the final payment.\n\nIf you take it back, we switch the app off and give you your data as an export, without the code.',
                'It ends 14 days after you approve the finished app.\n\nIt does not cover Care, Evolve or the code setup.'
              ]
            },
            {type: 'p', text: 'Anything about the guarantee: write to info@fijisolutions.net.'}
          ]
        },
        {
          kind: 'cta',
          id: 's18-cta-2',
          text: 'You pay nothing before you approve your demo.'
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
                ['Your own system, with us', 'A Greek web app for the process you name, next to your ERP', 'Your time: the call, the walkthrough and at most 4 build meetings']
              ]
            }
          ]
        },
        {kind: 'faq', id: 's15-faq', title: 'The price is fixed, your ERP stays, and AI goes where it fits'},
        {
          kind: 'content',
          id: 's14-capacity',
          title: 'We take on at most 2 new clients a month',
          blocks: [
            {type: 'p', text: 'When a month\'s 2 places are taken, the next client waits for the following month.'}
          ]
        },
        {
          kind: 'content',
          id: 's19-close',
          title: 'Your own program in place of the old one',
          blocks: [
            {type: 'p', text: 'Our commitment: the first version live within 1 month of the build starting.'},
            // QA round 7 (2026-11-30, KN7): as the Greek S19.
            {type: 'p', text: 'You see your own demo, and if you approve it, you pay EUR 2,000 plus VAT and we start the build.'},
            {type: 'p', text: 'If you approve the finished app, you pay the remaining EUR 5,500 plus VAT, EUR 7,500 plus VAT in total.'},
            {type: 'p', text: 'If we do not deliver or you are not happy with how we work together, you get back all the money you have paid for the build.'},
            {type: 'p', text: 'That holds at any point until 14 days after you approve the finished app.'},
            {type: 'p', text: 'We take on at most 2 new clients a month.'},
            {type: 'p', text: 'Your next step: fill in the form below.'}
          ]
        }
      ],

      faqs: [
        {q: '"Will the price and the scope hold, or will extras turn up later?"', a: 'The price is fixed for what the Build Plan says, and you get the Build Plan in writing when you approve your demo: what is in and what stays out.\n\nAnything beyond it becomes a priced version 2 that you can decline.'},
        {q: '"We already have an ERP. Do we have to change it?"', a: 'No. We never sell an ERP. The new system sits next to the one you keep.'},
        {q: '"Can\'t AI do this now?"', a: 'Where one job in your process suits it, for example reading incoming orders, we add AI for that job, inside the build price.\n\nYou pay what the AI model costs to run, with nothing added.\n\nThe system your staff use every day does not depend on it.'},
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
      formMicrocopy: 'You pay nothing before you approve your demo.',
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
