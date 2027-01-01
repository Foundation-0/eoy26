#!/usr/bin/env python3
"""Regenerate every derived file from the canonical catalogue.

  python3 tools/sync.py          write
  python3 tools/sync.py --check  change nothing; exit 1 if any derived file is stale

Edited by hand:
  data/breakthrough-catalogue-updated.json   facts: entries, record_register, editorial_shortlist, since_previous, scope text
  docs/data/entries.json                     plain-language copy only: t s d m c topic viz p kind (c is the one-line scope)
The site shows the science and never the process behind it. Evidence, limits, attribution and review state stay in data/;
public_copy() below refuses to write when process words reach the page.
Derived here: windows and counts in the JSON, the Markdown and CSV exports, the facts in entries.json,
and the marked parts of docs/index.html and README.md (the breakthroughs, counts and times).
"""
import csv, html, io, json, re, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
DATA, DOCS = ROOT / 'data', ROOT / 'docs'
CANON = DATA / 'breakthrough-catalogue-updated.json'
CT = ZoneInfo('America/Chicago')
COPY = ('t', 's', 'd', 'm', 'c', 'topic', 'viz', 'p', 'kind')
KIND = {'candidate': ('Proposed proof',), 'headline': ('Theorem', 'Proposed proof'), 'theorem': ('Theorem', 'Exact certificate', 'Proposed proof'), 'merged_backlog': ('Theorem',),
        'record': ('Record', 'Provisional record'), 'prototype': ('Experiment',), 'negative': ('Negative result',), 'infrastructure': ('Tool',), 'hold': ('Conditional',)}
LINK = {'Theorem': 'Proof', 'Exact certificate': 'Proof', 'Proposed proof': 'Proof', 'Conditional': 'Proof', 'Record': 'Data', 'Provisional record': 'Data'}  # the rest: Study
PROCESS = re.compile(r'pull request|\bPRs?\b|\bmerg(?:e|ed|ing)\b|review|git ?hub|repositor|\bcommit(?:s|ted)?\b|workflow|\bCI\b|verif|\baudit|\breplay(?:ed|s)?\b(?! the week)|\bposted\b|catalogue|upstream|candidate|unconfirmed|awaiting|\bpending|independent(?:ly)? (?:check|repeat|confirm|run|replay)|checked by|(?<!\w)#\d{1,4}\b', re.I)
NEW_ORDER = ('candidate', 'theorem', 'record', 'prototype', 'negative', 'infrastructure')
FULL_ORDER = ('headline', 'merged_backlog', 'candidate', 'theorem', 'record', 'prototype', 'negative', 'hold', 'infrastructure')
problems = []


def need(ok, message):
    if not ok:
        problems.append(message)


def ts(s):
    return datetime.fromisoformat(s.replace('Z', '+00:00'))


def iso(t):
    return t.astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')


def local(s, form):
    return ts(s).astimezone(CT).strftime(form)


def slug(entry_id):
    return entry_id.split('/')[1].replace('#', '-')


def link(entry_id):
    repo, number = entry_id.split('#')
    return f'https://github.com/{repo}/pull/{number}'


