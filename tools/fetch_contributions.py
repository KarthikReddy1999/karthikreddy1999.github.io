#!/usr/bin/env python3
"""Snapshot Karthik's public GitHub contribution calendar.

GitHub's public contribution graph is not part of the REST API, but the profile
serves it as an HTML fragment (no token needed):

    https://github.com/users/KarthikReddy1999/contributions

fetch() parses the 367 day cells + their tooltips into {date, count, level} and
writes src/data/contributions.json. build_site.py embeds that snapshot in the
home page, and .github/workflows/deploy.yml refreshes it before each deploy:

    python3 tools/fetch_contributions.py            # refresh the snapshot
    python3 tools/fetch_contributions.py --soft     # keep the old file on failure (CI)

ui.py imports load()/summarise() to server-render the activity section.
"""
import html
import json
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import date, datetime, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SNAPSHOT = REPO / 'src' / 'data' / 'contributions.json'
LOGIN = 'KarthikReddy1999'
URL = f'https://github.com/users/{LOGIN}/contributions'
UA = 'Mozilla/5.0 (compatible; karthikreddy1999.github.io contributions snapshot)'

TD = re.compile(r'<td\b[^>]*>')
TIP = re.compile(r'<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>(.*?)</tool-tip>', re.S)


def parse(page):
    """The fragment lists days by weekday row, so collect them by date and sort."""
    tips = {m.group(1): html.unescape(re.sub(r'<[^>]+>', '', m.group(2))).strip()
            for m in TIP.finditer(page)}
    days = {}
    for m in TD.finditer(page):
        td = m.group(0)
        d = re.search(r'data-date="(\d{4}-\d{2}-\d{2})"', td)
        if not d:
            continue
        level = re.search(r'data-level="(\d)"', td)
        cell_id = re.search(r'id="([^"]+)"', td)
        tip = tips.get(cell_id.group(1), '') if cell_id else ''
        count = re.match(r'(No|\d[\d,]*) contributions? on ', tip)
        if not count:
            raise ValueError(f'no contribution count for {d.group(1)} (tooltip: {tip!r})')
        days[d.group(1)] = {
            'date': d.group(1),
            'count': 0 if count.group(1) == 'No' else int(count.group(1).replace(',', '')),
            'level': int(level.group(1)) if level else 0,
        }
    out = [days[k] for k in sorted(days)]
    if not 350 <= len(out) <= 380:
        raise ValueError(f'expected about a year of days, got {len(out)}')
    for a, b in zip(out, out[1:]):
        if (date.fromisoformat(b['date']) - date.fromisoformat(a['date'])).days != 1:
            raise ValueError(f'gap in contribution calendar between {a["date"]} and {b["date"]}')
    return out


def fetch(url=URL, timeout=25, tries=3):
    last = None
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9'})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read().decode('utf-8', 'replace')
        except (urllib.error.URLError, TimeoutError, OSError) as exc:  # retry transient failures
            last = exc
            if attempt + 1 < tries:
                time.sleep(2 + attempt * 2)
    raise last


def snapshot(days):
    return {
        'login': LOGIN,
        'source': URL,
        'updated': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'total': sum(d['count'] for d in days),
        'days': days,
    }


def load():
    return json.loads(SNAPSHOT.read_text())


def summarise(days):
    """Same numbers as ContributionWorlds.tsx's summarise(): streaks and the busiest day."""
    total = longest = run = 0
    best = None
    for d in days:
        total += d['count']
        run = run + 1 if d['count'] else 0
        longest = max(longest, run)
        if best is None or d['count'] > best['count']:
            best = d
    current = 0
    start = len(days) - (1 if days and days[-1]['count'] else 2)
    while start >= 0 and days[start]['count']:
        current += 1
        start -= 1
    return {'total': total, 'longest': longest, 'current': current, 'best': best}


def main(argv):
    soft = '--soft' in argv
    try:
        page = Path(argv[argv.index('--html') + 1]).read_text() if '--html' in argv else fetch()
        snap = snapshot(parse(page))
    except Exception as exc:  # network or markup change
        print(f'fetch_contributions: {exc}', file=sys.stderr)
        if soft:
            print('fetch_contributions: keeping the committed snapshot', file=sys.stderr)
            return 0
        return 1
    SNAPSHOT.parent.mkdir(parents=True, exist_ok=True)
    SNAPSHOT.write_text(json.dumps(snap, separators=(',', ':')) + '\n')
    s = summarise(snap['days'])
    active = sum(1 for d in snap['days'] if d['count'])
    print(f'fetch_contributions: {snap["total"]} contributions, {active} active days, '
          f'longest streak {s["longest"]}, busiest {s["best"]["count"]} on {s["best"]["date"]}')
    print(f'fetch_contributions: wrote {SNAPSHOT.relative_to(REPO)}')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
