"""Usage (from the infinium-next folder; needs: pip install beautifulsoup4):

    python scripts/convert-packages.py ../../existing-website app/data/packages seo-packages smo-packages

The original folder is only read, never written.
"""
"""Convert seo-packages.html / smo-packages.html (read-only) into typed data for PackagesLayout."""
import re, sys, json, html as H
from bs4 import BeautifulSoup
SRC, OUT = sys.argv[1], sys.argv[2]

def t(el):  # normalized text (br -> \n)
    if el is None: return ''
    e = BeautifulSoup(str(el), 'html.parser')
    for br in e.find_all('br'): br.replace_with('\n')
    s = e.get_text('')
    return re.sub(r'[ \t\r\f\v]*\n[ \t\r\f\v]*', '\n', re.sub(r'[ \t\r\f\v]+', ' ', s)).strip()
def href(h):
    if h.startswith(('http','mailto:','tel:','#')): return h
    m = re.match(r'^([a-z0-9-]+)\.html(#.*)?$', h)
    if m: return '/' + m.group(1) + (m.group(2) or '')
    if h.startswith('index.html'): return '/' + h[len('index.html'):]
    return h
def link(a, primary=None):
    d = {'label': t(a), 'href': href(a['href'])}
    if primary is not None: d['primary'] = primary
    return d

