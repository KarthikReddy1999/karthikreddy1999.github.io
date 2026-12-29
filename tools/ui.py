"""The site's own UI on top of the Framer pages: right-side dock,
toolbox, footer, command palette, favicon, JSON-LD.

Everything is server-rendered from content.py's data (crawlers and recruiters
without JS see it too); src/ui/kr.js only adds behaviour and kr.css the looks.
It sits after #main, outside the Framer React root, so hydration never touches it.
"""
import html, shutil
from datetime import date

import content as C
import fetch_contributions as FC
import seo

UI = C.REPO / 'src' / 'ui'
OUT_DIR = 'assets/kr/'  # where kr.css, kr.js, matter.min.js and contributions.min.js are published
VENDOR = ['vendor/matter.min.js', 'vendor/contributions.min.js']
FAVICON = C.IMG + 'kr/favicon'

NAME, SHORT, ROLE = C.NAME, C.SHORT, C.ROLE
SKILLS, SCHOOLS, CERTS, SOCIAL = C.SKILLS, C.SCHOOLS, C.CERTS, C.SOCIAL
NAV = [('Home', '/', 'home'), ('About', '/about-me', 'about'), ('Projects', '/projects', 'projects')]

e = lambda t: html.escape(str(t))

# 24px line icons (stroke = currentColor), one per dock/palette entry
ICONS = {
    'home': '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    'about': '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    'projects': '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 22h8M12 18v4"/>',
    'search': '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.5-4.5"/>',
    'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    'github': '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.2-.4 6.5-1.6 6.5-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 9 18.1V22"/>',
    'linkedin': '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    # Official X logo (simple-icons), filled rather than stroked
    'x': ('<path fill="currentColor" stroke="none" d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33'
          'l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/>'),
    'copy': '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
}


def icon(name):
    return (f'<svg class="kr-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" '
            f'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{ICONS[name]}</svg>')


# Hand-drawn style doodles used by the footer and About page margins
DOODLES = {
    'star': '<path d="M12 2c.6 4.6 2.4 7 8 8-5.6 1-7.4 3.4-8 10-.6-6.6-2.4-9-8-10 5.6-1 7.4-3.4 8-8z"/>',
    'squiggle': '<path d="M2 14c3-6 5 6 8 0s5 6 8 0 4 2 4 2"/>',
    'arrow': '<path d="M4 18C8 8 14 5 20 6"/><path d="m15 3 5 3-3 5"/>',
    'spark': '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    'code': '<path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/><path d="m14 4-4 16"/>',
    'coffee': '<path d="M4 9h12v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9z"/><path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M7 5c0-1.5 1-1.5 1-3M11 5c0-1.5 1-1.5 1-3"/>',
    'laptop': '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/><path d="M8 9h4M8 12h7"/>',
    'plane': '<path d="M21 3 10 14"/><path d="M21 3 14.5 21 10 14 3 9.5 21 3z"/>',
    'nodes': '<circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M8 11l8-4M8 13l8 4"/>',
    'term': '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3.5 3L7 15"/><path d="M12.5 15h4.5"/>',
    'bulb': '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.7 1.3 1.7 1.5 2.5h5c.2-.8.7-1.8 1.5-2.5A6 6 0 0 0 12 3z"/>',
}


def doodle(name, cls):
    return (f'<svg class="kr-doodle {cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" '
            f'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{DOODLES[name]}</svg>')


def about_doodles():
    """Hand-drawn coding/working doodles aligned over the About Me experience timeline (outside #main)."""
    items = [
        ('code', 'kr-ad kr-ad-code'),
        ('star', 'kr-ad kr-ad-star1'),
        ('coffee', 'kr-ad kr-ad-coffee'),
        ('squiggle', 'kr-ad kr-ad-squiggle'),
        ('laptop', 'kr-ad kr-ad-laptop'),
        ('spark', 'kr-ad kr-ad-spark'),
        ('nodes', 'kr-ad kr-ad-nodes'),
        ('plane', 'kr-ad kr-ad-plane'),
        ('term', 'kr-ad kr-ad-term'),
        ('bulb', 'kr-ad kr-ad-bulb'),
    ]
    return '<div class="kr-about-doodles" aria-hidden="true">' + ''.join(doodle(n, c) for n, c in items) + '</div>'


