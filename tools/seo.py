#!/usr/bin/env python3
"""Search + answer-engine visibility for the portfolio.

One place for every per-page metadata value and structured-data block:

  * page_meta() / apply_meta(): unique <title>, description, Open Graph, Twitter
    and keywords tags for the home page, About, Projects and each case study
    (ui.inject() calls apply_meta() while building the pages)
  * json_ld(): schema.org @graph with Person, WebSite, the page type
    (ProfilePage / AboutPage / CollectionPage / WebPage), project
    SoftwareApplication and BreadcrumbList
  * write_static(): robots.txt (explicitly welcoming AI crawlers),
    sitemap.xml (with lastmod dates), llms.txt and llms-full.txt (plain-text
    briefs for ChatGPT, Claude, Perplexity, Gemini and other answer engines)

All values come from content.py so titles, copy and project facts stay in one place.
"""
import html
import json
import re
import xml.sax.saxutils as saxutils
from pathlib import Path

import content as C
import fetch_contributions as FC

SITE = 'https://karthikreddy1999.github.io'
SITE_NAME = 'Karthik Reddy — Portfolio'
OG_IMAGE = SITE + '/' + C.IMG + 'kr/share-card-v2.jpg'
OG_IMAGE_SIZE = (1200, 630, 'image/jpeg')
OG_IMAGE_ALT = 'Hand-drawn card reading "Karthik Reddy — Full-stack apps & AI development", with a small cartoon avatar and doodles'
X_HANDLE = '@Karthi_926'
THEME_COLOR = '#fff9f2'

# Geographic coordinates for Hyderabad, Telangana, India (city center)
GEO_REGION = 'IN-TG'
GEO_PLACE = 'Hyderabad, Telangana, India'
GEO_POS = (17.3850, 78.4867)

a = lambda t: html.escape(str(t), quote=True)  # attribute/text value

# Extra topics that describe the work (beyond the toolbox list in content.py).
TOPICS = ['Full-stack development', 'Software engineering', 'Backend engineering', 'Frontend engineering',
          'Generative AI', 'AI agents', 'Agentic AI workflows', 'Multi-agent systems',
          'Retrieval-augmented generation (RAG)', 'Large language models (LLMs)', 'Prompt engineering',
          'Semantic search', 'Vector search', 'AI automation', 'Voice AI', 'Speech-to-text',
          'Web applications', 'REST APIs', 'Microservices architecture', 'Cloud-native applications',
          'CI/CD pipelines', 'Cloud infrastructure', 'Machine learning']

# AI crawlers and answer engines explicitly allowed in robots.txt (they are also covered by "User-agent: *").
AI_AGENTS = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User',
             'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended',
             'Applebot-Extended', 'DuckAssistBot', 'Meta-ExternalAgent', 'Meta-ExternalFetcher',
             'Amazonbot', 'YouBot', 'CCBot', 'cohere-ai']


def project(slug):
    return next(p for p in C.PROJECTS_DATA if p['slug'] == slug)


def _project_meta(p):
    title = f'{p["title"]} Case Study — {p["kind"]} | {C.SHORT}'
    if len(title) > 64:
        title = f'{p["title"]} — {p["kind"]} | {C.SHORT}'
    desc = f'{p["tagline"]} Built by {C.SHORT} with {", ".join(p["stack"][:3])}.'
    # Only raster screenshots make good social cards; SVG art falls back to the site share card.
    raster = p['image'].lower().endswith(('.jpg', '.jpeg', '.png', '.webp'))
    image = SITE + '/' + C.IMG + p['image'] if raster else OG_IMAGE
    if raster:
        mime = 'image/png' if p['image'].lower().endswith('.png') else 'image/webp' if p['image'].lower().endswith('.webp') else 'image/jpeg'
        image_size = (p['w'], p['h'], mime)
    else:
        image_size = OG_IMAGE_SIZE
    alt = p['alt'] if image != OG_IMAGE else OG_IMAGE_ALT
    keywords = ', '.join([p['title'], p['kind'], *p['stack'], C.SHORT, C.ROLE, 'case study', 'portfolio', str(p['year'])])
    return dict(path=f'projects/{p["slug"]}', type='article', title=title, description=desc,
                image=image, image_size=image_size, image_alt=alt, keywords=keywords, year=p['year'])


