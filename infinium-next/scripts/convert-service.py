#!/usr/bin/env python3
"""Usage (run from the infinium-next folder; needs: pip install beautifulsoup4):

    python scripts/convert-service.py ../../existing-website app/data/services seo-packages

Arguments: <folder with original .html files> <output folder> <page slug(s) without .html>.
The original folder is only read, never written.

Convert original service HTML (existing-website/*.html) into app/data/services/<slug>.ts
using the same ServicePage model as the already-migrated pages. Read-only on the source."""
import re, sys, json, html as H
from bs4 import BeautifulSoup, NavigableString

SRC = sys.argv[1]; OUT = sys.argv[2]; slugs = sys.argv[3:]

def txt(el):
    return re.sub(r'\s+', ' ', el.get_text(' ', strip=False)).strip() if el else ''
def clean(el):
    # text of element ignoring aria-hidden spans (the "+" in FAQ summary)
    el = BeautifulSoup(str(el), 'html.parser')
    for s in el.select('[aria-hidden="true"]'):
        if re.fullmatch(r'\s*[+]\s*', s.get_text()): s.decompose()
    return re.sub(r'\s+', ' ', el.get_text('', strip=False)).strip()
def href(h):
    h = h.strip()
    if h.startswith(('http', 'mailto:', 'tel:', '#')): return h
    if h.startswith('index.html'): return '/' + h[len('index.html'):]
    m = re.match(r'^([a-z0-9-]+)\.html(#.*)?$', h)
    if m: return '/' + m.group(1) + (m.group(2) or '')
    return h
def link(a, primary=None):
    d = {'label': clean(a), 'href': href(a['href'])}
    if primary is not None: d['primary'] = primary
    return d

def sub_title(h2):  # h2 may hold <span class=gradient>
    return clean(h2)