# ---------- canonical JSON: windows, flags and counts ----------
def derive(d):
    E, S, R, P = d['entries'], d['scope'], d['record_register'], d['since_previous']
    ids = [e['id'] for e in E]
    need(len(ids) == len(set(ids)), 'duplicate entry ids')
    end = ts(S['through']); start = end - timedelta(hours=24)
    S['last_24h_from'] = iso(start)
    for e in E:
        where = e['id']
        need(e['pr_url'] == link(where), f'{where}: pr_url does not match the id')
        need(e['category'] in KIND, f'{where}: unknown category {e["category"]}')
        need((e['status'] == 'merged') == bool(e['merged_at']), f'{where}: status and merged_at disagree')
        need(ts(e['created_at']) <= end, f'{where}: posted after the cutoff')
        need(re.fullmatch(r'[0-9a-f]{40}', e['head_sha'] or ''), f'{where}: head_sha is not a full commit id')
        for k in ('title', 'result', 'evidence', 'limits', 'source_url'):
            need(e[k], f'{where}: {k} is empty')
        rows = [r for r in R if r['entry_id'] == where]
        e['first_posted_last_24h'] = ts(e['created_at']) >= start
        e['merged_last_24h'] = bool(e['merged_at']) and ts(e['merged_at']) >= start
        e['updated_last_24h'] = ts(e['updated_at']) >= start
        e['time_bucket'] = bucket(e)
        e['record_comparison_count'] = len(rows)
        need(not (rows and e['record_status'] == 'not_a_record_claim'), f'{where}: has record rows but no record status')
    by = {e['id']: e for e in E}
    for r in R:
        need(r['entry_id'] in by, f'record row for unknown entry {r["entry_id"]}')
        if r['entry_id'] in by:
            r['first_posted_last_24h'] = by[r['entry_id']]['first_posted_last_24h']
            r['pr_url'] = by[r['entry_id']]['pr_url']
    fresh = [e['id'] for e in E if e['first_posted_last_24h']]
    old = [e for e in E if not e['first_posted_last_24h']]
    L = d['last_24h']
    L.update({'from': S['last_24h_from'], 'through': S['through'],
              'new_entry_ids': same_order(L['new_entry_ids'], fresh),
              'older_newly_merged_entry_ids': [e['id'] for e in old if e['merged_last_24h']],
              'older_updated_only_entry_ids': same_order(L['older_updated_only_entry_ids'], [e['id'] for e in old if e['updated_last_24h'] and not e['merged_last_24h']]),
              'record_register_entry_ids': same_order(L['record_register_entry_ids'], list(dict.fromkeys(r['entry_id'] for r in R if r['first_posted_last_24h'])))})
    P['from'], P['through'] = S['previous_through'], S['through']
    P['new_entry_ids'] = same_order(P['new_entry_ids'], [e['id'] for e in E if ts(e['created_at']) > ts(P['from'])])
    for k in ('older_newly_curated_entry_ids', 'updated_entry_ids'):
        for i in P[k]:
            need(i in by, f'since_previous.{k}: unknown entry {i}')
    merged = sum(e['status'] == 'merged' for e in E)
    S.update(curated_count=len(E), headliner_count=sum(e['category'] == 'headline' for e in E), last_24h_new_count=len(fresh),
             last_24h_older_merged_count=len(L['older_newly_merged_entry_ids']), last_24h_older_updated_count=len(L['older_updated_only_entry_ids']),
             merged_curated_count=merged, open_curated_count=len(E) - merged)
    for sec in d['editorial_shortlist']:
        for st in sec['stories']:
            for i in st['entry_ids']:
                need(i in by, f'shortlist "{st["title"]}": unknown entry {i}')
    return by


def same_order(was, now):
    """Keep the published order of ids that stay, then append the rest."""
    keep = [i for i in was if i in now]
    return keep + [i for i in now if i not in keep]


def bucket(e):
    if e['first_posted_last_24h']:
        return 'new_last_24h'
    if e['merged_last_24h']:
        return 'older_merged_last_24h'
    if e['updated_last_24h']:
        return 'older_updated_last_24h'
    return 'earlier_since_friday'


# ---------- Markdown ----------
def md_entry(e):
    related = ' Related, not counted separately: ' + ', '.join(f'[{i}]({link(i)})' for i in e['related_pr_ids']) + '.' if e.get('related_pr_ids') else ''
    return (f'- [{e["id"]}]({e["pr_url"]}) **{e["title"]}** ({e["status"]}; {e["category"]}) — {dot(e["result"])}  \n'
            f'  Evidence: {dot(e["evidence"])} Limits: {dot(e["limits"])} [Source]({e["source_url"]}){related}\n')


def dot(s):
    return s if s.endswith('.') else s + '.'