def page_meta(page, slug=None):
    """Metadata for one page. page: home | about | projects | project (with slug)."""
    if page == 'home':
        return dict(
            path='', type='website',
            title=f'{C.SHORT} | Full-Stack & AI Engineer in Hyderabad',
            description='Full-stack & AI engineer in Hyderabad, India building web products and generative AI '
                        'agent pipelines with Python, React, Next.js, LangChain & Azure OpenAI.',
            image=OG_IMAGE, image_size=OG_IMAGE_SIZE, image_alt=OG_IMAGE_ALT,
            keywords='Karthik Reddy, Karthik Reddy Ereddy, Karthik Ereddy, KarthikReddy1999, full-stack engineer, '
                     'AI engineer, generative AI engineer, GenAI engineer, LLM engineer, software engineer, '
                     'backend engineer, full-stack developer, Python developer, React developer, TypeScript developer, '
                     'Hyderabad, Telangana, India, Chicago, remote, AI agent pipelines, agentic AI, RAG, LangChain, '
                     'semantic search, prompt engineering, AI automation, Python, Java, Spring Boot, FastAPI, React, '
                     'Next.js, Node.js, Azure OpenAI, Gemini, Claude, PostgreSQL, MongoDB, AWS, Docker, Kubernetes, '
                     'microservices, open to full-time roles, portfolio')
    if page == 'about':
        return dict(
            path='about-me', type='website',
            title=f'About {C.SHORT} | Full-Stack & AI Engineer in Hyderabad',
            description='About Karthik Reddy: 3 years across US logistics, enterprise software, research and AI '
                        'recruiting. Illinois Tech & GITAM alumnus in Hyderabad, India.',
            image=OG_IMAGE, image_size=OG_IMAGE_SIZE, image_alt=OG_IMAGE_ALT,
            keywords='Karthik Reddy, Karthik Reddy Ereddy, about Karthik Reddy, full-stack engineer, AI engineer, '
                     'software engineer, Hyderabad, Telangana, India, Chicago, Illinois Institute of Technology, '
                     'GITAM University, AWS Certified Developer Associate, AWS Certified Cloud Practitioner, '
                     'Workato Automation Specialist, AI.HYR, Hub Group, KET Systems, Casa Central, '
                     'open to full-time roles')
    if page == 'projects':
        return dict(
            path='projects', type='website',
            title=f'Projects | {C.SHORT} — Full-Stack & AI Engineer',
            description='Case studies of products and AI systems built by Karthik Reddy: Vakym AI voice dictation, '
                        'Sociax, RecipeX, fake image detection and machine learning projects.',
            image=OG_IMAGE, image_size=OG_IMAGE_SIZE, image_alt=OG_IMAGE_ALT,
            keywords='Karthik Reddy projects, Karthik Reddy portfolio, AI projects, full-stack projects, GenAI projects, '
                     'Vakym, Sociax, RecipeX, Fake Image Detection, String Art Maker, Heart Attack Prediction, '
                     'AI voice dictation, speech to text, AI web app, SaaS, React, Next.js, Node.js, OpenAI API, '
                     'Supabase, PostgreSQL, Python, Flask, scikit-learn, machine learning projects, case studies')
    if page == 'project':
        return _project_meta(project(slug))
    raise SystemExit(f'seo: unknown page {page!r}')


def _tag(s, pat, repl, where):
    s, n = re.subn(pat, lambda m: repl, s, count=1, flags=re.S)
    if n != 1:
        raise SystemExit(f'seo: missing {where}')
    return s


