#!/usr/bin/env python3
"""privacy-embeds.py: every third-party player the site's code can mount is named in every locale of its privacy
policy.

Added 2026-12-10 (social-media-content G8 review, references/weekly-article.md WA6). The weekly article's video
block mounts a youtube-nocookie.com player after the reader's click, and that click sends the reader's IP address to
Google. The branch that added the block changed no privacy page, so the first live article would have shipped a
data flow neither policy named. This check ties the two together: if an embed host below appears in the code under
src/ (outside the privacy pages), each privacy text must name both the provider and the host.

The file is byte-identical in the Peak Code and the Fiji Solutions website. It finds its privacy texts by layout:

  Peak Code   src/app/(de)/datenschutz/page.tsx and src/app/(en)/en/privacy/page.tsx, one file per locale
  Fiji        src/components/PrivacyPolicyContent.tsx, one file holding `en: {` and `el: {`, checked per locale

    python3 scripts/privacy-embeds.py              check the working tree
    python3 scripts/privacy-embeds.py --selftest   prove the rule goes red
"""
import os
import re
import sys

# host the code mounts -> the words a privacy text must contain for it
EMBEDS = {
    'youtube-nocookie.com': ('YouTube', 'youtube-nocookie.com'),
}

PEAK_PAGES = ['src/app/(de)/datenschutz/page.tsx', 'src/app/(en)/en/privacy/page.tsx']
FIJI_PAGE = 'src/components/PrivacyPolicyContent.tsx'


class Bad(Exception):
    pass


def privacy_texts(read, exists):
    """{label: text} for each locale's privacy text."""
    if exists(FIJI_PAGE):
        src = read(FIJI_PAGE)
        en, el = src.find('\n  en: {'), src.find('\n  el: {')
        if en < 0 or el < 0:
            raise Bad(f'{FIJI_PAGE}: no `en: {{` and `el: {{` locale blocks found')
        parts = sorted([(en, 'en'), (el, 'el')])
        out = {}
        for n, (start, loc) in enumerate(parts):
            end = parts[n + 1][0] if n + 1 < len(parts) else len(src)
            out[f'{FIJI_PAGE} ({loc})'] = src[start:end]
        return out
    missing = [p for p in PEAK_PAGES if not exists(p)]
    if missing:
        raise Bad(f'no privacy page found: {missing}')
    return {p: read(p) for p in PEAK_PAGES}


def used_embeds(files):
    """The embed hosts that appear in the given {path: text} of code."""
    return sorted({h for h in EMBEDS for t in files.values() if h in t})


def problems(code, texts):
    out = []
    for host in used_embeds(code):
        for label, text in texts.items():
            for word in EMBEDS[host]:
                if word not in text:
                    out.append(f'{label}: the code mounts {host}, and this privacy text does not name {word!r}')
    return out


def walk_code(root='src', skip=()):
    files = {}
    for d, _, names in os.walk(root):
        for n in names:
            p = os.path.join(d, n)
            if n.endswith(('.ts', '.tsx')) and p not in skip:
                with open(p, encoding='utf-8') as f:
                    files[p] = f.read()
    return files


def main():
    def read(p):
        with open(p, encoding='utf-8') as f:
            return f.read()
    try:
        texts = privacy_texts(read, os.path.exists)
    except Bad as e:
        print(f'::error::{e}')
        return 1
    code = walk_code('src', set(PEAK_PAGES) | {FIJI_PAGE})
    probs = problems(code, texts)
    for p in probs:
        print(f'::error::{p}')
    print(f'privacy-embeds: {len(used_embeds(code))} embed host(s) in the code, {len(texts)} privacy text(s), '
          f'{len(probs)} problem(s)')
    return 1 if probs else 0


def selftest():
    fails = []

    def expect(name, got, want_red):
        if bool(got) != want_red:
            fails.append(name)

    player = {'src/components/BlogVideo.tsx': "src={`https://www.youtube-nocookie.com/embed/${id}`}"}
    named = 'YouTube loads from youtube-nocookie.com only after you click play.'
    expect('no embed, no rule', problems({'src/a.tsx': 'x'}, {'de': 'nothing'}), False)
    expect('embed named', problems(player, {'de': named, 'en': named}), False)
    expect('embed not named', problems(player, {'de': named, 'en': 'Google Analytics only.'}), True)
    expect('host but no provider', problems(player, {'de': 'youtube-nocookie.com'}), True)
    expect('provider but no host', problems(player, {'de': 'YouTube'}), True)

    fiji = "const CONTENT = {\n  en: {\n    a: '" + named + "',\n  },\n  el: {\n    a: 'Vapi',\n  },\n};\n"
    files = {FIJI_PAGE: fiji}
    texts = privacy_texts(files.__getitem__, files.__contains__)
    expect('fiji splits locales', sorted(texts) != [f'{FIJI_PAGE} (el)', f'{FIJI_PAGE} (en)'], False)
    expect('fiji one locale missing', problems(player, texts), True)
    both = fiji.replace("'Vapi'", "'" + named + "'")
    files = {FIJI_PAGE: both}
    expect('fiji both locales', problems(player, privacy_texts(files.__getitem__, files.__contains__)), False)
    peak = {PEAK_PAGES[0]: named, PEAK_PAGES[1]: 'Vercel'}
    expect('peak en page missing it', problems(player, privacy_texts(peak.__getitem__, peak.__contains__)), True)
    try:
        privacy_texts({}.__getitem__, {}.__contains__)
        fails.append('no privacy page')
    except Bad:
        pass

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
