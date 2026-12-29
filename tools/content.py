#!/usr/bin/env python3
"""Single source of the portfolio's content, and the transforms that turn the
original Framer export (src/framer, never edited) into Karthik Reddy's site.

build_site.py calls customize(out) and then reshapes the returned pages for
GitHub Pages. Edit the data below and rebuild:

    python3 tools/build_site.py && python3 tools/check_site.py site
"""
import html, json, re, struct, math
from datetime import datetime, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SRC = REPO / 'src' / 'framer'
V = 'scripts/vendor/'
HOME = V + '0TIYLlg0zDXV7XAkLjiGP7m8QWk9UIbo2J0FYBMTdmg.3jZC8gsf.mjs'
ABOUT = V + 'qHrtGyZB2afEDUbvheqJk49_74YhpGpZIZjZRoK-mic.BZT4msf9.mjs'
MAIN = V + 'script_main.B01IHkuO.mjs'
SHARED = V + 'shared-lib.CsLclAem.mjs'
DETAIL = V + 'u2qOX2UpwAiWSOH7Eda6fNqajFd_ebIwoUfYrDz-2ZQ.C4FhJVDC.mjs'
PROJECTS = V + 'aPqUn3fiG--okanfGcudmQiR_NIEoNmC7ucjPMvPOFk.CbTSEmdn.mjs'
CMS = V + 'Tq4iFPNqU.BbQdxYtn.mjs'
OLD_PAGES = ['index.html', 'subpages/about-me.html', 'subpages/projects.html'] + [
    f'subpages/projects_{s}.html' for s in
    ['signalflow-ai-workspace', 'wayfinder-logistics-command', 'pulse-clinical-intelligence', 'morrow-mobile-finance']]


def orig(path, binary=False):
    f = SRC / path
    return f.read_bytes() if binary else f.read_text()


EMAIL = 'karthikreddyprof@gmail.com'
GITHUB = 'https://github.com/KarthikReddy1999'
LINKEDIN = 'https://www.linkedin.com/in/karthikreddyereddy/'
X = 'https://x.com/Karthi_926'
TITLE = 'Karthik Reddy | Full-Stack & AI Engineer'
DESC = ('Karthik Reddy builds web products end to end and the AI pipelines behind them. '
        'Three years across US logistics, enterprise software, research and AI agents for recruiting.')
IMG = 'assets/images/'
NAVY, NAVY_LIGHT = 'rgb(30, 58, 138)', 'rgb(79, 109, 222)'

NAME, SHORT = 'Karthik Reddy Ereddy', 'Karthik Reddy'
ROLE = 'Full-Stack & AI Engineer'
SKILLS = {
    'Languages': ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
    'Backend': ['Node.js', 'Express', 'Spring Boot', 'Flask', 'FastAPI', 'REST APIs', 'Microservices'],
    'AI': ['LangChain', 'Gemini', 'Claude', 'GPT', 'Azure OpenAI', 'Embeddings', 'AI agents'],
    'Data': ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL Server', 'Oracle', 'DynamoDB', 'Supabase', 'Redis'],
    'Cloud': ['AWS', 'Azure', 'Docker', 'Kubernetes', 'OpenShift', 'Jenkins', 'GitLab CI/CD'],
    'Tools': ['Kafka', 'Kibana', 'Elasticsearch', 'Grafana', 'Splunk', 'Workato', 'Pandas', 'Power BI'],
    'Frontend': ['React', 'Angular', 'Next.js'],
}
# Only used in the JSON-LD (search engines), not shown on the page
SCHOOLS = ['Illinois Institute of Technology', 'GITAM University']
CERTS = ['AWS Cloud Practitioner', 'AWS Developer Associate', 'Workato Automation Specialist']
SOCIAL = [('GitHub', GITHUB), ('LinkedIn', LINKEDIN), ('X', X)]