def convert(slug):
    soup = BeautifulSoup(open(f'{SRC}/{slug}.html', encoding='utf8').read(), 'html.parser')
    title = H.unescape(soup.title.string)
    d = {'slug': slug,
         'name': t(soup.select_one('.inf-page-breadcrumb [aria-current]')),
         'metaTitle': re.sub(r'\s*\|\s*Infinium Solution\s*$', '', title),
         'metaDescription': soup.find('meta', attrs={'name': 'description'})['content']}
    main = soup.find('main')
    hs = main.select_one('section.seo-hero')
    h1 = hs.find('h1'); acc = h1.find('span', class_='gradient')
    accent = t(acc); acc.extract()
    dash = hs.select_one('.seo-dashboard')
    rows = dash.select('.bar-row, .social-row')
    d['hero'] = {
        'variant': 'smo' if 'smo-hero' in hs['class'] else 'seo',
        'eyebrow': t(hs.select_one('.eyebrow')), 'title': t(h1), 'accent': accent,
        'description': t(hs.select_one('.container > div > p')),
        'actions': [link(a, 'primary' in a['class']) for a in hs.select('.seo-actions a')],
        'note': t(hs.select_one('.seo-note')),
        'dashboard': {
            'headLeft': t(dash.select('.dashboard-head span')[0]), 'headRight': t(dash.select('.dashboard-head span')[1]),
            'score': t(dash.select_one('.dashboard-score strong')), 'scoreLabel': t(dash.select_one('.dashboard-score span')),
            'barStyle': 'social' if rows[0]['class'] == ['social-row'] else 'bar',
            'bars': [{'label': t(r.find('span')), 'value': int(re.search(r'width:(\d+)%', r.find('i')['style']).group(1)),
                      'display': t(r.find('b'))} for r in rows]}}
    secs = []
    for sec in main.find_all('section', recursive=False):
        cls = sec['class']
        if 'seo-hero' in cls: continue
        if 'seo-final' in cls:
            cp = sec.select_one('.cta-panel')
            d['final'] = {'id': sec['id'], 'eyebrow': t(cp.select_one('.eyebrow')), 'title': t(cp.find('h2')),
                          'text': t(cp.find('p')), 'cta': link(cp.find('a'), True)}
            continue
        c = sec.find('div', class_='container'); intro = c.select_one(':scope > .section-intro')
        s = {'tone': 'light' if 'section-light' in cls else 'dark'}
        if sec.get('id'): s['id'] = sec['id']
        if 'tool-section' in cls: s['variant'] = 'tools'
        s.update({'eyebrow': t(intro.select_one('.eyebrow')), 'title': t(intro.find('h2')), 'intro': t(intro.find('p', recursive=False))})
        body = [e for e in c.find_all(recursive=False) if e is not intro]
        blocks = []
        for e in body:
            k = e['class'][0] if e.get('class') else e.name
            if k == 'package-grid':
                items = []
                for a in e.find_all('article', recursive=False):
                    badge = a.select_one('.package-badge')
                    pr = a.select_one('.package-price'); small = pr.find('small'); unit = t(small); small.extract()
                    items.append({**({'badge': t(badge)} if badge else {}), 'featured': 'featured' in a['class'],
                        'name': t(a.select_one('.package-name')), 'title': t(a.find('h3')),
                        'price': t(pr), 'priceUnit': unit, 'text': t(a.find('p', recursive=False)),
                        'cta': link(a.select_one('a.package-cta'), True),
                        'groups': [{'title': t(g.find('h4')), 'items': [t(li) for li in g.find_all('li')]} for g in a.select('.feature-group')],
                        'foot': t(a.select_one('.package-foot'))})
                blocks.append({'t': 'packages', 'items': items})
            elif k == 'scope-grid':
                blocks.append({'t': 'scope', 'items': [{'no': t(a.select_one('.scope-no')), 'title': t(a.find('h3')), 'text': t(a.find('p'))} for a in e.find_all('article', recursive=False)]})
            elif k == 'comparison-wrap':
                tb = e.find('table')
                blocks.append({'t': 'comparison', 'columns': [t(x) for x in tb.find('thead').find_all('th')],
                    'rows': [[{'text': t(td), **({'best': True} if 'best' in td.get('class', []) else {}), **({'yes': True} if 'yes' in td.get('class', []) else {})} for td in r.find_all('td')] for r in tb.find('tbody').find_all('tr')]})
            elif k == 'platform-grid':
                blocks.append({'t': 'platforms', 'items': [{'icon': t(a.select_one('.platform-icon')), 'title': t(a.find('h3')), 'text': t(a.find('p'))} for a in e.find_all('article', recursive=False)]})
            elif k == 'content-mix':
                blocks.append({'t': 'mix', 'items': [{'title': t(a.find('h3')), 'text': t(a.find('p')), 'tags': [t(x) for x in a.select('.mix-list span')]} for a in e.find_all('article', recursive=False)]})
            elif k == 'tool-grid':
                blocks.append({'t': 'tools', 'items': [t(x) for x in e.select('.tool-pill')]})
            elif k == 'tool-note':
                blocks[-1]['note'] = t(e)
            elif k == 'workflow':
                blocks.append({'t': 'workflow', 'items': [{'n': t(a.select_one('.n')), 'title': t(a.find('h3')), 'text': t(a.find('p'))} for a in e.find_all('article', recursive=False)]})
            elif k == 'slider-controls':
                ctl = e.find_all('button')
                blocks.append({'t': 'controls', 'slider': ctl[0]['data-slider'], 'prev': ctl[0]['aria-label'], 'next': ctl[1]['aria-label']})
            elif k == 'related-slider':
                blocks[-1].update({'t': 'related', 'items': [{'visual': next((x for x in a.select_one('.related-visual')['class'] if x != 'related-visual'), ''),
                    'brand': t(a.select_one('.related-visual strong')), 'tag': t(a.select_one('.tag')), 'title': t(a.find('h3')), 'text': t(a.select_one('.related-copy p'))} for a in e.find_all('article', recursive=False)]})
            elif k == 'testimonial-slider':
                blocks[-1].update({'t': 'testimonials', 'items': [{'stars': t(a.select_one('.stars')), 'quote': t(a.find('blockquote')),
                    'author': t(a.select_one('.testimonial-author strong')), 'meta': t(a.select_one('.testimonial-author span'))} for a in e.find_all('article', recursive=False)]})
            elif k == 'client-slider':
                blocks.append({'t': 'clients', 'slider': e['data-slider-track'], 'items': [t(x) for x in e.select('.client-card')]})
            elif k == 'faq-grid':
                blocks.append({'t': 'faq', 'items': [{'q': t(i.select_one('.faq-q').find(string=True, recursive=False)), 'a': t(i.select_one('.faq-a')), **({'open': True} if 'open' in i['class'] else {})} for i in e.select('.faq-item')]})
            else: raise SystemExit(f'{slug}: unhandled {k}')
        # slider controls merge: controls + track
        merged = []
        for b in blocks:
            if b['t'] == 'controls': merged.append(b); continue
            if merged and merged[-1]['t'] == 'controls' and b['t'] in ('related', 'testimonials'):
                c0 = merged.pop(); b['slider'] = c0['slider']; b['prev'] = c0['prev']; b['next'] = c0['next']
            merged.append(b)
        s['blocks'] = merged
        secs.append(s)
    d['sections'] = secs
    return d

for slug in sys.argv[3:]:
    d = convert(slug)
    open(f'{OUT}/{slug}.ts', 'w', encoding='utf8').write(
        f'/* Generated from the original Infinium website (existing-website/{slug}.html). Text is unchanged. */\n'
        f'import type {{ PackagesPage }} from "./types";\n\nexport const page: PackagesPage = {json.dumps(d, indent=2, ensure_ascii=False)};\n')
    print('ok', slug)
