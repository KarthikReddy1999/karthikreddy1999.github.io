#!/usr/bin/env python3
"""Fail if any local reference in the static site points at a missing file.

Every local URL must be root-absolute (/assets/..., /projects/x); a page URL
resolves to <dir>/index.html. Runs in CI before deploy and after each build:

    python3 tools/check_site.py site
"""
import json, re, sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

SITE_URL = 'https://karthikreddy1999.github.io'
SKIP = ('http://', 'https://', 'mailto:', 'tel:', 'data:', 'javascript:', '#', 'blob:')


def html_refs(s):
    yield from re.findall(r'\s(?:href|src)="([^"]*)"', s)
    for v in re.findall(r'\s(?:srcset|imagesrcset)="([^"]*)"', s):
        yield from (part.strip().split(' ')[0] for part in v.split(',') if part.strip())
    yield from re.findall(r'url\(["\']?([^)"\']+)', s)
    yield from re.findall(r'<meta (?:property|name)="(?:og:image|twitter:image)" content="([^"]*)"', s)
    for m in re.findall(r'<script type="importmap"[^>]*>(.*?)</script>', s, re.S):
        yield from json.loads(m)['imports'].values()


def check(root):
    root = Path(root).resolve()
    errors = []

    def resolve(ref, where, base=None):
        if ref.startswith(SITE_URL):
            ref = ref[len(SITE_URL):] or '/'
        elif ref.startswith(SKIP) or not ref:
            return
        path = unquote(urlsplit(ref).path)
        if base is None and not path.startswith('/'):
            errors.append(f'{where}: not root-absolute: {ref}')
            return
        target = (root / path.lstrip('/')) if path.startswith('/') else (base / path)
        target = target.resolve()
        if root not in target.parents and target != root:
            errors.append(f'{where}: outside the site: {ref}')
        elif not (target.is_file() or (target / 'index.html').is_file()):
            errors.append(f'{where}: missing {ref}')

    pages = sorted(root.rglob('*.html'))
    for page in pages:
        for ref in html_refs(page.read_text()):
            resolve(ref, page.relative_to(root))
    for mod in sorted(root.rglob('*.mjs')):
        for ref in re.findall(r'[`"\']((?:\.\./)+assets/[^`"\'\s]+|/assets/[^`"\'\s]+)[`"\']', mod.read_text()):
            resolve(ref, mod.relative_to(root), base=mod.parent)
    for blob in sorted(root.glob('data/*')):
        for ref in re.findall(rb'/assets/[\w./-]+', blob.read_bytes()):
            resolve(ref.decode(), blob.relative_to(root))

    if not (root / 'index.html').is_file():
        errors.append('index.html missing')

    # SEO / AI discovery files: they exist and every local URL in them resolves.
    for name in ('robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt'):
        f = root / name
        if not f.is_file():
            errors.append(f'{name} missing')
            continue
        text = f.read_text()
        if name == 'sitemap.xml':
            locs = re.findall(r'<loc>([^<]+)</loc>', text)
            if len(locs) != 9:
                errors.append(f'sitemap.xml: expected 9 urls, found {len(locs)}')
            for loc in locs:
                resolve(loc, name)
        elif name == 'robots.txt':
            for loc in re.findall(r'^Sitemap:\s*(\S+)', text, re.M):
                resolve(loc, name)
        else:
            for ref in re.findall(r'\]\(([^)\s]+)\)', text):
                resolve(ref, name)

    for e in errors:
        print('ERROR', e)
    print(f'checked {len(pages)} pages: {"FAILED" if errors else "ok"}')
    return not errors


if __name__ == '__main__':
    sys.exit(0 if check(sys.argv[1] if len(sys.argv) > 1 else 'site') else 1)