def md_record(r):
    end = f'; superseded by {r["superseded_by"]}' if r['superseded_by'] else ''
    return (f'- [{r["entry_id"]}]({r["pr_url"]}) {r["metric"]}: **{r["prior"]} → {r["new"]}**. {r["record_scope"]}. '
            f'Verification: {r["verification"]}. [Comparator]({r["comparator_source"]}){end}.\n')


def label(s):
    return s.replace('_', ' ').title()


def md_groups(entries, order, level='###'):
    out = ''
    for c in order:
        g = [e for e in entries if e['category'] == c]
        if g:
            out += f'{level} {label(c)}\n\n' + ''.join(map(md_entry, g)) + '\n'
    return out


def md_records(rows):
    out = ''
    for s in dict.fromkeys(r['record_status'] for r in rows):
        out += f'### {label(s)}\n\n' + ''.join(md_record(r) for r in rows if r['record_status'] == s) + '\n'
    return out


def markdown(d, by):
    S, L, P, R = d['scope'], d['last_24h'], d['since_previous'], d['record_register']
    clock = '%b %d %H:%M CT'
    head = (f'# Breakthrough catalogue | Dec 25–{local(S["through"], "%d")}, 2026\n\n'
            f'Friday 00:00 CT through {local(S["through"], clock)}. {S["curated_count"]} curated entries ({S["merged_curated_count"]} merged, {S["open_curated_count"]} open); {S["pr_count"]} cumulatively observed PRs across six orgs.\n\n'
            f'Latest 24h: {local(S["last_24h_from"], clock)} to {local(S["through"], clock)}. New = first posted as PR, not first discovered. '
            f'Since previous snapshot: {len(P["new_entry_ids"])} newly posted research entries, {plural(len(P["older_newly_curated_entry_ids"]), "older entry", "older entries")} newly curated, {plural(len(P["updated_entry_ids"]), "older entry", "older entries")} updated. '
            f'Known-result certificates, prototype/negative results and provisional record comparisons are separate from new solves. Record register contains {len(R)} named comparison rows, not independently confirmed world records. GF(4) portfolio includes overlaps; detailed cell ledger is separate.\n\n')
    utc = lambda s: ts(s).strftime('%Y-%m-%d %H:%M:%S UTC')
    since = (f'## Since the previous catalogue ({utc(P["from"])} → {ts(P["through"]).strftime("%H:%M:%S UTC")})\n\n### Newly posted research ({len(P["new_entry_ids"])})\n\n'
             + md_groups([by[i] for i in P['new_entry_ids']], NEW_ORDER) + '\n### Older work newly curated or updated\n\n'
             + ''.join(md_entry(by[i]) for i in P['older_newly_curated_entry_ids'] + P['updated_entry_ids']) + '\n\n')
    none = 'None in the observed catalogue.\n'
    last = (f'## Last 24 hours: new research ({len(L["new_entry_ids"])})\n\n' + md_groups([by[i] for i in L['new_entry_ids']], NEW_ORDER)
            + f'## Older work merged during the last 24 hours ({len(L["older_newly_merged_entry_ids"])})\n\n' + (''.join(md_entry(by[i]) for i in L['older_newly_merged_entry_ids']) or none) + '\n'
            + f'## Older work updated but not newly merged ({len(L["older_updated_only_entry_ids"])})\n\n' + (''.join(md_entry(by[i]) for i in L['older_updated_only_entry_ids']) or none) + '\n\n')
    short = '## Editorial shortlist for the site team\n\n'
    for sec in d['editorial_shortlist']:
        short += f'### {sec["section"]}\n\n' + ''.join(md_story(st) for st in sec['stories']) + '\n'
    full = '## Full Friday-to-now catalogue\n\n' + md_groups(d['entries'], FULL_ORDER)
    fresh = [r for r in R if r['first_posted_last_24h']]
    delta = [r for r in R if r['entry_id'] in P['new_entry_ids']]
    late = [r for r in R if r['entry_id'] in P['older_newly_curated_entry_ids']]
    gf4 = ('\n## GF(4) portfolio detail\n\n[All 127 comparison cells](gf4-hermitian-comparison-cells.csv). 118 unconditional + 7 table-dependent candidates after excluding 1 cross-check and 1 known prior. '
           'Only 15 further cells versus earlier #50; do not add this entire portfolio to the preceding totals.\n')
    return {
        'breakthrough-catalogue-updated.md': head + since + last + '## Record register (all since Friday)\n\n' + md_records(R) + short + full,
        'breakthroughs-last-24h.md': head + last + '## Record comparisons for newly posted entries\n\n' + md_records(fresh),
        'breakthroughs-since-previous.md': head + since + '## New named comparator rows\n\n' + (md_records(delta + late) or none) + gf4,
    }


