import type {BlogPost} from '@/types/blog';

// Written by the SEO loop (offer-os gtm/seo-loop-2026-10), new for fiji-el, 2026-10-20.
// facts: ~~F-fiji-095~~, F-fiji-112, F-fiji-251, ~~F-fiji-255~~, F-fiji-258
// 2026-11-30 (offer-os gtm/smb-go-to-2026-12 DECISIONS.md D79, G7 site surfaces round 3): F-fiji-095 (the agent's
// accounts, prompts and rules are the client's, who can hand the work to anyone) and F-fiji-255 (no model trained, an
// existing model) were struck in offer-os gtm/seo-loop-2026-10/facts/fiji.md the same day, because they describe the
// retired ai-agent offer (D34). The lines that stood on them are removed: «έτοιμο» in the lead, the section
// ~~«Εκπαιδεύεται κάποιο μοντέλο στα δικά σου δεδομένα;»~~ with its three paragraphs, and the accounts section's
// ownership claims, which now carry the site's current sentence on ownership (the custom software page's FAQ, verbatim).
// The summary paragraph drops the two struck items. Nothing new is claimed. Greek through greek-copy; old and new
// lines in offer-os offers/fiji-solutions--legacy-replacement/derived/site-surfaces-2026-11-30.md, "Round 3". The
// accounts heading drops ~~«και οι κανόνες»~~, since the section no longer speaks of the rules.
const post: BlogPost = {
  id: 'ai-agent-pou-pane-dedomena-pelaton',
  slug: 'ai-agent-pou-pane-dedomena-pelaton',
  title: 'Αν βάλω AI agent στην επιχείρηση, πού πάνε τα δεδομένα των πελατών μου;',
  metaTitle: 'AI agent και δεδομένα πελατών: πού πάνε; | Fiji Solutions',
  excerpt: 'Πού τρέχει ο AI agent, τι βλέπει, ποιος τον ελέγχει και τι συμφωνείται γραπτά πριν επεξεργαστεί δεδομένα πελατών.',
  publishedAt: '2026-10-20',
  updatedAt: '2026-12-02',
  readingTime: 5,
  tags: ['AI agent', 'δεδομένα πελατών', 'GDPR', 'AWS'],
  hero: 'ai-agent-pou-pane-dedomena-pelaton-diadromi',
  body: [
    {
      type: 'paragraph',
      text: [
        'Τα δεδομένα των πελατών σου τρέχουν σε AWS, σε ένα μοντέλο που συμφωνείται μαζί σου πριν ξεκινήσει η κατασκευή του AI agent. Ο AI agent αγγίζει μόνο τα συστήματα στα οποία του δίνεις πρόσβαση, και πριν επεξεργαστεί οτιδήποτε, συμφωνείται γραπτά τι φτάνει σε ποιον πάροχο μοντέλου.',
      ],
    },
    {
      type: 'paragraph',
      text: [
        'Όταν σκέφτεσαι να βάλεις έναν AI agent να δουλεύει μέσα στην επιχείρησή σου, η ερώτηση αυτή έρχεται πριν από κάθε άλλη: πού καταλήγουν τα στοιχεία των πελατών σου τη στιγμή που ο agent τα διαβάζει, τα γράφει ή τα στέλνει κάπου. Πριν υπογράψεις οτιδήποτε, θέλεις να ξέρεις ποιος βλέπει τι, πού μένει αποθηκευμένο και ποιος αποφασίζει τι γίνεται μαζί του αύριο.',
      ],
    },
    {type: 'heading', text: 'Πού τρέχει ο AI agent'},
    {type: 'paragraph', text: ['Ο AI agent που φτιάχνουμε για την επιχείρησή σου τρέχει σε AWS.']},
    {
      type: 'paragraph',
      text: [
        'Το μοντέλο στο οποίο θα βασιστεί συμφωνείται μαζί σου πριν ξεκινήσει η κατασκευή του agent.',
      ],
    },
    {
      type: 'paragraph',
      text: [
        'Η υποδομή και το μοντέλο είναι κάτι που συζητάς και συμφωνείς εσύ, πριν δεσμευτείς σε τίποτα.',
      ],
    },
    {type: 'heading', text: 'Ποια συστήματα βλέπει ο AI agent'},
    {type: 'paragraph', text: ['Ο AI agent βλέπει μόνο τα συστήματα για τα οποία του έχεις δώσει πρόσβαση.']},
    {type: 'paragraph', text: ['Η τεκμηρίωση του agent αναφέρει κάθε σύνδεση που έχει.']},
    {
      type: 'paragraph',
      text: [
        'Η τεκμηρίωση καταγράφει κάθε σύνδεση του agent, οπότε βλέπεις ποια συστήματα του έχεις ανοίξει.',
      ],
    },
    {type: 'heading', text: 'Σε ποιον ανήκουν οι λογαριασμοί'},
    {
      type: 'paragraph',
      text: [
        'Όταν αποφασίζεις να βάλεις έναν AI agent στην επιχείρησή σου, ένα από τα πρώτα πράγματα που αξίζει να ξεκαθαρίσεις είναι σε ποιον ανήκουν οι λογαριασμοί και οι ρυθμίσεις του.',
      ],
    },
    {
      type: 'paragraph',
      text: [
        'Το γράφουμε μαζί σου πριν ξεκινήσει η υλοποίηση: σε ποιον ανήκουν ο κώδικας, τα δεδομένα και οι λογαριασμοί.',
      ],
    },
    {type: 'heading', text: 'Τι συμφωνείται γραπτά πριν επεξεργαστεί οτιδήποτε'},
    {
      type: 'paragraph',
      text: [
        'Τα δεδομένα σου παραμένουν δικά σου. Πριν ξεκινήσει οποιαδήποτε επεξεργασία, συμφωνείται γραπτά τι μπορεί να φτάσει σε ποιον πάροχο μοντέλου.',
      ],
    },
    {
      type: 'paragraph',
      text: [
        'Η συμφωνία για το τι επιτρέπεται να φτάσει πού υπάρχει γραπτά πριν ακόμα ξεκινήσει η επεξεργασία οποιασδήποτε πληροφορίας.',
      ],
    },
    {
      type: 'paragraph',
      text: [
        'Έτσι γνωρίζεις εκ των προτέρων ποιος πάροχος μοντέλου εμπλέκεται και τι συμφωνήθηκε για τα δεδομένα των πελατών σου.',
      ],
    },
    {
      type: 'paragraph',
      text: [
        'Όλα τα παραπάνω, η υποδομή στην οποία τρέχει ο agent, τα συστήματα στα οποία έχει πρόσβαση, η κυριότητα των λογαριασμών, και η γραπτή συμφωνία για τους παρόχους μοντέλων, είναι τα σημεία που αξίζει να έχεις ξεκαθαρίσει πριν βάλεις έναν AI agent να δουλεύει με τα δεδομένα των πελατών σου.',
      ],
    },
    {
      type: 'cta',
      heading: 'Σκέφτεσαι AI agent για την επιχείρησή σου;',
      // 2026-11-30 (offer-os gtm/smb-go-to-2026-12 D34; G7 site surfaces round 2): ai-agent is retired and the new
      // offer does not sell AI agents, so ~~href '/el/offers/ai-agent'~~ ~~'/el/offers/replace-old-software'~~ is the
      // custom software service page. ~~text «Δες πώς δουλεύουμε έναν AI agent πάνω στα δικά σου δεδομένα και
      // συστήματα.»~~ is the AI agents card line of the homepages (src/data/services.ts, 03-copy-home.md), and ~~label
      // «Δες την υπηρεσία AI agent»~~ is that page's own label (SERVICE_LABEL in offerLinks.ts). Greek through greek-copy.
      text: 'Ένας AI agent φτιαγμένος για μία δική σου διαδικασία, που δουλεύει μέσα στα εργαλεία που ήδη χρησιμοποιείς.',
      label: 'Εξατομικευμένο λογισμικό στην Ελλάδα',
      href: '/el/services/custom-software-development-greece',
    },
  ],
};

export default post;