# ---------------------------------------------------------------- projects
PROJECTS_DATA = [
    dict(slug='vakym', title='Vakym', kind='AI voice dictation', year=2026, image='kr/vakym.jpg', w=1440, h=900,
         alt='Vakym home page: Speech was never slow. Typing was.',
         tagline='AI voice dictation for Mac and Windows: speak, and clean punctuated text lands in any app.',
         role='Creator', platform='Mac and Windows, early access', live='https://vakym.com/',
         stack=['Voice AI', 'macOS', 'Windows', 'Next.js'],
         overview=['Vakym is a voice-dictation app for Mac and Windows. Speak, and it types clean, punctuated text into any app you already use: Gmail, Slack, Notion, Cursor, ChatGPT, LinkedIn.',
                   'Hold Right ⌥ to dictate. It cleans up filler words, works in 60+ languages, and is coming soon to Mac and Windows with an early-access waitlist open now.'],
         did=['My main project: building the product end to end, from the desktop dictation app to the vakym.com site and early-access waitlist.'],
         repos=[]),
    dict(slug='sociax', title='Sociax', kind='Career platform', year=2026, image='kr/sociax.jpg', w=780, h=1080,
         alt='Sociax home page on mobile', tagline='Visa-friendly jobs, internships and AI résumé tools for international candidates.',
         role='Core collaborator', platform='Web, live', live='https://www.sociax.tech/',
         stack=['React', 'Supabase', 'Railway', 'Contabo', 'Instatus'],
         overview=['Sociax helps fresh graduates and early-career professionals, especially international candidates, find visa-friendly jobs and internships and get their applications ready.',
                   'It brings job search, AI résumé and cover-letter tools, ATS scoring and live hiring signals into one place. It is live, co-built with a friend, and growing steadily.'],
         did=['Core collaborator across the product flow, from search to application.',
              'Frontend implementation in React on a Supabase backend.',
              'Feature polish and shipping, with hosting on Railway and Contabo and status monitoring through Instatus.'],
         repos=[('Source', 'https://github.com/anilkumarnimma/sociax')]),
    dict(slug='recipex', title='RecipeX', kind='AI web app', year=2026, image='kr/recipex.jpg', w=1440, h=900,
         alt='RecipeX home page', tagline='Scan your ingredients and get recipes ranked by how well they match.',
         role='Full-stack developer', platform='Web, live', live='https://recipex-ai.vercel.app/',
         stack=['React', 'Node.js', 'OpenAI API', 'PostgreSQL'],
         overview=['RecipeX generates recipes from the ingredients you already have and your dietary restrictions.',
                   'It ranks results by match, shows what is missing before you start, builds a shopping list from the gaps, and keeps your favourites in your account.'],
         did=['Designed and built the full app, frontend to database.',
              'Integrated the OpenAI API for ingredient-based recipe generation.',
              'Built user accounts and saved collections on PostgreSQL.'],
         repos=[('Source', 'https://github.com/KarthikReddy1999/Recipex')]),
    dict(slug='fake-image-detection', title='Fake Image Detection', kind='Full-stack ML', year=2026,
         image='kr/fake-image-detection.svg', w=1280, h=800, alt='Grid scan with a flagged region',
         tagline='Flags images that are likely manipulated or AI-generated.',
         role='Frontend and backend', platform='Web app + API',
         stack=['Frontend app', 'Backend API', 'Image processing', 'Machine learning'],
         overview=['A full-stack platform for detecting manipulated images. An image goes through an API-driven workflow where AI-powered analysis estimates whether it is likely fake or synthetic.',
                   'Frontend and backend live in separate repositories and talk over the API.'],
         did=['Built the frontend for uploading images and reading results.',
              'Built the backend API that runs the image analysis.'],
         repos=[('Frontend', 'https://github.com/KarthikReddy1999/Fake_Image_frontend'),
                ('Backend', 'https://github.com/KarthikReddy1999/Fake_Image_backend')]),
    dict(slug='string-art-maker', title='String Art Maker', kind='Creative coding', year=2026,
         image='kr/string-art-maker.svg', w=1280, h=800, alt='String-art pattern of chords around a circle',
         tagline='Turns an image into a structured string-art pattern.',
         role='Solo developer', platform='Web',
         stack=['JavaScript', 'Pattern generation', 'Visualization'],
         overview=['A string-art generator that converts visual input into structured patterns, built for creative and computational art workflows.'],
         did=['Wrote the pattern-generation logic in JavaScript.',
              'Built the visualization that previews the generated pattern.'],
         repos=[('Source', 'https://github.com/KarthikReddy1999/String-Art-Maker')]),
    dict(slug='heart-attack-prediction', title='Heart Attack Prediction', kind='Machine learning', year=2024,
         image='kr/heart-attack-prediction.svg', w=1280, h=800, alt='Heartbeat line on a grid',
         tagline='Predicts cardiovascular risk from clinical data with 89% accuracy.',
         role='ML engineer', platform='Flask dashboard',
         stack=['Python', 'scikit-learn', 'Pandas', 'Flask'],
         overview=['A machine-learning model trained on medical datasets to predict cardiovascular risk factors, reaching 89% accuracy.',
                   'A small Flask dashboard makes the data and predictions easy to explore.'],
         did=['Prepared and explored the data with Pandas.',
              'Trained and evaluated the model with scikit-learn.',
              'Built the Flask dashboard for visualizing results.'],
         repos=[]),
]


def richtext(p):
    h3 = lambda t: [4, 'h3', {'dir': 'auto'}, [5, t]]
    para = lambda *kids: [4, 'p', {'dir': 'auto'}, *kids]
    link = lambda label, href: [4, 'a', {'href': href, 'target': '_blank', 'rel': 'noopener'}, [5, label]]
    doc = [1, h3('Overview'), *[para([5, t]) for t in p['overview']],
           h3('What I did'), *[para([5, t]) for t in p['did']],
           h3('Stack'), para([5, ' · '.join(p['stack'])])]
    links = ([('Live site', p['live'])] if p.get('live') else []) + p['repos']
    if links:
        kids = []
        for i, (label, href) in enumerate(links):
            if i: kids.append([5, '  ·  '])
            kids.append(link(label + ' ↗', href))
        doc += [h3('Links'), para(*kids)]
    else:
        doc += [h3('Links'), para([5, 'No public links for this one.'])]
    return json.dumps(doc, ensure_ascii=False, separators=(',', ':'))