def convert(slug):
    s = open(f'{SRC}/{slug}.html', encoding='utf8').read()
    soup = BeautifulSoup(s, 'html.parser')
    title = H.unescape(soup.title.string)
    metaTitle = re.sub(r'\s*\|\s*Infinium Solution\s*$', '', title)
    desc = soup.find('meta', attrs={'name': 'description'})['content']
    main = soup.find('main')
    # breadcrumb
    bc = main.select_one('.inf-page-breadcrumb-inner')
    crumbs = [a for a in bc.find_all(['a', 'span']) if a.name == 'a' or a.get('aria-current')]
    name = clean(bc.find(attrs={'aria-current': 'page'}))
    parent = None
    links = [a for a in bc.find_all('a')][1:]   # skip Home
    if links:
        p = links[0]
        parent = {'label': clean(p), 'href': href(p['href'])}
    # hero
    hs = main.select_one('section.ecommerce-hero')
    h1 = hs.find('h1')
    em = h1.find('em')
    subtitle = clean(em) if em else ''
    lead = hs.select_one('.inf-service-lead')
    if lead and not subtitle: subtitle = clean(lead)
    if em: em.extract()
    h1title = clean(h1)
    hero = {
        'eyebrow': clean(hs.select_one('.eyebrow')),
        'title': h1title,
        'subtitle': subtitle,
        'description': clean(hs.select_one('.hero-sub')),
        'actions': [link(a, 'primary' in a.get('class', [])) for a in hs.select('.hero-actions a')],
        'pills': [clean(p) for p in hs.select('.commerce-hero-pills span')],
    }
    sections = []
    contact = None
    for sec in main.find_all('section', recursive=False):
        cls = sec.get('class', [])
        if 'ecommerce-hero' in cls: continue
        if 'cta' in cls:
            c = sec.select_one('.cta-grid > div')
            h2 = c.find('h2')
            contact = {'kind': 'consultation', 'eyebrow': clean(c.select_one('.eyebrow')),
                       'title': clean(h2), 'text': clean(c.find('p', recursive=False))}
            continue
        tone = 'light' if 'section-light' in cls else 'dark'
        cont = sec.find('div', class_='container')
        intro = cont.select_one(':scope > .section-intro')
        sd = {'id': sec.get('id', ''), 'tone': tone,
              'eyebrow': clean(intro.select_one('.eyebrow')),
              'title': clean(intro.find('h2')),
              'intro': clean(intro.find('p', recursive=False)) if intro.find('p', recursive=False) else '',
              'blocks': []}
        for el in cont.find_all(recursive=False):
            if el is intro: continue
            c = el.get('class', [])
            if 'commerce-split' in c:
                f = el.select_one('.commerce-feature'); cp = el.select_one('.commerce-copy')
                feat = {'icon': clean(f.select_one('.commerce-icon')) if f.select_one('.commerce-icon') else '',
                        'title': clean(f.find('h3')), 'text': clean(f.find('p'))}
                a = cp.select_one('a.commerce-text-link')
                copy = {'title': clean(cp.find('h3')), 'paras': [clean(p) for p in cp.find_all('p', recursive=False)]}
                if a: copy['link'] = link(a)
                sd['blocks'].append({'t': 'split', 'feature': feat, 'copy': copy})
            elif 'commerce-grid' in c:
                kids = el.find_all(['article', 'a'], recursive=False)
                if kids and kids[0].name == 'a':   # linked cards (AI hub)
                    sd['blocks'].append({'t': 'linkcards', 'items': [
                        {'title': clean(k.find('h3')), 'text': clean(k.find('p')),
                         'href': href(k['href']), 'cta': clean(k.find('span'))} for k in kids]})
                elif kids and kids[0].select_one('.commerce-card-num'):
                    sd['blocks'].append({'t': 'cards', 'v': 'numbered', 'items': [
                        {'num': clean(k.select_one('.commerce-card-num')),
                         'icon': clean(k.select_one('.commerce-card-icon')),
                         'title': clean(k.find('h3')), 'text': clean(k.find('p'))} for k in kids]})
                else:
                    sd['blocks'].append({'t': 'cards', 'v': 'labelled', 'items': [
                        {'label': '', 'title': clean(k.find('h3')), 'text': clean(k.find('p'))} for k in kids]})
            elif 'commerce-platform-grid' in c:
                sd['blocks'].append({'t': 'cards', 'v': 'labelled', 'items': [
                    {'label': clean(k.find('span')) if k.find('span') else '',
                     'title': clean(k.find('h3')), 'text': clean(k.find('p'))}
                    for k in el.find_all('article', recursive=False)]})
            elif 'commerce-process' in c:
                sd['blocks'].append({'t': 'steps', 'items': [
                    {'num': clean(k.find('span')) if k.find('span') else '',
                     'title': clean(k.find('h3')), 'text': clean(k.find('p'))}
                    for k in el.find_all('div', recursive=False)]})
            elif 'commerce-faqs' in c:
                sd['blocks'].append({'t': 'faqs', 'items': [
                    {'q': clean(d.find('summary')), 'a': clean(d.find('p'))} for d in el.find_all('details', recursive=False)]})
            elif el.name == 'h3' and 'inf-ai-group-title' in c:
                nxt = el.find_next_sibling()
                if nxt and 'inf-ai-related' in nxt.get('class', []):
                    sd['blocks'].append({'t': 'related', 'title': clean(el),
                                         'items': [link(a) for a in nxt.find_all('a')]})
                else:
                    sd['blocks'].append({'t': 'heading', 'text': clean(el)})
                    # heading followed by grid is handled by the grid branch
            elif 'market-plan-grid' in c:
                items=[]
                for k in el.find_all('article', recursive=False):
                    a=k.find('a'); ps=k.find_all('p', recursive=False)
                    pr=k.select_one('.market-price'); small=pr.find('small')
                    note=clean(small); small.extract()
                    items.append({'name': clean(k.select_one('.eyebrow')), 'title': clean(k.find('h3')),
                                  'sku': clean(k.select_one('.market-sku')),
                                  'text': clean([x for x in ps if 'market-sku' not in x.get('class',[])][0]),
                                  'price': clean(pr), 'priceNote': note, 'cta': link(a, True)})
                sd['blocks'].append({'t': 'plans', 'items': items})
            elif 'market-table-help' in c:
                continue
            elif 'market-comparison-wrap' in c:
                t=el.find('table'); help_=sd_help = el.find_previous_sibling(class_='market-table-help')
                tf=t.find('tfoot').find('tr')
                sd['blocks'].append({'t':'table','label': el['aria-label'],
                    'help': clean(help_) if help_ else '', 'caption': clean(t.find('caption')),
                    'columns': [clean(x) for x in t.find('thead').find_all('th')],
                    'rows': [{'label': clean(r.find('th')), 'cells': [clean(d) for d in r.find_all('td')]} for r in t.find('tbody').find_all('tr')],
                    'footer': {'label': clean(tf.find('th')), 'links': [link(a, True) for a in tf.find_all('a')]}})
            elif 'inf-ai-related' in c:
                continue
            elif 'hero-actions' in c:
                sd['blocks'].append({'t': 'links', 'items': [link(a, 'primary' in a.get('class', [])) for a in el.find_all('a')]})
            elif el.name == 'p' and el.find('a'):
                sd['blocks'].append({'t': 'links', 'items': [link(a) for a in el.find_all('a')]})
            else:
                raise SystemExit(f'{slug}: unhandled element in #{sd["id"]}: {el.name}.{c}')
        sections.append(sd)
    return {'slug': slug, 'name': name, 'parent': parent, 'metaTitle': metaTitle,
            'metaDescription': desc, 'hero': hero, 'sections': sections, 'contact': contact}

for slug in slugs:
    d = convert(slug)
    if d['parent'] is None or d['parent']['href'] in ('/services',): d.pop('parent')
    body = json.dumps(d, indent=2, ensure_ascii=False)
    open(f'{OUT}/{slug}.ts', 'w', encoding='utf8').write(
        f'/* Generated from the original Infinium website (existing-website/{slug}.html). Text is unchanged. */\n'
        f'import type {{ ServicePage }} from "./types";\n\nexport const page: ServicePage = {body};\n')
    print('ok', slug)