def apply_meta(s, page, slug=None):
    """Rewrite the shared Framer metadata for this page and append the extra tags."""
    m = page_meta(page, slug)
    t, d = a(m['title']), a(m['description'])
    s = _tag(s, r'<title>[^<]*</title>', f'<title>{t}</title>', 'title')
    s = _tag(s, r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{d}">', 'description')
    s = _tag(s, r'<meta property="og:type" content="[^"]*">', f'<meta property="og:type" content="{m["type"]}">', 'og:type')
    s = _tag(s, r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{t}">', 'og:title')
    s = _tag(s, r'<meta property="og:description" content="[^"]*">',
             f'<meta property="og:description" content="{d}">', 'og:description')
    s = _tag(s, r'<meta property="og:image" content="[^"]*">',
             f'<meta property="og:image" content="{a(m["image"])}">', 'og:image')
    s = _tag(s, r'<meta name="twitter:title" content="[^"]*">', f'<meta name="twitter:title" content="{t}">', 'twitter:title')
    s = _tag(s, r'<meta name="twitter:description" content="[^"]*">',
             f'<meta name="twitter:description" content="{d}">', 'twitter:description')
    s = _tag(s, r'<meta name="twitter:image" content="[^"]*">',
             f'<meta name="twitter:image" content="{a(m["image"])}">', 'twitter:image')
    s = _tag(s, r'<meta name="robots" content="[^"]*">',
             '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">',
             'robots')
    img_w, img_h, img_type = m['image_size']
    extra_lines = [
        f'<meta name="author" content="{a(C.NAME)}">',
        f'<meta name="keywords" content="{a(m["keywords"])}">',
        f'<meta name="theme-color" content="{THEME_COLOR}">',
        f'<meta name="geo.region" content="{GEO_REGION}">',
        f'<meta name="geo.placename" content="{a(GEO_PLACE)}">',
        f'<meta name="geo.position" content="{GEO_POS[0]};{GEO_POS[1]}">',
        f'<meta name="ICBM" content="{GEO_POS[0]}, {GEO_POS[1]}">',
        f'<meta property="og:site_name" content="{a(SITE_NAME)}">',
        '<meta property="og:locale" content="en_US">',
        f'<meta property="og:image:type" content="{img_type}">',
        f'<meta property="og:image:width" content="{img_w}">',
        f'<meta property="og:image:height" content="{img_h}">',
        f'<meta property="og:image:alt" content="{a(m["image_alt"])}">',
        f'<meta name="twitter:image:alt" content="{a(m["image_alt"])}">',
        f'<meta name="twitter:creator" content="{X_HANDLE}">',
        f'<meta name="twitter:site" content="{X_HANDLE}">',
        f'<link rel="author" href="{SITE}/about-me/">',
        f'<link rel="alternate" type="text/plain" href="{SITE}/llms.txt" title="LLMs.txt">',
        f'<link rel="alternate" type="text/plain" href="{SITE}/llms-full.txt" title="LLMs full profile">',
    ]
    if m['type'] == 'article' and 'year' in m:
        extra_lines += [
            f'<meta property="article:published_time" content="{m["year"]}-01-01">',
            f'<meta property="article:author" content="{a(C.NAME)}">',
        ]
    extra_lines.append('<!-- /SEO -->')
    extra = '\n'.join(extra_lines)
    s, n = re.subn(r'</head>', '\n' + extra + '\n</head>', s, count=1)
    if n != 1:
        raise SystemExit('seo: missing </head>')
    return s


def script_json(data):
    return json.dumps(data, ensure_ascii=False).replace('</', '<\\/')


# ------------------------------------------------------------------ JSON-LD
def person():
    current_company = C.ROLES[-1][1]  # AI.HYR
    skills = list(dict.fromkeys([s for items in C.SKILLS.values() for s in items] + TOPICS))
    place = {'@type': 'PostalAddress', 'addressLocality': 'Hyderabad', 'addressRegion': 'Telangana',
             'addressCountry': 'IN'}
    return {
        '@type': 'Person', '@id': SITE + '/#person',
        'name': C.NAME, 'alternateName': ['Karthik Reddy', 'Karthik Ereddy', 'KarthikReddy1999'],
        'jobTitle': C.ROLE,
        'description': ('Full-stack and AI engineer based in Hyderabad, India. Builds web products end to end and '
                        'the generative AI agent pipelines behind them, with three years across US logistics, '
                        'enterprise software, research and AI recruiting. Open to full-time roles.'),
        'email': 'mailto:' + C.EMAIL, 'url': SITE + '/', 'mainEntityOfPage': SITE + '/',
        'image': {'@type': 'ImageObject', '@id': SITE + '/#portrait',
                  'url': SITE + '/' + C.IMG + 'kr/karthik.jpg', 'width': 829, 'height': 1024,
                  'caption': 'Karthik Reddy'},
        'address': place,
        'homeLocation': {'@type': 'Place', 'name': GEO_PLACE, 'address': place},
        'worksFor': {'@type': 'Organization', 'name': current_company},
        'hasOccupation': {
            '@type': 'Occupation', 'name': C.ROLE,
            'occupationLocation': {'@type': 'City', 'name': 'Hyderabad'},
            'skills': ', '.join(skills),
        },
        'sameAs': [h for _, h in C.SOCIAL],
        'knowsAbout': skills,
        'alumniOf': [{'@type': 'CollegeOrUniversity', 'name': s} for s in C.SCHOOLS],
        'hasCredential': [{'@type': 'EducationalOccupationalCredential', 'name': c,
                           'credentialCategory': 'certification'} for c in C.CERTS],
    }


def website():
    return {'@type': 'WebSite', '@id': SITE + '/#website', 'url': SITE + '/', 'name': SITE_NAME,
            'alternateName': [f'{C.SHORT} Portfolio', C.NAME],
            'description': page_meta('home')['description'], 'inLanguage': 'en',
            'author': {'@id': SITE + '/#person'}, 'publisher': {'@id': SITE + '/#person'}}


def breadcrumbs(page, slug=None):
    if page == 'home':
        return None
    m = page_meta(page, slug)
    url = f'{SITE}/{m["path"]}/'
    trail = [('Home', SITE + '/')]
    if page == 'about':
        trail.append(('About', url))
    elif page == 'projects':
        trail.append(('Projects', url))
    elif page == 'project':
        trail += [('Projects', SITE + '/projects/'), (project(slug)['title'], url)]
    return {'@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
            'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u}
                                for i, (n, u) in enumerate(trail)]}


def item_list():
    return {
        '@type': 'ItemList', '@id': SITE + '/projects/#list', 'name': f'Projects by {C.SHORT}',
        'numberOfItems': len(C.PROJECTS_DATA),
        'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'url': f'{SITE}/projects/{p["slug"]}/',
                             'name': f'{p["title"]} — {p["kind"]}'}
                            for i, p in enumerate(C.PROJECTS_DATA)],
    }