# ------------------------------------------------------- CMS binary format
TAG_NULL, TAG_DATE, TAG_IMAGE, TAG_RICH, TAG_STR = 0, 4, 10, 11, 12


def w_str(s):
    b = s.encode()
    return struct.pack('>I', len(b)) + b


def w_val(v):
    t, x = v
    if t == TAG_NULL: return bytes([0])
    if t == TAG_DATE: return bytes([4]) + struct.pack('>q', x)
    if t == TAG_IMAGE: return bytes([10]) + w_str(json.dumps(x, ensure_ascii=False, separators=(',', ':')))
    if t == TAG_RICH: return bytes([11, 1]) + w_str(x)
    if t == TAG_STR: return bytes([12]) + w_str(x)
    raise ValueError(t)


def r_items(b):
    """Parse the exported chunk (items back to back) into [ {key: (tag, value)} ]."""
    o, items = 0, []
    def u32():
        nonlocal o; v = struct.unpack_from('>I', b, o)[0]; o += 4; return v
    def st():
        nonlocal o; n = u32(); s = b[o:o + n].decode(); o += n; return s
    while o < len(b):
        n = struct.unpack_from('>H', b, o)[0]; o += 2
        item = {}
        for _ in range(n):
            k = st(); t = b[o]; o += 1
            if t == TAG_STR: item[k] = (t, st())
            elif t == TAG_DATE: item[k] = (t, struct.unpack_from('>q', b, o)[0]); o += 8
            elif t == TAG_IMAGE: item[k] = (t, json.loads(st()))
            elif t == TAG_RICH:
                flag = b[o]; o += 1
                if flag != 1: raise ValueError('rich text pointer not inline')
                item[k] = (t, st())
            elif t == TAG_NULL: item[k] = (t, None)
            else: raise ValueError(f'unknown tag {t} for {k}')
        items.append(item)
    return items


CHUNK = 'data/Tq4iFPNqU-chunk-default-0.framercms'
EXTRA_IDS = ['kR5trArt9', 'kR5vakym1']  # the template has 4 items; new ones get these ids


def source_items():
    src = r_items(orig(CHUNK, binary=True))
    assert len(src) == 4
    return src


def item_ids():
    ids = [it['id'][1] for it in source_items()] + EXTRA_IDS
    assert len(ids) >= len(PROJECTS_DATA)
    return ids[:len(PROJECTS_DATA)]


def build_cms(out):
    src, ids = source_items(), item_ids()
    items = []
    for i, p in enumerate(PROJECTS_DATA):
        it = dict(src[min(i, 3)])
        it.pop('previousItemId', None); it.pop('nextItemId', None)
        ms = int(datetime(p['year'], 1, 1, tzinfo=timezone.utc).timestamp() * 1000)
        new = {
            'id': (TAG_STR, ids[i]),
            'createdAt': it['createdAt'], 'updatedAt': it['updatedAt'],
            'HSDJeIiUe': (TAG_IMAGE, {'src': '/' + IMG + p['image'], 'srcSet': '', 'pixelWidth': p['w'],
                                      'pixelHeight': p['h'], 'alt': p['alt']}),
            'LmAp7etgs': (TAG_STR, p['title']),
            'LOzVFfwch': (TAG_STR, p['tagline']),
            'TYhwnj7r2': (TAG_STR, p['kind']),
            'M54Wn1knr': (TAG_DATE, ms),
            'gKPldyhds': (TAG_RICH, richtext(p)),
            'FL0Qq3lDp': (TAG_STR, p['slug']),
            'pyGKFovgU': (TAG_STR, p['kind']),
            'bbMnbSwPg': (TAG_STR, p.get('live', '')),
            'WXOoGY91l': (TAG_STR, f'Project {i + 1}'),
            'F3SxC4_S1': (TAG_STR, p['role']),
            'tZBQsTx2g': (TAG_STR, str(p['year'])),
            'MfFRpPptf': (TAG_STR, ', '.join(p['stack'])),
            'QEa26Tr3c': (TAG_STR, p['platform']),
        }
        if i > 0: new['previousItemId'] = (TAG_STR, ids[i - 1])
        if i < len(PROJECTS_DATA) - 1: new['nextItemId'] = (TAG_STR, ids[i + 1])
        items.append(new)

    chunk, pointers = bytearray(struct.pack('>I', len(items))), []
    for it in items:
        start = len(chunk)
        chunk += struct.pack('>H', len(it))
        for k, v in it.items():
            chunk += w_str(k) + w_val(v)
        pointers.append((start, len(chunk) - start))

    cms = orig(CMS)
    decl = re.findall(r'\((\w+) = (\{ type: \d \}|\[[^\]]*\])\)', cms)
    names = {k: v for k, v in decl}
    order = re.findall(r'collation: (\w+),\s*collectionSchema: J,\s*fieldNames: (\w+),\s*range: \{ from: \d+, to: \d+ \}', cms)
    assert len(order) == 19, len(order)
    blob, ranges = bytearray(), []
    for coll_var, fields_var in order:
        coll = json.loads(names[coll_var].replace('type', '"type"'))
        fields = re.findall(r'`(\w+)`', names[fields_var])
        def sort_key(entry):
            vals, ptr = entry
            key = []
            for t, x in vals:
                if t == TAG_NULL: key.append((0, ''))
                elif t == TAG_STR: key.append((1, x.lower() if coll['type'] == 0 else x))
                elif t == TAG_IMAGE: key.append((1, json.dumps(x)))
                else: key.append((1, x))
            return key, ptr
        entries = sorted((([it.get(f, (TAG_NULL, None)) for f in fields], ptr) for it, ptr in zip(items, pointers)), key=sort_key)
        start = len(blob)
        blob += w_str(json.dumps(coll, separators=(',', ':'))) + bytes([len(fields)]) + b''.join(w_str(f) for f in fields)
        blob += struct.pack('>I', len(entries))
        for vals, (off, ln) in entries:
            blob += b''.join(w_val(v) for v in vals) + struct.pack('>HII', 0, off, ln)
        ranges.append((start, len(blob)))

    it_ranges = iter(ranges)
    cms = re.sub(r'(fieldNames: \w+,\s*range: \{ from: )\d+(, to: )\d+',
                 lambda m: (lambda r: f'{m.group(1)}{r[0]}{m.group(2)}{r[1]}')(next(it_ranges)), cms)
    (out / 'data').mkdir(exist_ok=True)
    (out / CHUNK).write_bytes(chunk)
    (out / 'data/Tq4iFPNqU-indexes-default-0.framercms').write_bytes(blob)
    write(out, CMS, cms)


