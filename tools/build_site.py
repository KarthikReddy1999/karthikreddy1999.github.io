#!/usr/bin/env python3
"""Build site/ (what GitHub Pages serves). Self-contained: everything comes from src/.

  src/framer   original Framer export, never edited
  src/kr       photos and screenshots
  src/ui       kr.css, kr.js (dock, skill rail, footer, palette) + vendored matter.js

Content lives in one place, tools/content.py (PROJECTS_DATA, TITLE, richtext...),
and the site's own UI markup in tools/ui.py. This script reshapes the result for
GitHub Pages:

  * clean URLs as folders: /about-me/, /projects/, /projects/<slug>/
  * every local URL root-absolute, and the Framer router told to build
    absolute links, so /about-me and /about-me/ behave the same
  * server-rendered HTML filled with the real projects (it is what crawlers and
    no-JS visitors see before hydration)

    python3 tools/build_site.py && python3 tools/check_site.py site
"""
import html, json, re, shutil, tempfile
from pathlib import Path

import content as C
import seo

REPO = C.REPO
OUT = REPO / 'site'

SITE_URL = 'https://karthikreddy1999.github.io'
PAGES = {'index.html': '', 'subpages/about-me.html': 'about-me', 'subpages/projects.html': 'projects'}
PAGES.update({f'subpages/projects_{p["slug"]}.html': f'projects/{p["slug"]}' for p in C.PROJECTS_DATA})
TEMPLATE_SLUGS = ['signalflow-ai-workspace', 'wayfinder-logistics-command', 'pulse-clinical-intelligence',
                  'morrow-mobile-finance']
FRAMER = 'scripts/vendor/framer.9TKoOL6R.mjs'


def sub1(pattern, repl, s, where):
    """re.subn that must hit exactly once."""
    s, n = re.subn(pattern, repl, s, count=1, flags=re.S)
    if n != 1:
        raise SystemExit(f'{where}: pattern not found: {pattern[:60]!r}')
    return s


def esc(t):
    return html.escape(t, quote=False)


# ------------------------------------------------------------ shared pieces
def set_img(tag, p):
    tag = re.sub(r'\s(?:srcset|sizes)="[^"]*"', '', tag)
    for attr, val in [('src', '/' + C.IMG + p['image']), ('alt', p['alt']), ('width', p['w']), ('height', p['h'])]:
        tag = sub1(rf'\s{attr}="[^"]*"', f' {attr}="{html.escape(str(val))}"', tag, 'img')
    return tag


def replace_first_img(s, p, where):
    return sub1(r'<img [^>]*>', lambda m: set_img(m.group(0), p), s, where)


def doc_html(node):
    """Render customize.richtext()'s Framer rich-text JSON as the SSR markup."""
    if node[0] == 5:
        return esc(node[1])
    if node[0] == 1:
        return ''.join(doc_html(n) for n in node[1:])
    _, tag, attrs, *kids = node
    cls = {'h3': 'framer-text framer-styles-preset-oijlk2', 'p': 'framer-text framer-styles-preset-1hmofw0',
           'a': 'framer-text'}[tag]
    a = ''.join(f' {k}="{html.escape(v)}"' for k, v in attrs.items())
    return f'<{tag}{a} class="{cls}">{"".join(doc_html(k) for k in kids)}</{tag}>'


# ------------------------------------------------------------- project cards
def animated_words(inner, text, nested):
    """Rebuild the per-word (h3) or per-letter (description) animated spans."""
    style = re.search(r'<span style="(display:inline-block[^"]*)"', inner).group(1)
    span = lambda t: f'<span style="{style}">{esc(t)}</span>'
    if nested:
        return ' '.join('<span style="white-space:nowrap">' + ''.join(map(span, w)) + '</span>' for w in text.split())
    return ' '.join(map(span, text.split()))


def fill_card(seg, p, n):
    w = f'card {p["slug"]}'
    seg = sub1(r'(data-framer-name="Meta data"><div [^>]*><p [^>]*>)[^<]*', rf'\g<1>{esc(p["kind"])}', seg, w)
    seg = sub1(r'(data-framer-name="Release date"[^>]*><p [^>]*>)[^<]*', rf'\g<1>{p["year"]}', seg, w)
    seg = sub1(r'(<h3 [^>]*>)(.*?)(</h3>)', lambda m: m.group(1) + animated_words(m.group(2), p['title'], False) + m.group(3), seg, w)
    seg = sub1(r'(<p class="framer-text framer-styles-preset-39n0yg"[^>]*>)(.*?)(</p>)',
               lambda m: m.group(1) + animated_words(m.group(2), p['tagline'], True) + m.group(3), seg, w)
    seg = sub1(r'href="(?:subpages/)?projects_[\w-]+\.html"', f'href="/projects/{p["slug"]}"', seg, w)
    seg = replace_first_img(seg, p, w)
    return sub1(r'>Project \d+</p>', f'>Project {n}</p>', seg, w)


def fill_cards(s, where):
    """Each template card is server-rendered once per breakpoint; fill every copy."""
    hrefs = list(re.finditer(r'href="(?:subpages/)?projects_([\w-]+)\.html"', s))
    for m in reversed(hrefs):
        i = TEMPLATE_SLUGS.index(m.group(1))
        start = s.rfind('<div class="ssr-variant', 0, m.start())
        end = s.index('</p>', s.index('>Project ', m.start())) + 4
        s = s[:start] + fill_card(s[start:end], C.PROJECTS_DATA[i], i + 1) + s[end:]
    return s, len(hrefs)