# ------------------------------------------------------------------ favicon
def favicon_svg():
    """A doodled 'K' with a little star, in the site's navy, on cream."""
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
            '<rect x="3" y="3" width="58" height="58" rx="18" fill="#fff9f2" stroke="#1e3a8a" stroke-width="4"/>'
            '<path d="M22 15c.6 11 .2 23-.6 34M44 16c-7 7-13 12-21 17 8 3 15 9 21 16" fill="none" stroke="#1e3a8a" '
            'stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
            '<path d="M50 6c.5 3.5 1.8 5 6 6-4.2 1-5.5 2.5-6 6-.5-3.5-1.8-5-6-6 4.2-1 5.5-2.5 6-6z" fill="#f4ac28"/></svg>')


def favicon_png(path, size=180):
    """Apple touch icon: same drawing as favicon_svg, rasterised with Pillow."""
    from PIL import Image, ImageDraw
    k = size / 64
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    navy = (30, 58, 138, 255)
    d.rounded_rectangle([3 * k, 3 * k, 61 * k, 61 * k], radius=18 * k, fill=(255, 249, 242, 255), outline=navy, width=round(4 * k))
    w = round(6 * k)
    for line in ([(22, 15), (22.4, 32), (21.4, 49)], [(44, 16), (34, 25), (23, 33)], [(23, 33), (34, 39), (44, 49)]):
        pts = [(x * k, y * k) for x, y in line]
        d.line(pts, fill=navy, width=w, joint='curve')
        for x, y in (pts[0], pts[-1]):
            d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=navy)
    d.polygon([(p[0] * k, p[1] * k) for p in [(50, 6), (51.6, 10.4), (56, 12), (51.6, 13.6), (50, 18), (48.4, 13.6), (44, 12), (48.4, 10.4)]],
              fill=(244, 172, 40, 255))
    im.save(path)


def write_assets(out):
    (out / OUT_DIR).mkdir(parents=True, exist_ok=True)
    for f in ['kr.css', 'kr.js', *VENDOR]:
        shutil.copyfile(UI / f, out / OUT_DIR / f.split('/')[-1])
    (out / (FAVICON + '.svg')).write_text(favicon_svg())
    favicon_png(out / (FAVICON + '.png'))


# ------------------------------------------------------------------ markup
def nav_link(page):
    return ''.join(
        f'<a class="kr-dock-link" href="{href}" data-key="{key}"{" aria-current=\"page\"" if key == page else ""}'
        f'>{icon(key)}<span class="kr-tip">{label}</span></a>'
        for label, href, key in NAV)


def social_items(cls):
    """GitHub, LinkedIn, X and a copy-email button as icon links (tooltip + aria-label)."""
    out = [f'<a class="{cls}" href="{href}" target="_blank" rel="noopener me" aria-label="{label}">'
           f'{icon(label.lower())}<span class="kr-tip">{label}</span></a>' for label, href in SOCIAL]
    out.append(f'<button class="{cls}" type="button" data-kr-copy="{e(C.EMAIL)}" aria-label="Copy email">'
               f'{icon("mail")}<span class="kr-tip">Copy email</span></button>')
    return ''.join(out)


def dock(page):
    return (f'<nav class="kr-dock" aria-label="Main">{nav_link(page)}<span class="kr-dock-sep"></span>'
            f'<button class="kr-dock-link" type="button" data-kr-palette>{icon("search")}<span class="kr-tip">Search <kbd>⌘K</kbd></span></button>'
            f'</nav>')


def corner():
    """Fixed top-right social pill on every page (GitHub, LinkedIn, X, copy email)."""
    return f'<nav class="kr-corner" aria-label="Social links">{social_items("kr-corner-link")}</nav>'


TOOLBOX_LEDE = (
    'From pixel to pipeline — I wire up full-stack apps and microservices with Python, TypeScript, React, Next.js, '
    'Node.js, Java, Spring Boot, FastAPI and REST APIs, then give them a brain using generative AI agents, LangChain, '
    'RAG, embeddings, semantic search, Azure OpenAI, Gemini and Claude. Data flows through PostgreSQL, MongoDB, Redis, '
    'Kafka and DynamoDB, and ships cleanly on AWS and Azure with Docker, Kubernetes and CI/CD.')


def toolbox():
    tags = ''.join(f'<span class="kr-tag" data-group="{e(g)}">{e(s)}</span>' for g, items in SKILLS.items() for s in items)
    legend = ''.join(f'<li data-group="{e(g)}">{e(g)}</li>' for g in SKILLS)
    return (f'<section class="kr-wrap kr-toolbox" id="stack">'
            f'<div class="kr-head"><p class="kr-eyebrow">Toolbox</p><h2>Things I build with. Go on, throw them around.</h2>'
            f'<p class="kr-lede">{e(TOOLBOX_LEDE)}</p>'
            f'<ul class="kr-legend">{legend}</ul></div>'
            f'<div class="kr-pit" data-kr-physics>{tags}</div></section>')