def project_ld(slug):
    p = project(slug)
    url = f'{SITE}/projects/{p["slug"]}/'
    repos = [u for _, u in p.get('repos', [])]
    same = ([p['live']] if p.get('live') else []) + repos
    ld = {
        '@type': 'SoftwareApplication', '@id': url + '#project',
        'name': p['title'], 'alternateName': f'{p["title"]} — {p["kind"]}',
        'description': p['tagline'], 'url': url,
        'image': SITE + '/' + C.IMG + p['image'], 'screenshot': SITE + '/' + C.IMG + p['image'],
        'applicationCategory': 'WebApplication', 'applicationSubCategory': p['kind'],
        'operatingSystem': p['platform'],
        'keywords': ', '.join(p['stack']), 'dateCreated': str(p['year']),
        'creator': {'@id': SITE + '/#person'}, 'author': {'@id': SITE + '/#person'},
        'isPartOf': {'@type': 'CollectionPage', '@id': SITE + '/projects/', 'url': SITE + '/projects/',
                     'name': f'Projects by {C.SHORT} — {C.ROLE}'},
        'mainEntityOfPage': url, 'sameAs': same,
    }
    if repos:
        ld['codeRepository'] = repos[0]
    return ld


def json_ld(page, slug=None):
    """A single schema.org @graph tailored to the current page."""
    m = page_meta(page, slug)
    url = f'{SITE}/{m["path"]}/' if m['path'] else SITE + '/'
    kinds = {'home': 'ProfilePage', 'about': 'AboutPage', 'projects': 'CollectionPage', 'project': 'WebPage'}
    updated = FC.load()['updated'][:10]
    wp = {'@type': kinds[page], '@id': url + '#webpage', 'url': url, 'name': m['title'],
          'description': m['description'], 'isPartOf': {'@id': SITE + '/#website'},
          'about': {'@id': SITE + '/#person'}, 'inLanguage': 'en', 'dateModified': updated,
          'primaryImageOfPage': {'@type': 'ImageObject', 'url': m['image']}}
    if page in ('home', 'about'):
        wp['mainEntity'] = {'@id': SITE + '/#person'}
    elif page == 'projects':
        wp['mainEntity'] = {'@id': SITE + '/projects/#list'}
    else:
        wp['mainEntity'] = {'@id': url + '#project'}
    graph = [person(), website(), wp]
    if page == 'projects':
        graph.append(item_list())
    elif page == 'project':
        graph.append(project_ld(slug))
    crumbs = breadcrumbs(page, slug)
    if crumbs:
        graph.append(crumbs)
    return script_json({'@context': 'https://schema.org', '@graph': graph})