# Serves CMS requests (with or without ?range=a-b,c-d) from the local full files.
CMS_SHIM = """<script data-export-runtime-cms>(function(){
var nativeFetch=window.fetch;if(!nativeFetch)return;
window.fetch=function(input,init){
try{var url=new URL(input instanceof Request?input.url:String(input),location.href);
var m=url.pathname.match(/\\/(Tq4iFPNqU-(?:chunk|indexes)-default-0\\.framercms)$/);
if(m){var range=url.searchParams.get('range');
return nativeFetch.call(window,'/data/'+m[1]).then(function(r){if(!r.ok||!range)return r;return r.arrayBuffer().then(function(buf){
var parts=range.split(',').map(function(p){var a=p.split('-').map(Number);return new Uint8Array(buf.slice(a[0],a[1]+1));});
var len=parts.reduce(function(s,p){return s+p.length},0),out=new Uint8Array(len),o=0;parts.forEach(function(p){out.set(p,o);o+=p.length});
return new Response(out,{status:200,headers:{'Content-Type':'application/octet-stream'}});});});}
}catch(_){}
return nativeFetch.call(this,input,init);};
})();</script>"""

# Overrides of the Framer markup; the site's own UI lives in src/ui (kr.css, kr.js).
STYLE = """<style data-kr>
/* src/ui renders the right-side dock and the footer instead of the template's */
[class*="-container"]:has(> nav.framer-A9IOQ),.framer-z6nlpy-container{display:none!important}
[data-framer-name="Logo container"]{visibility:hidden!important}
/* No real testimonials yet: hide the section rather than invent quotes */
[data-framer-name="Testimonials"]{display:none!important}
/* Smaller project cards (home and /projects) */
.framer-ek7uch-container,.framer-a4lbgx-container{max-width:860px!important}
</style>"""


# ------------------------------------------------------------- text swaps
def swaps_common():
    return [
        ('uxridham@gmail.com', EMAIL),
        ('https://framer.link/Cisayri', LINKEDIN),  # template's résumé button: no PDF is published
        ('https://www.framerthemes.store/', X),
        ('https://www.youtube.com/', GITHUB),
        ('https://www.linkedin.com/', LINKEDIN),
        ('Affinitty - Creative portfolio template', TITLE),
        ('Affinitty is a bold, colorful Framer template for product designers and creative studios, featuring expressive layouts, playful interactions, responsive pages and CMS-powered project case studies.', DESC),
        ('https://affinitty.framer.website', 'https://karthikreddy1999.github.io'),
        ('Ready for the work ?', 'Hiring for a full-stack or AI role?'),
        ('Currently open for collaboration', 'Open to full-time roles'),
        ('Download resume', 'View LinkedIn'),
    ]