def plural(n, one, many):
    return f'{n} {one if n == 1 else many}'


def md_story(st):
    line = f' — {st["line"]} _{st["status"]}._' if 'line' in st else ''
    return f'- **{st["title"]}**{line}: ' .replace('_: ', '_ ') + ', '.join(f'[{i}]({link(i)})' for i in st['entry_ids']) + '\n'


def table(rows):
    out = io.StringIO()
    w = csv.DictWriter(out, fieldnames=list(rows[0]), lineterminator='\n', extrasaction='ignore')
    w.writeheader()
    w.writerows({k: '' if v is None else v for k, v in r.items()} for r in rows)
    return out.getvalue()


# ---------- the site ----------
def site_entries(d, old):
    copy = {e['id']: e for e in old}
    need(len(copy) == len(old), 'entries.json: duplicate ids')
    accepted = {i for sec in d['editorial_shortlist'] for st in sec['stories'] if st['tier'] == 'external' for i in st['entry_ids'][:1]}
    out = []
    for e in sorted(d['entries'], key=lambda e: (e['created_at'], ), reverse=True):
        i = slug(e['id'])
        if i not in copy:
            need(False, f'{e["id"]}: no plain-language copy in docs/data/entries.json')
            continue
        c = copy.pop(i)
        for k in COPY:
            need(k in c and (k in ('p', 'c') or c[k]), f'{i}: copy field "{k}" is missing')
        need(c['kind'] in KIND[e['category']], f'{i}: kind "{c["kind"]}" does not match category {e["category"]}')
        need(c['kind'] != 'Theorem' or e['status'] == 'merged' or e['id'] in accepted, f'{i}: called a theorem while it is still a proposal')
        out.append({'id': i, **{k: c.get(k) for k in COPY}, 'at': e['created_at'], 'new': e['first_posted_last_24h'], 'old': ts(e['created_at']) < ts(d['scope']['from']),
                    'x': e.get('public_result') or e['result'], 'src': e['source_url'], 'link': LINK.get(c['kind'], 'Study')})
    for i in copy:
        need(False, f'{i}: copy in entries.json has no catalogue entry')
    return out


def public_copy(text, site, primers):
    """Name every process word a reader could meet: page text, labels, link previews, entries, primers and scripts."""
    shown = re.sub(r'(?s)<!--.*?-->|<script.*?</script>', ' ', text)
    labels = re.findall(r'(?:content|aria-label|alt|title|placeholder)="([^"]*)"', shown)
    seen = [('index.html', ' '.join([re.sub(r'<[^>]+>', ' ', shown), *(x for x in labels if not x.startswith('http'))]))]
    seen += [(e['id'], ' '.join([e[k] for k in 'tsdmcx'] + [e['kind'], json.dumps(e['p'], ensure_ascii=False)])) for e in site] + [(f'primer {k}', v) for k, v in primers.items()]
    seen += [(p.name, p.read_text(encoding='utf-8')) for p in sorted((DOCS / 'js').glob('*.js'))]
    for where, words in seen:
        for m in PROCESS.finditer(html.unescape(words)):
            if where.endswith('.js') and len(m[0]) < 5:  # variable names and colours
                continue
            need(False, f'{where}: "{m[0]}" is process language: …{words[max(0, m.start() - 40):m.end() + 30].strip()}…')


