'use client';

import {useEffect, useRef, useState} from 'react';
import {Play} from 'lucide-react';
import type {Language} from '@/types/language';
import {youtubeEmbedUrl} from '@/lib/youtube';

// The week's long video in a post (social-media-content G8, weekly-article.md WA6). Until the reader clicks, this is
// a plain box with the title and a play button and makes NO request to YouTube or Google: no iframe, no script and
// no thumbnail from i.ytimg.com, since a poster fetched from there would already tell Google who is reading. The
// click swaps in the youtube-nocookie.com player with autoplay=1, because the click was the reader's choice to play.
// Desktop browsers then play at once. iOS Safari and some mobile browsers do not pass the click on to a player that
// mounts after it, so there the reader taps the player's own button once more; playsinline=1 keeps that inline.
// One tap there too would need YouTube's IFrame API script, a second YouTube request, which WA6 does not take on.
// BlogPost.tsx stays a server component; only this box runs in the browser.
//
// Focus (2026-12-10 review): the click unmounts the focused button, so the iframe takes focus itself, or a keyboard
// reader is left on <body>. The focus ring is drawn inset, because the box's overflow-hidden clips anything outside.

const PLAY_LABEL: Record<Language, string> = {el: 'Αναπαραγωγή βίντεο', en: 'Play video'};

export default function BlogVideo({youtubeId, title, label, language}: {
  youtubeId: string;
  title: string;
  label?: string;
  language: Language;
}) {
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (playing) frameRef.current?.focus();
  }, [playing]);

  return (
    <figure className="my-8">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-900">
        {playing ? (
          <iframe
            ref={frameRef}
            src={`${youtubeEmbedUrl(youtubeId)}?autoplay=1&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${PLAY_LABEL[language]}: ${title}`}
            className="group absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-gray-800 to-gray-950 p-6 text-center outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary-400"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg transition-colors group-hover:bg-primary-700 group-focus-visible:bg-primary-700">
              <Play className="ml-1 h-8 w-8" aria-hidden="true"/>
            </span>
            <span className="max-w-xl text-base sm:text-lg font-semibold leading-snug text-white">{title}</span>
          </button>
        )}
      </div>
      {label ? <figcaption className="mt-2 break-words text-sm text-gray-500 dark:text-gray-400">{label}</figcaption> : null}
    </figure>
  );
}