# The home page's "What it's like to work with me" slider still carried the template's fake
# testimonials (David, Michael Chen at Finova, ...). Swap in honest working principles so
# neither the raw HTML nor the JS bundle names people who don't exist.
TESTIMONIALS = [
    ('"I care about the details that make a product feel simple and intuitive, and I ask why before I start building."',
     'Craft', 'Sweat the details'),
    ('“I like owning problems across the stack: the database, the API, the interface and the AI pipeline behind it.”',
     'Ownership', 'End to end'),
    ('“I communicate clearly across product, engineering and business teams, and I stay close to the people using what we build.”',
     'Clarity', 'Across teams'),
]


def swaps_home():
    return [
        ('Hey, I am David Harley', 'Hey, I’m Karthik Reddy'),
        ('Hey, I am David backon', 'Hey, I’m Karthik Reddy'),
        ('Currently at Spendwise Ltd', 'Currently at AI.HYR'),
        ('I deeply care about polish, craft and interface that make people feel something',
         'I turn bold ideas into shipped products — full-stack up front, AI agents under the hood.'),
        ('Available for work', 'Open to full-time roles'),
        ('Product designer', 'Full-Stack & AI Engineer'),
        ('I’m a product designer and Framer creator with a strong focus on building intuitive, scalable, and user-centered digital experiences.',
         'I’m a Full-Stack & AI Engineer who ships AI into real systems, from US logistics billing to agent pipelines for recruiting.'),
        ('accentTwoText: `building`', 'accentTwoText: `agent pipelines`'),
        ('Ready my full story', 'Read my full story'),
        ('Work i am proud of', 'Work I am proud of'),
        ('How I can help', 'What I build'),
        ('eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png', 'kr/karthik.jpg'),
        ('"Working with David was effortless. He has a strong ability to take complex product problems, ask the right questions, and turn them into experiences that feel simple and intuitive."', TESTIMONIALS[0][0]),
        ('“David doesn’t just make things look good - he thinks deeply about why we’re building something in the first place. He consistently challenged assumptions and helped us make better product decisions.”', TESTIMONIALS[1][0]),
        ('“What stood out was how well David collaborated across product, engineering, and business teams. He could navigate constraints without losing sight of the user experience and always brought clarity to the team.”', TESTIMONIALS[2][0]),
        ('Michael Chen', TESTIMONIALS[0][1]), ('Senior Product Manager, Finova', TESTIMONIALS[0][2]),
        ('Sarah Williams', TESTIMONIALS[1][1]), ('Product Lead, Northstar', TESTIMONIALS[1][2]),
        ('Daniel Park', TESTIMONIALS[2][1]), ('Engineering Manager, Vertex', TESTIMONIALS[2][2]),
    ]


SERVICES = {'Interaction': ('Full-stack ', 'products'), 'User': ('AI agent ', 'pipelines'),
            'AI': ('APIs & ', 'databases'), 'Motion': ('Cloud & ', 'delivery')}


def services(s):
    pat = r'`(Interaction|User|AI|Motion) ?`(,\s*\w+\(`br`, \{\}\),\s*)`(design|research|prototyping)`'
    s, n = re.subn(pat, lambda m: f'`{SERVICES[m.group(1)][0]}`{m.group(2)}`{SERVICES[m.group(1)][1]}`', s)
    s = re.sub(r'>(Interaction|User|AI|Motion) ?(<br class="framer-text">)(design|research|prototyping)<',
               lambda m: f'>{SERVICES[m.group(1)][0]}{m.group(2)}{SERVICES[m.group(1)][1]}<', s)
    # "User research" is split into two styled spans instead of one string
    if 'children: `User `' in s:
        s = s.replace('children: `User `', 'children: `AI agent `').replace('children: `research`', 'children: `pipelines`')
        n += 1
    s = s.replace('class="framer-text">User </span>', 'class="framer-text">AI agent </span>') \
         .replace('class="framer-text">research</span>', 'class="framer-text">pipelines</span>')
    return s, n


