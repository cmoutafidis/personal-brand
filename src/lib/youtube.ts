// The two YouTube addresses a post's video block needs (social-media-content G8, weekly-article.md WA6), built in one
// place so the player in BlogVideo.tsx and the VideoObject in blogSchema.ts cannot point at different videos. The id
// is checked to be 11 characters of [A-Za-z0-9_-] by scripts/seo-content-check.py, so it cannot carry a path or a
// query into either URL.

export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

/** Only for structured data. The page never loads it: the player box shows no thumbnail before the click. */
export function youtubeThumbnailUrl(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}
