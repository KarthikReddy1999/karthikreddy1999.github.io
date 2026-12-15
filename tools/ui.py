"""The site's own UI on top of the Framer pages: right-side dock,
impact, toolbox, footer, command palette, favicon, JSON-LD.

Everything is server-rendered from content.py's data (crawlers and recruiters
without JS see it too); src/ui/kr.js only adds behaviour and kr.css the looks.
It sits after #main, outside the Framer React root, so hydration never touches it.
"""
import html, json, shutil
from datetime import date

import content as C

UI = C.REPO / 'src' / 'ui'
OUT_DIR = 'assets/kr/'  # where kr.css, kr.js and matter.min.js are published
FAVICON = C.IMG + 'kr/favicon'

NAME, SHORT = 'Karthik Reddy Ereddy', 'Karthik Reddy'
ROLE, CITY, TZ = 'Full-Stack & AI Engineer', 'Hyderabad, India', 'Asia/Kolkata'
STATUS = 'Available immediately'

# From the résumé (src/resume.pdf)
SKILLS = {
    'Languages': ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
    'Backend': ['Node.js', 'Express', 'Spring Boot', 'Flask', 'FastAPI', 'REST APIs', 'Microservices'],
    'AI': ['LangChain', 'Gemini', 'Claude', 'GPT', 'Azure OpenAI', 'Embeddings', 'AI agents'],
    'Data': ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL Server', 'Oracle', 'DynamoDB', 'Supabase', 'Redis'],
    'Cloud': ['AWS', 'Azure', 'Docker', 'Kubernetes', 'OpenShift', 'Jenkins', 'GitLab CI/CD'],
    'Tools': ['Kafka', 'Kibana', 'Elasticsearch', 'Grafana', 'Splunk', 'Workato', 'Pandas', 'Power BI'],
    'Frontend': ['React', 'Angular', 'Next.js'],
}
IMPACT = [('$2M', 'revenue impact from billing integrations at Hub Group'),
          ('99.9%', 'uptime on the systems I ran in production'),
          ('40,000+', 'organic visitors to Sociax, 2,000+ users'),
          ('2y 9m', 'shipping software for US companies')]
# Only used in the JSON-LD (search engines), not shown on the page
SCHOOLS = ['Illinois Institute of Technology', 'Gitam University']
CERTS = ['AWS Cloud Practitioner', 'AWS Developer Associate', 'Workato Automation Specialist']
NAV = [('Home', '/', 'home'), ('About', '/about-me', 'about'), ('Projects', '/projects', 'projects'),
       ('Résumé', C.RESUME, 'resume')]
SOCIAL = [('GitHub', C.GITHUB), ('LinkedIn', C.LINKEDIN), ('X', C.X)]

e = lambda t: html.escape(str(t))

# 24px line icons (stroke = currentColor), one per dock/palette entry
ICONS = {
    'home': '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    'about': '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    'projects': '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 22h8M12 18v4"/>',
    'resume': '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h7M9 17h7"/>',
    'search': '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.5-4.5"/>',
    'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    'github': '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.2-.4 6.5-1.6 6.5-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 9 18.1V22"/>',
    'linkedin': '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    'x': '<path d="M4 4l16 16M20 4 4 20"/>',
}


def icon(name):
    return (f'<svg class="kr-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" '
            f'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{ICONS[name]}</svg>')


# Hand-drawn style doodles used by the footer
DOODLES = {
    'star': '<path d="M12 2c.6 4.6 2.4 7 8 8-5.6 1-7.4 3.4-8 10-.6-6.6-2.4-9-8-10 5.6-1 7.4-3.4 8-8z"/>',
    'squiggle': '<path d="M2 14c3-6 5 6 8 0s5 6 8 0 4 2 4 2"/>',
    'heart': '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    'arrow': '<path d="M3 17c5-9 11-11 17-9"/><path d="m15 4 5 4-4 5"/>',
    'spark': '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
}


def doodle(name, cls):
    return (f'<svg class="kr-doodle {cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" '
            f'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{DOODLES[name]}</svg>')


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
    for f in ['kr.css', 'kr.js', 'vendor/matter.min.js']:
        shutil.copyfile(UI / f, out / OUT_DIR / f.split('/')[-1])
    (out / (FAVICON + '.svg')).write_text(favicon_svg())
    favicon_png(out / (FAVICON + '.png'))


# ------------------------------------------------------------------ markup
def dock(page):
    links = ''.join(
        f'<a class="kr-dock-link" href="{href}" data-key="{key}"{" aria-current=page" if key == page else ""}'
        f'{" target=_blank rel=noopener" if key == "resume" else ""}>{icon(key)}<span class="kr-tip">{label}</span></a>'
        for label, href, key in NAV)
    return (f'<nav class="kr-dock" aria-label="Main">'
            f'<a class="kr-dock-me" href="/" aria-label="{e(SHORT)}, home"><span>KR</span><i class="kr-live" title="{STATUS}"></i></a>'
            f'<span class="kr-dock-sep"></span>{links}<span class="kr-dock-sep"></span>'
            f'<button class="kr-dock-link" type="button" data-kr-palette>{icon("search")}<span class="kr-tip">Search <kbd>⌘K</kbd></span></button>'
            f'</nav>')


def script_json(data):
    return json.dumps(data, ensure_ascii=False).replace('</', '<\\/')