# -------------------------------------------------------------- static files
def routes():
    """[(site-relative path, url)] for every page, in sitemap order."""
    out = [('', SITE + '/'), ('about-me/', SITE + '/about-me/'), ('projects/', SITE + '/projects/')]
    out += [(f'projects/{p["slug"]}/', f'{SITE}/projects/{p["slug"]}/') for p in C.PROJECTS_DATA]
    return out


def robots_txt():
    lines = ['# robots.txt for karthikreddy1999.github.io', '', 'User-agent: *', 'Allow: /', '',
             '# Search engines and AI answer engines are welcome to read and cite this site.']
    lines += [f'User-agent: {agent}' for agent in AI_AGENTS]
    lines += ['Allow: /', '',
              f'Sitemap: {SITE}/sitemap.xml',
              f'# AI-readable summary: {SITE}/llms.txt',
              f'# AI-readable full profile: {SITE}/llms-full.txt', '']
    return '\n'.join(lines)


def sitemap_xml():
    snap = FC.load()
    updated = snap['updated'][:10]
    rows = [f'  <url><loc>{saxutils.escape(url)}</loc><lastmod>{updated}</lastmod></url>' for _, url in routes()]
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(rows) + '\n</urlset>\n')


def _faq_lines():
    return [
        f'- **Who is {C.SHORT}?** {C.NAME} is a {C.ROLE} based in {GEO_PLACE} with three years of experience '
        'across US logistics, enterprise software, research and AI recruiting.',
        f'- **What does {C.SHORT} specialize in?** End-to-end full-stack web products, REST APIs, microservices, '
        'cloud-native delivery, and generative AI agent pipelines (RAG, embeddings, semantic search, prompt '
        'engineering, Gemini, Claude, Azure OpenAI, LangChain).',
        f'- **Is {C.SHORT} available for hire?** Yes — he is open to full-time full-stack, backend, and AI '
        'engineering roles.',
        f'- **How can I contact {C.SHORT}?** Email {C.EMAIL}, or connect on GitHub ({C.GITHUB}), '
        f'LinkedIn ({C.LINKEDIN}), or X ({C.X}).',
    ]


def llms_txt():
    """Markdown brief following the llms.txt convention (https://llmstxt.org)."""
    L = []
    L += [f'# {C.NAME}', '',
          f'> {C.SHORT} is a full-stack and generative AI engineer based in Hyderabad, India. He builds web products '
          'end to end and the AI agent pipelines behind them, with three years of experience across US logistics, '
          'enterprise software, research and AI recruiting.', '',
          f'{C.SHORT} ({C.NAME}) works with Python, TypeScript, Java, JavaScript, React, Next.js, Node.js, Spring Boot, '
          'FastAPI, LangChain, RAG, embeddings, semantic search, Gemini, Claude, Azure OpenAI, PostgreSQL, MongoDB, '
          'Redis, Kafka, Docker, Kubernetes, AWS and Azure. He is open to full-time full-stack and AI engineering roles. '
          f'For complete case-study details and activity stats, see [llms-full.txt]({SITE}/llms-full.txt).', '',
          '## Key facts', '',
          f'- Name: {C.NAME} (also known as {C.SHORT}, Karthik Ereddy, KarthikReddy1999)',
          f'- Role: {C.ROLE}',
          f'- Location: {GEO_PLACE} (previous work and study in Chicago, USA)',
          '- Experience: three years across US logistics, enterprise software, research and AI recruiting',
          '- Companies: AI.HYR, Hub Group, KET Systems, Illinois Tech, Casa Central',
          f'- Education: {"; ".join(C.SCHOOLS)}',
          f'- Certifications: {", ".join(C.CERTS)}',
          '- Availability: open to full-time roles',
          f'- Email: {C.EMAIL}', '',
          '## Pages', '']
    pages = [('Home', SITE + '/', 'Introduction, featured projects, GitHub contribution activity and toolbox.'),
             ('About', SITE + '/about-me/', 'Biography, work history, education and certifications.'),
             ('Projects', SITE + '/projects/', 'All case studies with stack, role and links.'),
             ('Full AI profile', SITE + '/llms-full.txt', 'Extended plain-text brief with full project details and GitHub stats.')]
    L += [f'- [{n}]({u}): {d}' for n, u, d in pages]
    L += ['', '## Projects', '']
    for p in C.PROJECTS_DATA:
        extra = []
        if p.get('live'):
            extra.append(f'[live site]({p["live"]})')
        extra += [f'[{label}]({url})' for label, url in p.get('repos', [])]
        tail = f' ({"; ".join(extra)})' if extra else ''
        L.append(f'- [{p["title"]} — {p["kind"]}]({SITE}/projects/{p["slug"]}/): {p["tagline"]} '
                 f'Role: {p["role"]}. Stack: {", ".join(p["stack"])}.{tail}')
    L += ['', '## Experience', '']
    for c0, c1, r0, r1, l0, l1, p0, p1, d0, d1 in reversed(C.ROLES):
        L.append(f'- **{r1}, {c1}** ({p1}; {l1}): {d1}')
    L += ['', '## Skills', '']
    L += [f'- {group}: {", ".join(items)}' for group, items in C.SKILLS.items()]
    L += ['', '## Quick answers', ''] + _faq_lines()
    L += ['', '## Contact', '',
          f'- Email: {C.EMAIL}',
          f'- GitHub: {C.GITHUB}',
          f'- LinkedIn: {C.LINKEDIN}',
          f'- X: {C.X}', '']
    return '\n'.join(L)