ROLES = [  # template slot -> real role, oldest first
    ('Spendwise', 'Casa Central', 'Junior Product Designer', 'Software Developer Intern', 'Ahmedabad, India', 'Chicago, USA',
     '2020 — 2021', 'Jan — Mar 2023',
     'Built a strong foundation in visual design, interaction patterns, and user-centered problem solving.',
     'Built internal reporting tools on MySQL-backed dashboards and Microsoft 365/SharePoint workflows, tuned SQL queries, and supported a zero-loss data migration.'),
    ('Launcherr', 'Illinois Tech', 'Product Designer', 'Software Analyst', 'Remote', 'Chicago, USA',
     '2021 — 2022', 'Jan — May 2023',
     'Designed digital products for early-stage teams while learning how to work across strategy and execution.',
     'Worked on machine-learning models for predictive analytics, processing large datasets and visualizing results for academic publications.'),
    ('Sprintt', 'KET Systems', 'Senior Product Designer', 'Software Developer', 'Mumbai, India', 'Cumming, USA',
     '2022 — 2024', 'May — Dec 2023',
     'Led end-to-end product initiatives and helped establish scalable design systems across multiple products.',
     'Built and deployed web applications for enterprise clients, integrated third-party APIs, and shipped responsive, accessible interfaces.'),
    ('OperatorX', 'Hub Group', 'Design manager', 'Full Stack Engineer, Automation', 'Worldwide', 'Chicago, USA',
     '2024 — 2025', '2024 — 2025',
     'Partnered directly with founders to turn early ideas into clear, expressive, and functional experiences.',
     'Led the migration of legacy LTL billing systems to microservices, made data processing 40% more efficient, and set up CI/CD that cut deployment time.'),
    ('Fantom AI', 'AI.HYR', 'Lead Product Designer', 'Freelance AI Full Stack Engineer', 'Remote', 'Hyderabad, India',
     '2025 — Present', 'Mar 2026 — Present',
     'Currently shaping product direction, design systems, and meaningful experiences for a growing team.',
     'Building AI agent pipelines on Gemini and Azure OpenAI that automate recruitment intelligence, from skill-ontology generation to semantic resume matching.'),
]
LOGOS = ['E6D0eZy30mlgMRhIKAOumOqr8Co.png', 'AeDnhvhyPQOoCeR5fhtn4PR0c.png', 'dJGfEQB708sdIvBbHet5QuWc.png',
         '9Z4u8o9IBw6SegZVZqot0dxHUM.png', '6OSFoRw2cs5EuEmGzPorETih4U.png']
LOGO_TEXT = ['Casa Central', 'Illinois Tech', 'KET', 'Hub Group', 'AI.HYR']


def swaps_about():
    out = [
        ('I build the parts of a product that people never think about.', 'I ship AI into real systems, not demos.'),
        ('I’m David, a product designer and Framer creator. Six years of research, interaction models and design systems - then building them for real.',
         'I’m Karthik, a full-stack and AI engineer in Hyderabad. Three years across US logistics, enterprise software, research and, now, AI agents for recruiting.'),
        ('Product designer', 'Full-Stack & AI Engineer'),
        ('Summer 2026', 'That’s me'), ('Golden Hour', 'Chicago River'), ('Adventures', 'Chicago nights'),
        ('g15ZsL8jqVobzwbRBn7APPGE.png', 'kr/chicago-1.jpg'), ('wXig51lr2doDIcejlDY9rue2r1M.png', 'kr/chicago-2.jpg'),
        ('eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png', 'kr/karthik.jpg'),
        ('Projects worked', 'Projects built'), ('Industries served', 'Companies worked with'),
        ('A journey shaped by great teams.', 'Five teams, three years.'),
    ]
    for (c0, c1, *_), logo, text in zip(ROLES, LOGOS, LOGO_TEXT):
        out += [(f'{c0} logo', f'{c1} logo'), (logo, logo_name(text))]
    return out


def logo_name(text):
    return 'kr/logo-' + text.lower().replace(' ', '-').replace('.', '') + '.svg'


def roles_module(s):
    """Swap each job inside its own `{ company: ... }` object (fields like `Remote` repeat)."""
    for c0, c1, r0, r1, l0, l1, p0, p1, d0, d1 in ROLES:
        hits = 0
        for m in reversed(list(re.finditer(re.escape(f'company: `{c0}`'), s))):
            start = s.rfind('{', 0, m.start())
            depth, end = 0, start
            for end in range(start, len(s)):
                depth += {'{': 1, '}': -1}.get(s[end], 0)
                if depth == 0: break
            obj = s[start:end + 1]
            for a, b in [(f'company: `{c0}`', f'company: `{c1}`'), (f'role: `{r0}`', f'role: `{r1}`'),
                         (f'location: `{l0}`', f'location: `{l1}`'), (f'period: `{p0}`', f'period: `{p1}`'), (d0, d1)]:
                assert a in obj, (c0, a)
                obj = obj.replace(a, b)
            s = s[:start] + obj + s[end + 1:]
            hits += 1
        assert hits, c0
    return s


def roles_html(s):
    """SSR markup lists the jobs in order: swap fields between one company name and the next."""
    for c0, c1, r0, r1, l0, l1, p0, p1, d0, d1 in ROLES:
        i = s.find(f'>{c0}<')
        if i < 0: continue
        nxt = [s.find(f'>{r[0]}<', i + 1) for r in ROLES]
        end = min([k for k in nxt if k > i] + [len(s)])
        seg = s[i:end]
        for a, b in [(f'>{c0}<', f'>{c1}<'), (f'>{r0}<', f'>{r1}<'), (f'>{l0}<', f'>{l1}<'), (f'>{p0}<', f'>{p1}<'), (d0, d1)]:
            seg = seg.replace(a, b, 1)
        s = s[:i] + seg + s[end:]
    return s