# ---------- the page: breakthroughs, counts, times ----------
def board(d, by):
    out = ''
    for sec in d['editorial_shortlist']:
        rows = ['', '']  # candidates get their own list under their own heading
        for st in sec['stories']:
            lead = by.get(st['entry_ids'][0])
            if not lead:  # already reported by derive()
                continue
            merged = lead['status'] == 'merged'
            where = f'shortlist "{st["title"]}"'
            need(st['tier'] in ('proved', 'external', 'witness', 'table', 'candidate', 'measured'), f'{where}: unknown tier')
            need(st['tier'] != 'proved' or merged, f'{where}: called proved while its lead entry is open')
            need(not re.search(r'\bmerged\b', st['status']) or merged, f'{where}: called merged while its lead entry is open')
            need(('andidate' in st['status']) == (st['tier'] == 'candidate'), f'{where}: tier and status disagree')
            need(st['tier'] != 'candidate' or sec.get('pending', '').startswith('Proposed'), f'{where}: a proposal needs a "Proposed …" heading')
            t, line, scope = (html.escape(st[k], quote=False) for k in ('title', 'line', 'scope'))
            line = re.sub(r' ([≈≥≤=×+−]) ', '\u00a0\\1\u00a0', line)  # a formula never breaks at its sign
            figure = f'<b>{html.escape(st["figure"], quote=False).replace("→", "<i>→</i>")}</b>' if st.get('figure') else ''  # the measured change, set large
            rows[st['tier'] == 'candidate'] += (f'          <li><a href="#{slug(lead["id"])}">{t}</a>{figure}<span>{line}</span>'
                                                f'<small>{scope + ". " if scope else ""}<a href="{html.escape(st.get("source_url") or lead["source_url"])}" aria-label="{st["link"]}: {html.escape(st["title"])}">{st["link"]}</a></small></li>\n')
        first, rest = rows
        lists = f'        <ul>\n{first}        </ul>\n' + (f'        <h4>{sec["pending"]}</h4>\n        <ul>\n{rest}        </ul>\n' if rest else '')
        out += (f'      <section id="{sec["key"]}" aria-labelledby="h-{sec["key"]}">\n        <h3 id="h-{sec["key"]}">{sec["section"]}</h3>\n        <p>{sec["about"]}</p>\n'
                f'{lists}      </section>\n')
    return out


def stamps(d, site):
    S = d['scope']
    start, end = ts(S['from']), ts(S['through']).astimezone(CT)
    n, fresh = S['curated_count'], S['last_24h_new_count']
    week = [ts(e['at']).astimezone(CT) for e in site if not e['old']]
    days = [sum(t.date() == start.astimezone(CT).date() + timedelta(days=k) for t in week) for k in range((end.date() - start.astimezone(CT).date()).days + 1)]
    hours = (end - start).total_seconds() / 3600
    before = len(week) - fresh  # the two rates never overlap: everything up to the final 24 hours, then the final 24 hours
    full = days if f'{end:%H:%M}' == '23:59' else days[:-1]  # the last day is usually cut short by the cutoff
    return {'results': n, 'fresh': fresh, 'before': before, 'older': n - len(week), 'gap': round((hours - 24) * 60 / before), 'gapnow': round(24 * 60 / fresh),
            'first2': sum(full[:2]), 'last2': sum(full[-2:]), 'until': f'{end:%H:%M}', 'day': end.day, 'yearly': f'{round(len(week) / hours * 24 * 365 / 1000)},000',
            'clock': f'{end.day} {end:%B} {end.year}, {end:%H:%M} Central Time'}


def between(text, name, body):
    pattern = re.compile(rf'(<!-- {name}:start[^>]*-->\n).*?([ ]*<!-- {name}:end -->)', re.S)
    need(len(pattern.findall(text)) == 1, f'marker {name} not found exactly once')
    return pattern.sub(lambda m: m[1] + body + m[2], text)