def llms_full_txt():
    """Extended companion to llms.txt with complete project case studies and GitHub activity."""
    snap = FC.load()
    days = snap['days']
    s = FC.summarise(days)
    active = sum(1 for d in days if d['count'])
    L = [f'# {C.NAME} — Full Portfolio Profile', '',
         f'> Canonical site: {SITE}/',
         f'> Updated: {snap["updated"][:10]}', '',
         f'{C.SHORT} ({C.NAME}) is a {C.ROLE} based in {GEO_PLACE}. He builds full-stack web products end to end '
         'and the generative AI agent pipelines behind them. With three years of experience across US logistics, '
         'enterprise software, academic research and AI recruiting, he is open to full-time roles.', '',
         '## GitHub Activity', '',
         f'- Account: [@{snap["login"]}]({C.GITHUB})',
         f'- Total contributions (last {len(days)} days): {s["total"]}',
         f'- Active days: {active} of {len(days)}',
         f'- Current streak: {s["current"]} day' + ('' if s['current'] == 1 else 's'),
         f'- Longest streak: {s["longest"]} day' + ('' if s['longest'] == 1 else 's'),
         f'- Updated: {snap["updated"][:10]}', '',
         '## Experience', '']
    for c0, c1, r0, r1, l0, l1, p0, p1, d0, d1 in reversed(C.ROLES):
        L += [f'### {r1} — {c1}', f'{p1} · {l1}', '', d1, '']
    L += ['## Projects (Full Case Studies)', '']
    for p in C.PROJECTS_DATA:
        L += [f'### {p["title"]} — {p["kind"]} ({p["year"]})',
              f'- Page: {SITE}/projects/{p["slug"]}/',
              f'- Role: {p["role"]}',
              f'- Platform: {p["platform"]}',
              f'- Stack: {", ".join(p["stack"])}']
        if p.get('live'):
            L.append(f'- Live site: {p["live"]}')
        for label, url in p.get('repos', []):
            L.append(f'- {label}: {url}')
        L += ['', *p['overview'], '', 'What I did:'] + [f'- {d}' for d in p['did']] + ['']
    L += ['## Skills & Topics', '']
    L += [f'- **{group}**: {", ".join(items)}' for group, items in C.SKILLS.items()]
    L += [f'- **Core focus**: {", ".join(TOPICS)}', '',
          '## Education & Certifications', '']
    L += [f'- Education: {school}' for school in C.SCHOOLS]
    L += [f'- Certification: {cert}' for cert in C.CERTS]
    L += ['', '## Quick answers', ''] + _faq_lines()
    L += ['', '## Contact', '',
          f'- Email: {C.EMAIL}',
          f'- GitHub: {C.GITHUB}',
          f'- LinkedIn: {C.LINKEDIN}',
          f'- X: {C.X}', '']
    return '\n'.join(L)


def write_static(out):
    out = Path(out)
    (out / 'robots.txt').write_text(robots_txt())
    (out / 'sitemap.xml').write_text(sitemap_xml())
    (out / 'llms.txt').write_text(llms_txt())
    (out / 'llms-full.txt').write_text(llms_full_txt())