REPLACED_IMAGES = ['eOAKY7ihhaAKr8DRF1eXWVNxmCE', 'g15ZsL8jqVobzwbRBn7APPGE', 'wXig51lr2doDIcejlDY9rue2r1M',
                   'zPBd8taz0yjCco6HxR9xx4zqRlk', 'uKkDPQ7WpZUCBkO5CRsAWZf3A8'] + [l[:-4] for l in LOGOS]


def drop_srcsets(s):
    """Responsive variants still point at the template photos; a swapped image keeps only its src."""
    ids = '|'.join(REPLACED_IMAGES)
    s = re.sub(r'srcSet: `[^`]*(?:%s)[^`]*`' % ids, 'srcSet: ``', s)
    s = re.sub(r'\s(?:srcset|srcSet)="[^"]*(?:%s)[^"]*"' % ids, '', s)
    return s


def replace_all(s, pairs, where, strict=True):
    for a, b in pairs:
        if strict and a not in s:
            raise SystemExit(f'{where}: missing {a[:70]!r}')
        s = s.replace(a, b)
    return s


def write(out, rel, data):
    f = out / rel
    f.parent.mkdir(parents=True, exist_ok=True)
    (f.write_bytes if isinstance(data, bytes) else f.write_text)(data)


def write_assets(out):
    kr = IMG + 'kr/'
    for text in LOGO_TEXT:
        size = 22 if len(text) > 8 else 30
        write(out, IMG + logo_name(text),
              f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 152 90" width="152" height="90">'
              f'<rect width="152" height="90" rx="10" fill="#fff"/>'
              f'<text x="76" y="54" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" '
              f'font-size="{size}" font-weight="700" fill="#111">{text}</text></svg>')
    n, cx, cy, r = 48, 320, 200, 150
    pts = [(cx + r * math.cos(i / n * 2 * math.pi - math.pi / 2), cy + r * math.sin(i / n * 2 * math.pi - math.pi / 2)) for i in range(n)]
    lines = ''.join(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#0E1014" stroke-opacity="0.4" stroke-width="1"/>'
                    for step in (17, 11, 23) for i, a in enumerate(pts) for b in [pts[(i + step) % n]])
    dots = ''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3" fill="#1F4BFF"/>' for x, y in pts)
    write(out, kr + 'string-art-maker.svg',
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="1280" height="800">'
          f'<rect width="640" height="400" fill="#ECF0FF"/>{lines}{dots}</svg>')


GITHUB_ICON = ('<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'
               '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" '
               'fill="transparent" id="Kxf_tc1rc" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))"/></svg>')


# Template colours swapped everywhere they appear (modules and server-rendered HTML)
COLOR_SWAPS = [('rgb(23, 207, 105)', NAVY), ('rgb(97, 250, 166)', NAVY_LIGHT),
               ('rgb(3, 151, 84)', NAVY), ('#039754', '#1e3a8a'),  # the template's green token
               ('rgb(48, 209, 88)', NAVY_LIGHT)]  # green stop in the unused ribbon presets
# {p} is the page's relative prefix ('' on index.html, '../' on subpages)
FAVICON_LINKS = [
    ('<link href="{p}assets/images/zPBd8taz0yjCco6HxR9xx4zqRlk.png" rel="icon" media="(prefers-color-scheme: light)">',
     '<link href="{p}assets/images/kr/favicon.svg?v=avatar" rel="icon" type="image/svg+xml">'
     '<link href="{p}assets/images/kr/favicon-32.png?v=avatar" rel="icon" type="image/png" sizes="32x32">'),
    ('<link href="{p}assets/images/gaaKw2P3wbGxd2mJlO3Clw7eISE.png" rel="icon" media="(prefers-color-scheme: dark)">', ''),
    ('<link rel="apple-touch-icon" href="{p}assets/images/m8m5CbCEANhRCz6Do7AApu6gPo.png">',
     '<link rel="apple-touch-icon" href="{p}assets/images/kr/favicon.png?v=avatar">'),
]


def favicon_links(path):
    p = '../' * path.count('/')
    return [(a.format(p=p), b.format(p=p)) for a, b in FAVICON_LINKS]


def ssr_bio(s):
    """The hero typewriter's server-rendered fallback kept the template bio character by
    character; put the real aria-label text in its place so non-JS crawlers read Karthik's bio."""
    pat = re.compile(r'(<blockquote aria-label="([^"]*)"[^>]*>).*?</blockquote>', re.S)

    def repl(m):
        label = html.escape(html.unescape(m.group(2)), quote=False)
        return f'{m.group(1)}<span aria-hidden="true">{label}</span></blockquote>'
    out, n = pat.subn(repl, s)
    assert n == 3, f'ssr_bio: expected 3 blockquotes, replaced {n}'
    return out


def ssr_testimonials(s):
    """The hidden Testimonials slider shipped its quote as per-letter spans with opacity 0;
    keep one plain, honest sentence in the SSR HTML for crawlers without JS."""
    pat = re.compile(r'(<div class="framer-1pwaikz" data-framer-name="Testimonial 1"[^>]*><p [^>]*>).*?(</p>)', re.S)

    def repl(m):
        return f'{m.group(1)}{html.escape(TESTIMONIALS[0][0], quote=False)}{m.group(2)}'
    out, n = pat.subn(repl, s)
    assert n >= 1, 'ssr_testimonials: no Testimonial 1 block found'
    return out


