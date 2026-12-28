import type {Metadata} from 'next';
import {BLOG_AUTHOR, PERSON_REF, ORGANISATION_ID} from '@/lib/person';
import type {Language} from '@/types/language';
import {defaultOgImage, LOGO_IMAGE_OBJECT} from '@/lib/alternates';
import type {BlogFaqBlock, BlogPost, BlogSourcesBlock, BlogVideoBlock} from '@/types/blog';
import {blogFaqPageAllowed} from '@/lib/faqFreeze';
import {blogFigure, figureCard, figureImage} from '@/lib/blogFigures';
import {youtubeEmbedUrl, youtubeThumbnailUrl} from '@/lib/youtube';

// Metadata and JSON-LD for blog posts, derived from the post object the page renders.
//
// Same reason as offerSchema.ts and lib/alternates.ts: a hand-written canonical is a chance to
// point at the wrong locale, and a hand-written FAQ schema is a chance to drift from the rendered
// FAQ. Both come from one place here.
//
// ⚠️ Unlike buildAlternates(), this does NOT emit both locales unconditionally. A post with no
// translation gets a self-referencing hreflang set: claiming an `en` twin that does not exist
// points Google at a URL that 404s.
// ⛔ No price anywhere, in copy or structured data (CLAUDE.md rule 7). No rating, no review.
// Note 2026-10-26 (offer-os gtm/seo-plan-2026-10 D-08): the site-wide "no price anywhere" rule is
// retired for offers with a set price, which now show it in the visitor's currency. Blog posts are
// not priced offers, so for this file nothing changes: posts and cost posts carry no figures, and a
// cost post links to the priced offer where one exists (goal D9, done 2026-10-29).

const SITE = 'https://www.fijisolutions.net';

export function blogPostUrl(slug: string, lang: Language): string {
  return `${SITE}/${lang}/blog/${slug}`;
}

export function buildBlogPostMetadata(post: BlogPost, lang: Language): Metadata {
  const url = blogPostUrl(post.slug, lang);
  const title = post.metaTitle ?? `${post.title} | Fiji Solutions`;

  const languages: Record<string, string> = post.twinSlug
    ? {
      el: blogPostUrl(lang === 'el' ? post.slug : post.twinSlug, 'el'),
      en: blogPostUrl(lang === 'en' ? post.slug : post.twinSlug, 'en'),
      'x-default': blogPostUrl(lang === 'en' ? post.slug : post.twinSlug, 'en'),
    }
    : {[lang]: url, 'x-default': url};

  return {
    title,
    description: post.excerpt,
    keywords: `${post.tags.join(', ')}, Fiji Solutions`,
    authors: [{name: BLOG_AUTHOR[lang].name, url: `${SITE}${BLOG_AUTHOR[lang].aboutHref}`}],
    alternates: {canonical: url, languages},
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.excerpt,
      locale: lang === 'el' ? 'el_GR' : 'en_US',
      siteName: 'Fiji Solutions',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      tags: post.tags,
      // D10 (D-116): a post with a hero shares its diagram's card instead of the locale's generic one.
      images: [post.hero
        ? {url: figureCard(post.hero), width: 1200, height: 630, alt: blogFigure(post.hero).alt}
        : {url: defaultOgImage(lang), width: 1200, height: 630, alt: post.title}],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@fiji_solutions',
      title: post.title,
      description: post.excerpt,
      images: [post.hero ? figureCard(post.hero) : defaultOgImage(lang)],
    },
  };
}