# Porcelain theme colours for the server-rendered flat map (must match THEME in ContributionWorlds.tsx)
PORCELAIN = {'text': '#1c2b45', 'legend': 'Taller, deeper blue means busier',
             'tray': '#2b303d', 'pieces': ['#bcb8ab', '#9ec2ed', '#6194e6', '#366bd6', '#1c42b3']}


def short_date(iso):
    d = date.fromisoformat(iso)
    return f'{d.day} {d.strftime("%b")}'


def activity():
    """Home page only: a year of real GitHub contributions as a 3D board.

    Server-rendered as a flat porcelain heatmap with the real numbers, so recruiters
    and crawlers without JS still get it; src/ui/vendor/contributions.min.js
    (built from tools/contrib) mounts the interactive 3D version over [data-kr-cw].
    The snapshot comes from tools/fetch_contributions.py.
    """
    snap = FC.load()
    days = snap['days']
    s = FC.summarise(days)
    n = len(days)
    active = sum(1 for d in days if d['count'])
    updated_at = date.fromisoformat(snap['updated'][:10])
    heading = f'{s["total"]} contributions in {"the last year" if n >= 365 else f"{n} days"}'
    best = s['best']
    stats = [
        ('Current streak', f'{s["current"]} day' + ('' if s['current'] == 1 else 's')),
        ('Longest streak', f'{s["longest"]} day' + ('' if s['longest'] == 1 else 's')),
        ('Busiest day', f'{best["count"]} on {short_date(best["date"])}' if best else 'None yet'),
        ('Active days', f'{active} of {n}'),
    ]
    stat_html = ''.join(f'<div class="cw-stat"><dt>{e(t)}</dt><dd>{e(v)}</dd></div>' for t, v in stats)
    # Flat map: week columns of seven days, Sunday at the top like GitHub's graph.
    offset = (date.fromisoformat(days[0]['date']).weekday() + 1) % 7  # Python Monday=0 -> JS getUTCDay() Sunday=0
    weeks = (n + offset + 6) // 7
    cells = []
    for week in range(weeks):
        for wd in range(7):
            i = week * 7 + wd - offset
            cells.append(f'<i class="cw-cell cw-l{days[i]["level"]}"></i>' if 0 <= i < n else '<i class="cw-cell cw-e"></i>')
    swatches = ''.join(f'<i class="cw-swatch" style="background-color:{c}"></i>' for c in PORCELAIN['pieces'])
    label = (f'Contribution heatmap of the last year: {s["total"]} contributions across {active} active days'
             + (f', busiest {best["count"]} on {short_date(best["date"])}' if best else '') + '.')
    card_style = f'color:{PORCELAIN["text"]}'
    flat_style = f'--cw-tray:{PORCELAIN["tray"]}'
    data = {'login': snap['login'], 'updated': snap['updated'], 'total': s['total'], 'days': days}

    fallback = (
        '<div class="cw-app cw-app-static">'
        f'<div class="cw-card" data-world="porcelain" style="{card_style}">'
        f'<div class="cw-head"><p class="cw-title">{e(heading)}</p><div class="cw-tools">'
        f'<p class="cw-readout">GitHub contributions, updated {updated_at.day} {updated_at.strftime("%b %Y")}</p></div></div>'
        f'<dl class="cw-stats">{stat_html}</dl>'
        f'<div class="cw-flat-stage"><div class="cw-flat-scroll"><div class="cw-flat" role="img" aria-label="{e(label)}" style="{flat_style}">{"".join(cells)}</div></div>'
        '<p class="cw-flat-note">The flat map of the year. Turn on JavaScript for the 3D board.</p></div>'
        f'<div class="cw-foot"><p class="cw-legend-text">{PORCELAIN["legend"]}</p>'
        f'<p class="cw-legend"><span>Less</span>{swatches}<span>More</span></p></div>'
        '</div></div>'
    )
    return (
        '<section class="kr-wrap kr-activity" id="activity" aria-labelledby="kr-activity-title">'
        '<div class="kr-head kr-activity-head">'
        '<div><p class="kr-eyebrow">GitHub activity</p><h2 id="kr-activity-title">A year of contributions, in a world you can spin.</h2></div>'
        '<div class="kr-activity-aside"><p>Every contribution from the last year, built into a porcelain board. '
        'Drag to look around, scroll to zoom, and hover a tile to read its day.</p>'
        f'<p class="kr-activity-meta"><a href="{C.GITHUB}" target="_blank" rel="noopener">{icon("github")}@{e(snap["login"])}</a>'
        f'<span>Updated {updated_at.day} {updated_at.strftime("%b %Y")}</span></p></div>'
        '</div>'
        f'<div class="kr-cw" data-kr-cw>{fallback}</div>'
        f'<script type="application/json" id="kr-cw-data">{seo.script_json(data)}</script>'
        '</section>'
    )