def impact():
    items = ''.join(f'<li><strong data-kr-count>{e(v)}</strong><span>{e(t)}</span></li>' for v, t in IMPACT)
    return (f'<section class="kr-wrap kr-impact-sec" id="impact">'
            f'<div class="kr-head"><p class="kr-eyebrow">Impact</p><h2>Numbers I can point to.</h2></div>'
            f'<ul class="kr-impact">{items}</ul></section>')


def toolbox():
    tags = ''.join(f'<span class="kr-tag" data-group="{e(g)}">{e(s)}</span>' for g, items in SKILLS.items() for s in items)
    legend = ''.join(f'<li data-group="{e(g)}">{e(g)}</li>' for g in SKILLS)
    return (f'<section class="kr-wrap kr-toolbox" id="stack">'
            f'<div class="kr-head"><p class="kr-eyebrow">Toolbox</p><h2>Things I build with. Go on, throw them around.</h2>'
            f'<ul class="kr-legend">{legend}</ul></div>'
            f'<div class="kr-pit" data-kr-physics>{tags}</div></section>')


def footer():
    col = lambda title, items: f'<div class="kr-col"><p class="kr-col-title">{title}</p><ul>{items}</ul></div>'
    nav = ''.join(f'<li><a href="{href}">{label}</a></li>' for label, href, _ in NAV)
    work = ''.join(f'<li><a href="/projects/{p["slug"]}">{e(p["title"])}</a></li>' for p in C.PROJECTS_DATA)
    social = ''.join(f'<li><a href="{href}" target="_blank" rel="noopener">{label} ↗</a></li>' for label, href in SOCIAL)
    contact = (f'<li><button type="button" class="kr-copy" data-kr-copy="{C.EMAIL}">{C.EMAIL}<span>Copy</span></button></li>'
               f'<li class="kr-muted">{CITY} · <time data-kr-clock="{TZ}">IST</time></li>'
               f'<li><span class="kr-status"><i class="kr-live"></i>{STATUS}</span></li>')
    letters = ''.join(f'<span style="--i:{i}">{ch}</span>' for i, ch in enumerate('KARTHIK'))
    return (f'<footer class="kr-footer">'
            f'<div class="kr-wrap kr-footer-top">'
            f'<div class="kr-cta"><p class="kr-eyebrow">Hiring for a full-stack or AI role?</p>'
            f'<a class="kr-cta-big" href="mailto:{C.EMAIL}">Let’s talk {doodle("arrow", "kr-cta-arrow")}</a></div>'
            f'<div class="kr-cols">{col("Navigation", nav)}{col("Work", work)}{col("Connect", social)}{col("Contact", contact)}</div></div>'
            f'<div class="kr-giant" aria-hidden="true">{letters}'
            f'{doodle("star", "kr-d1")}{doodle("squiggle", "kr-d2")}{doodle("heart", "kr-d3")}{doodle("spark", "kr-d4")}{doodle("star", "kr-d5")}</div>'
            f'<div class="kr-wrap kr-bottom"><p>© {date.today().year} {e(NAME)}</p>'
            f'<p class="kr-muted">Built and hand-tuned by me · Press <kbd>⌘K</kbd> anywhere</p>'
            f'<a href="#" data-kr-top>Back to top ↑</a></div></footer>')


def palette_data():
    items = [dict(label=label, href=href, icon=key, group='Pages') for label, href, key in NAV]
    items += [dict(label=p['title'], hint=p['kind'], href=f'/projects/{p["slug"]}', icon='projects', group='Projects')
              for p in C.PROJECTS_DATA]
    items += [dict(label='Copy email', hint=C.EMAIL, copy=C.EMAIL, icon='mail', group='Contact')]
    items += [dict(label=label, href=href, icon=label.lower(), group='Contact') for label, href in SOCIAL]
    return dict(items=items, icons={k: icon(k) for k in ICONS})


def json_ld():
    person = {'@context': 'https://schema.org', '@type': 'Person', 'name': NAME, 'alternateName': SHORT,
              'jobTitle': ROLE, 'email': f'mailto:{C.EMAIL}', 'url': 'https://karthikreddy1999.github.io/',
              'address': {'@type': 'PostalAddress', 'addressLocality': 'Hyderabad', 'addressCountry': 'IN'},
              'sameAs': [h for _, h in SOCIAL],
              'knowsAbout': [s for items in SKILLS.values() for s in items],
              'alumniOf': [{'@type': 'CollegeOrUniversity', 'name': s} for s in SCHOOLS],
              'hasCredential': [{'@type': 'EducationalOccupationalCredential', 'name': c} for c in CERTS]}
    return script_json(person)


def inject(s, page):
    """Add the UI to one exported page. page: home | about | projects | project."""
    head = (f'<link rel="stylesheet" href="/{OUT_DIR}kr.css">{C.STYLE}'
            f'<script type="application/ld+json">{json_ld()}</script>')
    body = ('<div class="kr-progress" aria-hidden="true"></div>' + dock(page)
            + (impact() if page in ('home', 'about') else '') + (toolbox() if page == 'home' else '') + footer()
            + f'<script type="application/json" id="kr-data">{script_json(palette_data())}</script>'
            + f'<script src="/{OUT_DIR}matter.min.js" defer></script><script src="/{OUT_DIR}kr.js" defer></script>')
    s = C.replace_all(s, [('</head>', head + '</head>')], page)
    marker = '<!-- Start of bodyEnd -->'
    assert s.count(marker) == 1, page
    return s.replace(marker, body + marker)