def page(text, d, by, site):
    v = stamps(d, site)
    text = between(text, 'board', board(d, by))
    text, k = re.subn(r'\b\d+(?= results in the last week of 2026)', str(v['results']), text)
    need(k >= 4, 'title, link preview and headline counts not found')
    text, k = re.subn(r'(?<=eoy26/preview-)\d+(?=\.jpg")', str(v['results']), text)  # a new address per count, because apps cache the old picture
    need(k == 2, 'og:image and twitter:image with a versioned address not found')
    text, k = re.subn(r'(?<=25 to )\d+(?= December 2026)', str(v['day']), text)
    need(k == 1, 'dates in the page description not found')
    text = re.sub(r'data-through="[^"]*"', f'data-through="{d["scope"]["through"]}"', text)
    used = set()

    def put(m):
        used.add(m[2])
        need(m[2] in v, f'unknown stamp {m[2]}')
        return f'{m[1]}{v.get(m[2], "")}{m[3]}'
    text = re.sub(r'(<(?:b|span) data-n="(\w+)">)[^<]*(</(?:b|span)>)', put, text)
    need({'results', 'fresh', 'clock'} <= used, 'count stamps are missing from the page')
    return text


def readme(text, d):
    S, P = d['scope'], d['since_previous']
    body = (f'December 25, 00:00 CT through {local(S["through"], "%B %d, %H:%M CT")} ({S["through"]}). {S["curated_count"]} curated entries ({S["merged_curated_count"]} merged, {S["open_curated_count"]} open); '
            f'{S["last_24h_new_count"]} first posted in the latest 24 hours. Since the previous snapshot: {len(P["new_entry_ids"])} new research PRs, {len(P["older_newly_curated_entry_ids"])} older entries newly curated and {len(P["updated_entry_ids"])} existing entries updated. '
            f'{len(d["record_register"])} named record-comparison rows, not {len(d["record_register"])} independently confirmed world records.\n')
    return between(re.sub(r'(?<=explains all )\d+(?= entries)', str(S['curated_count']), text), 'snapshot', body)


def render(d, was):
    """Return {path: text} for every derived file."""
    by = derive(d)
    out = {CANON: json.dumps(d, indent=2, ensure_ascii=False) + '\n',
           DATA / 'breakthrough-catalogue-updated.csv': table(d['entries']),
           DATA / 'breakthrough-record-register.csv': table(d['record_register'])}
    for name, text in markdown(d, by).items():
        out[DATA / name] = text
    site = site_entries(d, json.loads(was[DOCS / 'data/entries.json']))
    out[DOCS / 'data/entries.json'] = '[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False) for e in site) + '\n]\n'
    out[DOCS / 'index.html'] = page(was[DOCS / 'index.html'], d, by, site)
    public_copy(out[DOCS / 'index.html'], site, json.loads((DOCS / 'data/primers.json').read_text(encoding='utf-8')))
    out[ROOT / 'README.md'] = readme(was[ROOT / 'README.md'], d)
    return out


def main():
    check = '--check' in sys.argv[1:]
    was = {p: p.read_text(encoding='utf-8') for p in [CANON, *DATA.glob('*.md'), *DATA.glob('*.csv'), DOCS / 'data/entries.json', DOCS / 'index.html', ROOT / 'README.md']}
    out = render(json.loads(was[CANON]), was)
    if problems:
        sys.exit('Not written:\n  ' + '\n  '.join(problems))
    stale = [p for p, text in out.items() if was.get(p) != text]
    picture = DOCS / f'preview-{json.loads(out[CANON])["scope"]["curated_count"]}.jpg'
    if not picture.exists():
        print(f'missing: {picture.relative_to(ROOT)}, run node tools/preview.js')
    if check:
        for p in stale:
            print('stale:', p.relative_to(ROOT))
        sys.exit(1 if stale or not picture.exists() else print(f'{len(out)} derived files are in step with the catalogue'))
    for p in stale:
        p.write_text(out[p], encoding='utf-8')
        print('wrote', p.relative_to(ROOT))


if __name__ == '__main__':
    main()