def footer():
    social = ''.join(f'<a href="{href}" target="_blank" rel="noopener me">{icon(label.lower())}{label}</a>' for label, href in SOCIAL)
    # Same <a> pill as the others; kr.js turns the click into "copy" (mailto is the no-JS fallback)
    social += (f'<a href="mailto:{e(C.EMAIL)}" data-kr-copy="{e(C.EMAIL)}" title="Click to copy">'
               f'{icon("mail")}{e(C.EMAIL)}{icon("copy")}</a>')
    letters = ''.join(f'<span style="--i:{i}" aria-hidden="true">{ch}</span>' for i, ch in enumerate('LET’S\u00a0TALK'))
    return (f'<footer class="kr-footer">'
            f'<nav class="kr-wrap kr-social" aria-label="Connect">{social}</nav>'
            f'<a class="kr-giant" href="mailto:{C.EMAIL}" aria-label="Let’s talk, email {C.EMAIL}">{letters}'
            f'{doodle("star", "kr-d1")}{doodle("squiggle", "kr-d2")}{doodle("arrow", "kr-d3")}{doodle("spark", "kr-d4")}{doodle("star", "kr-d5")}</a>'
            f'<div class="kr-wrap kr-bottom"><p>© {date.today().year} {e(NAME)} · {e(ROLE)}, Hyderabad, India</p>'
            f'<a href="#" data-kr-top>Back to top ↑</a></div></footer>')


def palette_data():
    items = [dict(label=label, href=href, icon=key, group='Pages') for label, href, key in NAV]
    items += [dict(label=p['title'], hint=p['kind'], href=f'/projects/{p["slug"]}', icon='projects', group='Projects')
              for p in C.PROJECTS_DATA]
    items += [dict(label='Copy email', hint=C.EMAIL, copy=C.EMAIL, icon='mail', group='Contact')]
    items += [dict(label=label, href=href, icon=label.lower(), group='Contact') for label, href in SOCIAL]
    return dict(items=items, icons={k: icon(k) for k in ICONS})


def version(name):
    """Content hash for cache-busting, so a deploy is visible without a hard refresh."""
    import hashlib
    return hashlib.sha1((UI / name).read_bytes()).hexdigest()[:8]


def inject(s, page, slug=None):
    """Add SEO metadata and the site UI to one exported page. page: home | about | projects | project."""
    s = seo.apply_meta(s, page, slug)
    head = (f'<link rel="stylesheet" href="/{OUT_DIR}kr.css?v={version("kr.css")}">{C.STYLE}'
            f'<script type="application/ld+json">{seo.json_ld(page, slug)}</script>')
    home = page == 'home'
    about = page == 'about'
    body = ('<div class="kr-progress" aria-hidden="true"></div>' + corner() + dock(page)
            + (about_doodles() if about else '')
            + (activity() if home else '') + (toolbox() if home else '') + footer()
            + f'<script type="application/json" id="kr-data">{seo.script_json(palette_data())}</script>'
            + f'<script src="/{OUT_DIR}matter.min.js" defer></script>'
            + (f'<script src="/{OUT_DIR}contributions.min.js?v={version("vendor/contributions.min.js")}" defer></script>' if home else '')
            + f'<script src="/{OUT_DIR}kr.js?v={version("kr.js")}" defer></script>')
    s = C.replace_all(s, [('</head>', head + '</head>')], page)
    if home:
        # .kr-home lets kr.css reorder the Framer sections so #activity sits between the hero and Projects
        assert s.count('<body>') == 1, page
        s = s.replace('<body>', '<body class="kr-home">')
    elif about:
        assert s.count('<body>') == 1, page
        s = s.replace('<body>', '<body class="kr-about">')
    marker = '<!-- Start of bodyEnd -->'
    assert s.count(marker) == 1, page
    return s.replace(marker, body + marker)