export function blogPostSchema(post: BlogPost, lang: Language) {
  const url = blogPostUrl(post.slug, lang);
  const faq = post.body.find((b): b is BlogFaqBlock => b.type === 'faq');
  const sources = post.body.find((b): b is BlogSourcesBlock => b.type === 'sources');
  const video = post.body.find((b): b is BlogVideoBlock => b.type === 'video');
  // `@id` added and `url` de-localised 2026-09-02: this was a fresh inline Organization on every
  // one of the fourteen articles, declaring `url: …/el` and competing with the real `#organisation`
  // node in RootShell rather than referencing it. `name`, `url` and `logo` stay because Google reads
  // `publisher.logo` for article results.
  const publisher = {
    '@type': 'Organization',
    '@id': ORGANISATION_ID,
    name: 'Fiji Solutions',
    url: SITE,
    logo: LOGO_IMAGE_OBJECT,
  };

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      url,
      mainEntityOfPage: {'@type': 'WebPage', '@id': url},
      inLanguage: lang,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt ?? post.publishedAt,
      // ⚠️ THE AUTHOR IS THE CANONICAL PERSON NODE, NOT `post.author`.
      //
      // One `@id` merges this author with the node at charismoutafidis.com, which carries the four
      // name spellings in `alternateName`; the sibling company's posts reference the same `@id`.
      // `name` is the byline the page prints in this locale (BLOG_AUTHOR), so the markup and the
      // visible author agree: "Charis Moutafidis" in English, «Χάρης Μουταφίδης» in Greek.
      //
      // Since 2026-10-27 (seo-plan-2026-10 B3, D-12, D-27) every post is signed; there is no
      // company fallback any more.
      author: {...PERSON_REF, name: BLOG_AUTHOR[lang].name, worksFor: {'@id': ORGANISATION_ID}},
      publisher,
      keywords: post.tags.join(', '),
      articleSection: post.tags[0],
      isAccessibleForFree: true,
      // SCH-3 (2026-10-28, offer-os gtm/seo-plan-2026-10 C5): Google wants an image on every Article, at least
      // 1200 px wide. The first is the same 1200x630 card as the og:image above: since D10 (2026-10-30, IMG-6,
      // D-116) the hero diagram's own card where the post has one, else the locale's share card. The diagrams
      // themselves follow, so Google can pick a picture that is about the post.
      image: [
        {'@type': 'ImageObject', url: post.hero ? figureCard(post.hero) : defaultOgImage(lang), width: 1200, height: 630},
        ...(post.hero ? [figureImage(post.hero)] : []),
        ...post.body.flatMap((b) => (b.type === 'figure' ? [figureImage(b.figure)] : [])),
      ],
      // social-media-content G8 (weekly-article.md WA6): the week's long video, when the post shows one. Its date is
      // the video's own YouTube publish time when the block carries it, else the post's; no contentUrl, since the
      // file itself is YouTube's to serve. A crawler reading the thumbnail URL is fine: the page itself never loads
      // it before a click (BlogVideo.tsx).
      ...(video
        ? {
          video: {
            '@type': 'VideoObject',
            name: video.title,
            description: post.excerpt,
            thumbnailUrl: youtubeThumbnailUrl(video.youtubeId),
            uploadDate: video.uploadDate ?? post.publishedAt,
            embedUrl: youtubeEmbedUrl(video.youtubeId),
          },
        }
        : {}),
      ...(sources
        ? {citation: sources.items.map((s) => ({'@type': 'CreativeWork', name: s.label, url: s.url}))}
        : {}),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: lang === 'el' ? 'Αρχική' : 'Home', item: `${SITE}/${lang}`},
        {'@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/${lang}/blog`},
        {'@type': 'ListItem', position: 3, name: post.title, item: url},
      ],
    },
  ];

  // 2026-10-28 (offer-os gtm/seo-plan-2026-10 C10): only a post that carried this node on 2026-10-28
  // keeps it (src/lib/faqFreeze.ts). Every other post, the SEO loop's new ones included, still renders
  // its FAQ block in BlogPost.tsx and gets no FAQPage node.
  if (faq && faq.items.length > 0 && blogFaqPageAllowed(post.slug, lang)) {
    graph.push({
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {'@type': 'Answer', text: item.a},
      })),
    });
  }

  return {'@context': 'https://schema.org', '@graph': graph};
}