def github_sprite(s):
    """The HTML ships the footer's YouTube glyph as sprite #3761207643; draw GitHub in it."""
    return re.sub(r'(<svg id="3761207643")[^>]*>.*?</svg>',
                  lambda m: GITHUB_ICON.replace('<svg', m.group(1), 1), s, count=1, flags=re.S)


def customize(out):
    """Write the customised export (same layout as src/framer) into out/ and return the page paths."""
    import shutil, ui
    shutil.copytree(SRC / 'assets', out / 'assets')
    shutil.copytree(SRC / 'scripts', out / 'scripts')
    shutil.copytree(REPO / 'src' / 'kr', out / IMG / 'kr')
    write_assets(out)
    ui.write_assets(out)
    build_cms(out)
    common = swaps_common()

    home = orig(HOME)
    home = replace_all(home, swaps_home(), 'home')
    home, n = services(home)
    assert n == 4, f'services replaced {n}'
    home = home.replace('{ dateStyle: `medium`, timeZone: `UTC` }', '{ year: `numeric`, timeZone: `UTC` }')
    write(out, HOME, drop_srcsets(home))

    about = orig(ABOUT)
    about = roles_module(replace_all(about, [p for p in swaps_about() if not p[0].endswith(' logo')], 'about'))
    about = about.replace('end: 7,', 'end: 5,')
    # Experience is strictly 3 years (not 3+)
    about, n_exp = re.subn(r'(id:\s*`Tq1HUKKoL`,.*?suffix:\s*)`\+`', r'\1``', about, count=1, flags=re.S)
    assert n_exp == 1, f'about: expected 1 Tq1HUKKoL suffix swap, got {n_exp}'
    write(out, ABOUT, drop_srcsets(about))

    main_js = replace_all(orig(MAIN), common[:5] + common[8:], 'main')
    en = re.search(r'\(En = `(<svg[^`]*)`', main_js)
    main_js = main_js.replace(en.group(1), GITHUB_ICON)
    write(out, MAIN, main_js)

    write(out, SHARED, replace_all(orig(SHARED), common[5:7], 'shared')
          .replace('https://framerusercontent.com/assets/zPBd8taz0yjCco6HxR9xx4zqRlk.png', '/' + IMG + 'kr/favicon.png')
          .replace('https://framerusercontent.com/assets/uKkDPQ7WpZUCBkO5CRsAWZf3A8.png', '/' + IMG + 'kr/share-card.jpg'))

    write(out, DETAIL, orig(DETAIL).replace('children: `Timeline`', 'children: `Year`').replace('children: `Team`', 'children: `Stack`'))
    write(out, PROJECTS, orig(PROJECTS).replace('{ dateStyle: `medium`, timeZone: `UTC` }', '{ year: `numeric`, timeZone: `UTC` }'))

    for f in (out / 'scripts').rglob('*.mjs'):
        t = f.read_text()
        if any(a in t for a, _ in COLOR_SWAPS):
            f.write_text(replace_all(t, COLOR_SWAPS, f.name, strict=False))

    # HTML: same swaps (best effort, hydration renders the rest), CSS, CMS shim, the site's own UI
    html_swaps = common + swaps_home() + swaps_about() + COLOR_SWAPS + [('uKkDPQ7WpZUCBkO5CRsAWZf3A8.png', 'kr/share-card.jpg')]
    pages = []
    for path in OLD_PAGES:
        if path.startswith('subpages/projects_') and 'signalflow' not in path:
            continue
        s = orig(path)
        s = replace_all(s, favicon_links(path), path)
        s = replace_all(s, html_swaps, path, strict=False)
        s, _ = services(s)
        s = github_sprite(drop_srcsets(roles_html(s)))
        if path == 'index.html':
            s = ssr_bio(ssr_testimonials(s))
        s = re.sub(r'<script data-export-runtime-cms>.*?</script>', lambda m: CMS_SHIM, s, flags=re.S)
        # cached query results of the old CMS; drop them so the runtime queries the rebuilt data
        s = re.sub(r'<script type="framer/handover" id="__framer__handoverData">.*?</script>', '', s, flags=re.S)
        if path.startswith('subpages/projects_'):
            for p in PROJECTS_DATA:  # one static entry page per project; content comes from the CMS
                rel = f'subpages/projects_{p["slug"]}.html'
                write(out, rel, ui.inject(s.replace('signalflow-ai-workspace', p['slug']), 'project', p['slug']))
                pages.append(rel)
        else:
            write(out, path, ui.inject(s, {'index.html': 'home', 'subpages/about-me.html': 'about'}.get(path, 'projects')))
            pages.append(path)
    return pages