def add_extra_cards(s):
    """The projects page lists 4 template cards; clone the last wrapper for the rest."""
    first = s.index('<div class="framer-10l40tc">')
    last = s.rindex('<div class="framer-10l40tc">')
    end = s.index('<!--/$--></div>', s.rindex('>Project ', last)) + len('<!--/$--></div>')
    block = s[last:end]
    extra = ''
    for i in range(len(TEMPLATE_SLUGS), len(C.PROJECTS_DATA)):
        clone, n = re.subn(r'(<div class="ssr-variant.*?)(?=<div class="ssr-variant|$)',
                           lambda m: fill_card(m.group(1), C.PROJECTS_DATA[i], i + 1), block, flags=re.S)
        assert n == 3, n
        extra += clone
    assert first < last
    return s[:end] + extra + s[end:]


# -------------------------------------------------------------- detail pages
def fill_detail(s, p, item_id):
    w = f'detail {p["slug"]}'
    s = sub1(r'&quot;collectionItemId&quot;:&quot;\w+&quot;', f'&quot;collectionItemId&quot;:&quot;{item_id}&quot;', s, w)
    s = sub1(r'>SignalFlow AI Workspace</h1>', f'>{esc(p["title"])}</h1>', s, w)
    s = sub1(r'(<div class="framer-q5v0p3"[^>]*><p [^>]*>)[^<]*', rf'\g<1>{esc(p["tagline"])}', s, w)
    hero = s.index('</h1>')
    s = s[:hero] + replace_first_img(s[hero:], p, w)
    for label, value, old_label in [('Role', p['role'], None), ('Year', str(p['year']), 'Timeline'),
                                    ('Stack', ', '.join(p['stack']), 'Team'), ('Platform', p['platform'], None)]:
        s = sub1(rf'(>){old_label or label}(</p></div><div [^>]*><p [^>]*>)[^<]*',
                 rf'\g<1>{label}\g<2>{esc(value)}', s, w)
    doc = json.loads(C.richtext(p))
    return sub1(r'(data-framer-name="Content container"><div [^>]*>).*?(</div>)',
                lambda m: m.group(1) + doc_html(doc) + m.group(2), s, w)


# ------------------------------------------------------------- every page
LINKS = [(r'(?:\.\./)?index\.html|\./', '/'), (r'(?:subpages/)?about-me\.html', '/about-me'),
         (r'(?:subpages/)?projects\.html', '/projects'), (r'(?:subpages/)?projects_([\w-]+)\.html', r'/projects/\1')]


def finish_page(s, url_path):
    s = re.sub(r'(?<=["\'(,\s])(?:\.\.?/)*(assets|scripts|data)/', r'/\1/', s)
    for pat, repl in LINKS:
        s = re.sub(rf'href="(?:{pat})"', f'href="{repl}"', s)
    s = re.sub(r'<meta name="framer-search-index(?:-fallback)?" content="[^"]*">', '', s)
    s = re.sub(r'(<meta (?:property|name)="(?:og:image|twitter:image)" content=")/', rf'\1{SITE_URL}/', s)
    url = f'{SITE_URL}/{url_path}/' if url_path else f'{SITE_URL}/'
    s = re.sub(r'(<link rel="canonical" href=")[^"]*', rf'\g<1>{url}', s)
    return re.sub(r'(<meta property="og:url" content=")[^"]*', rf'\g<1>{url}', s)


def build_runtime(export):
    shutil.copytree(export / 'scripts', OUT / 'scripts')
    for rel, old, new in [
        (FRAMER, 'relative: s = !0,', 'relative: s = !1,'),  # router builds /about-me, never ../about-me
        (C.MAIN, 'https://affinitty.framer.website', SITE_URL),
    ]:
        f = OUT / rel
        text = f.read_text()
        assert text.count(old) == 1, (rel, old)
        f.write_text(text.replace(old, new))


def main():
    with tempfile.TemporaryDirectory() as tmp:
        export = Path(tmp)
        assert sorted(C.customize(export)) == sorted(PAGES), 'page list out of sync'
        build(export)


def build(export):
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    for d in ['assets', 'data']:
        shutil.copytree(export / d, OUT / d)
    build_runtime(export)
    (OUT / '.nojekyll').write_text('')

    ids = C.item_ids()  # same ids build_cms() wrote
    for rel, url_path in PAGES.items():
        s = (export / rel).read_text()
        if rel in ('index.html', 'subpages/projects.html'):
            if rel != 'index.html':
                s = add_extra_cards(s)
            s, n = fill_cards(s, rel)
            assert n == (9 if rel == 'index.html' else 3 * len(TEMPLATE_SLUGS)), (rel, n)
        elif url_path.startswith('projects/'):
            i = next(k for k, p in enumerate(C.PROJECTS_DATA) if url_path == f'projects/{p["slug"]}')
            s = fill_detail(s, C.PROJECTS_DATA[i], ids[i])
        s = finish_page(s, url_path)
        for word in ['SignalFlow', 'Wayfinder', 'Pulse Clinical', 'Morrow', '.html"', 'affinitty']:
            assert word not in s, (rel, word)
        dest = OUT / url_path / 'index.html'
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(s)
    seo.write_static(OUT)
    print(f'built {len(PAGES)} pages + robots.txt, sitemap.xml, llms.txt, llms-full.txt into {OUT.relative_to(REPO)}/')


if __name__ == '__main__':
    main()
