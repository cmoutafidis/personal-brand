#!/usr/bin/env python3
"""blog-video-a11y.py: the blog's click-to-load video box keeps its keyboard and mobile fixes.

Added 2026-12-10 (social-media-content G8 review, references/weekly-article.md WA6). src/components/BlogVideo.tsx
draws a play button inside an `overflow-hidden` box and swaps it for a youtube-nocookie.com iframe on click. The
first version had three faults that no build or type check sees, so this reads the source for them:

  1. The focus ring was an outer ring (or the browser's outline) on a button that fills an overflow-hidden box,
     so the box clipped it whole and a keyboard reader saw no focus at all (WCAG 2.4.7). The ring must be
     `ring-inset`, and `outline-none` is allowed only with such a ring.
  2. The click unmounts the focused button and nothing took focus, which left a keyboard or screen-reader user
     on <body>. The iframe must carry a ref that an effect focuses.
  3. The iframe mounts after the click, so `loading="lazy"` does nothing there, and without `playsinline=1`
     iOS opens the player fullscreen on the second tap it needs (iOS does not count the page's tap as the
     player's, so one-tap play is a desktop property; the comment in the component says so).

It is a source check, not a browser test: it proves the classes and the calls are there, not how they render.
Byte-identical in the Peak Code and the Fiji Solutions website.

    python3 scripts/blog-video-a11y.py              check src/components/BlogVideo.tsx
    python3 scripts/blog-video-a11y.py --selftest   prove every rule goes red
"""
import re
import sys

PATH = 'src/components/BlogVideo.tsx'


def tag(src, name):
    """The text of the first JSX opening tag <name ...> (up to its closing >, braces respected)."""
    i = src.find('<' + name)
    if i < 0:
        return None
    depth, j = 0, i
    while j < len(src):
        c = src[j]
        if c == '{':
            depth += 1
        elif c == '}':
            depth -= 1
        elif c == '>' and depth == 0:
            return src[i:j + 1]
        j += 1
    return None


def problems(src):
    out = []
    button, iframe = tag(src, 'button'), tag(src, 'iframe')
    if button is None or iframe is None:
        return [f'{PATH}: no <button> or no <iframe> found']
    cls = ' '.join(re.findall(r'className="([^"]*)"', button)).split()
    has_ring = any(re.fullmatch(r'focus-visible:ring-\d+', c) or c == 'focus-visible:ring' for c in cls)
    inset = 'focus-visible:ring-inset' in cls
    kills_outline = any(c in ('outline-none', 'focus:outline-none', 'focus-visible:outline-none') for c in cls)
    if has_ring and not inset:
        out.append(f'{PATH}: the play button\'s focus ring is outside it, where the overflow-hidden box clips it; add focus-visible:ring-inset')
    if kills_outline and not (has_ring and inset):
        out.append(f'{PATH}: the play button removes the outline without an inset focus ring, so focus is invisible')
    if not kills_outline and not has_ring:
        out.append(f'{PATH}: the play button relies on the browser outline, which the overflow-hidden box clips; give it an inset focus ring')
    m = re.search(r'\bref=\{(\w+)\}', iframe)
    if not m:
        out.append(f'{PATH}: the iframe has no ref, so focus cannot move into it after the click')
    elif not re.search(r'useEffect\(\s*\(\)\s*=>\s*\{[^}]*\b' + re.escape(m.group(1)) + r'\.current\?\.focus\(\)', src):
        out.append(f'{PATH}: no effect focuses {m.group(1)} once the player mounts')
    if re.search(r'\bloading=', iframe):
        out.append(f'{PATH}: the iframe mounts on click, so it takes no loading attribute')
    if 'playsinline=1' not in iframe:
        out.append(f'{PATH}: the iframe src lacks playsinline=1')
    return out


def main():
    with open(PATH, encoding='utf-8') as f:
        probs = problems(f.read())
    for p in probs:
        print(f'::error::{p}')
    print(f'blog-video-a11y: {len(probs)} problem(s) in {PATH}')
    return 1 if probs else 0


GOOD = """
import { useEffect, useRef, useState } from 'react';
export default function BlogVideo() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (playing) frameRef.current?.focus();
  }, [playing]);
  return (
    <div className="relative overflow-hidden">
      {playing ? (
        <iframe
          ref={frameRef}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`}
          title={title}
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white">
          x
        </button>
      )}
    </div>
  );
}
"""


def selftest():
    fails = []

    def expect(name, src, red):
        if bool(problems(src)) != red:
            fails.append(name)

    expect('good', GOOD, False)
    expect('outer ring', GOOD.replace(' focus-visible:ring-inset', ''), True)
    expect('outline-none, no ring', GOOD.replace(' focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white', ''), True)
    expect('focus:outline-none with outer ring', GOOD.replace('outline-none focus-visible:ring-4 focus-visible:ring-inset', 'focus:outline-none focus-visible:ring-4'), True)
    expect('no focus style at all', GOOD.replace(' outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white', ''), True)
    expect('no ref', GOOD.replace('          ref={frameRef}\n', ''), True)
    expect('ref never focused', GOOD.replace('if (playing) frameRef.current?.focus();', 'if (playing) void 0;'), True)
    expect('lazy iframe', GOOD.replace('          title={title}\n', '          title={title}\n          loading="lazy"\n'), True)
    expect('no playsinline', GOOD.replace('&playsinline=1', ''), True)
    expect('no iframe', GOOD.replace('<iframe', '<frame'), True)

    if fails:
        print('selftest FAILED: ' + ', '.join(fails))
        return 1
    print('selftest ok')
    return 0


if __name__ == '__main__':
    if sys.argv[1:] == ['--selftest']:
        sys.exit(selftest())
    if sys.argv[1:]:
        print(__doc__)
        sys.exit(2)
    sys.exit(main())
