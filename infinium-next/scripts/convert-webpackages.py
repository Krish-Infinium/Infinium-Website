"""Usage (from the infinium-next folder; needs: pip install beautifulsoup4):

    python scripts/convert-webpackages.py ../../existing-website app/data/packages

The original folder is only read, never written.
"""
import re, sys, json, html as H
from bs4 import BeautifulSoup
SRC, OUT = sys.argv[1], sys.argv[2]
def t(el):
    if el is None: return ''
    e = BeautifulSoup(str(el), 'html.parser')
    for br in e.find_all('br'): br.replace_with('\n')
    return re.sub(r'[ \t\r\f\v]*\n[ \t\r\f\v]*', '\n', re.sub(r'[ \t\r\f\v]+', ' ', e.get_text(''))).strip()
def href(h):
    if h.startswith(('http','mailto:','tel:','#')): return h
    if h.startswith('index.html'): return '/' + h[len('index.html'):]
    m = re.match(r'^([a-z0-9-]+)\.html(#.*)?$', h)
    return '/' + m.group(1) + (m.group(2) or '') if m else h
slug = 'website-development-packages'
soup = BeautifulSoup(open(f'{SRC}/{slug}.html', encoding='utf8').read(), 'html.parser')
title = H.unescape(soup.title.string)
main = soup.find('main'); secs = main.find_all('section', recursive=False)
d = {'slug': slug, 'metaTitle': re.sub(r'\s*\|\s*Infinium Solution\s*$', '', title),
     'metaDescription': soup.find('meta', attrs={'name': 'description'})['content']}
hs = secs[0]; h1 = hs.find('h1'); em = h1.find('em'); accent = t(em); em.extract()
crumb = hs.select_one('.v35-crumb')
d['name'] = t(crumb.find_all('span')[-1])
d['hero'] = {'pill': t(hs.select_one('.v35-pill')).replace('●', '').strip(), 'eyebrow': t(hs.select_one('.eyebrow')),
    'title': t(h1), 'accent': accent, 'description': t(hs.select_one('.v35-hero-copy > p')),
    'actions': [{'label': t(a), 'href': href(a['href']), 'secondary': 'secondary' in a['class']} for a in hs.select('.actions a')]}
def head(sec):
    h = sec.select_one('.section-head')
    return {'eyebrow': t(h.select_one('.eyebrow')), 'title': t(h.find('h2')), 'intro': t(h.find('p'))}
d['packageSections'] = []
for sid in ('informational', 'ecommerce'):
    sec = main.find(id=sid); cards = []
    for a in sec.select('.grid > article'):
        pop = a.select_one('.popular')
        cards.append({'pill': t(a.select_one('.pill')), **({'popular': t(pop)} if pop else {}), 'featured': 'featured' in a['class'],
            'title': t(a.find('h3')), 'desc': t(a.select_one('.card-desc')), 'price': t(a.select_one('.price')),
            'priceNote': t(a.select_one('.price-note')),
            'cta': {'label': t(a.select_one('.card-cta').find(string=True, recursive=False)), 'arrow': t(a.select_one('.card-cta span')), 'href': href(a.select_one('.card-cta')['href'])},
            'includedTitle': t(a.find('h4')), 'items': [t(li) for li in a.find_all('li')],
            'meta': [{'label': t(b), 'value': t(b.find_next_sibling('span'))} for b in a.select('.card-meta b')]})
    d['packageSections'].append({'id': sid, 'tone': 'light' if 'light' in sec['class'] else 'dark', **head(sec), 'cards': cards})
sec = main.find(id='technologies'); n = sec.select_one('.notice')
d['tech'] = {'id': 'technologies', **head(sec), 'items': [{'name': t(x.find('strong')), 'text': t(x.find('p'))} for x in sec.select('.tech')],
    'notice': {'label': t(n.find('strong')), 'text': t(n).replace(t(n.find('strong')), '', 1).strip()}}
sec = main.find(id='work'); ch = sec.select_one('.case-head'); cases = []
for a in sec.select('.case-list > article'):
    br = a.select_one('.portfolio-brand'); sp = br.find('span'); sub = t(sp); hasbr = br.find('br') is not None; sp.extract()
    for b in br.find_all('br'): b.extract()
    cm = a.select_one('.case-meta'); right = cm.find_all(['span', 'a'], recursive=False)[1]
    cases.append({'key': [c for c in a['class'] if c.startswith('portfolio-') and c != 'portfolio-expandable'][0].replace('portfolio-', ''),
        'index': t(a.select_one('.portfolio-index')), 'brand': {'main': t(br), 'sub': sub, 'br': hasbr},
        'tag': t(a.select_one('.case-copy > .tag')), 'title': t(a.find('h3')), 'support': t(a.select_one('.portfolio-support')),
        'tech': [t(x) for x in a.select('.portfolio-tech span')], 'expandLabel': t(a.select_one('.portfolio-expand').find(string=True, recursive=False)),
        'detailTitle': t(a.select_one('.portfolio-detail-title')),
        'details': [{'title': t(i.find('strong')), 'text': t(i.find('span'))} for i in a.select('.portfolio-detail-item')],
        'metaLeft': t(cm.find('span')), 'metaRight': ({'label': t(right), 'href': right['href']} if right.name == 'a' else {'label': t(right)})})
ctl = sec.select_one('.portfolio-slider-controls')
d['portfolio'] = {'id': 'work', 'eyebrow': t(ch.select_one('.eyebrow')), 'title': t(ch.find('h2')), 'intro': t(ch.find('p')),
    'controlsLabel': ctl['aria-label'], 'prevLabel': ctl.select_one('.portfolio-prev')['aria-label'], 'nextLabel': ctl.select_one('.portfolio-next')['aria-label'], 'cases': cases}
sec = main.find(id='support')
d['support'] = {'id': 'support', **head(sec), 'items': [{'title': t(x.find('b')), 'text': t(x.find('p'))} for x in sec.select('.support')]}
sec = [s for s in secs if 'feedback' in s['class']][0]; fc = sec.select_one('.feedback-copy')
items = []
for a in sec.select('.feedback-card'):
    ln = a.select_one('.person a'); sp = a.select_one('.person span')
    items.append({'quote': t(a.find('p')), 'name': t(a.select_one('.person b')), 'place': t(sp.find(string=True, recursive=False)).rstrip(' ·').strip(),
                  'linkLabel': t(ln), 'url': ln['href']})
d['feedback'] = {'eyebrow': t(fc.select_one('.eyebrow')), 'title': t(fc.find('h2')), 'intro': t(fc.find('p')),
    'cta': {'label': t(fc.find('a')), 'href': href(fc.find('a')['href'])}, 'hint': t(sec.select_one('.mobile-carousel-hint')), 'items': items}
sec = [s for s in secs if 'faq' in s['class']][0]; fq = sec.select_one('.faq-copy')
d['faq'] = {'eyebrow': t(fq.select_one('.eyebrow')), 'title': t(fq.find('h2')), 'intro': t(fq.find('p')),
    'cta': {'label': t(fq.find('a')), 'originalHref': fq.find('a')['href'], 'href': '#contact'},
    'items': [{'q': t(i.select_one('.faq-q').find(string=True, recursive=False)), 'a': t(i.select_one('.faq-a'))} for i in sec.select('.faq-item')]}
sec = main.find(id='contact'); cc = sec.select_one('.v40-contact-copy'); ad = cc.find('address'); form = sec.find('form')
opts = []
for ch_ in form.find('select').find_all(recursive=False):
    if ch_.name == 'optgroup': opts.append({'group': ch_['label'], 'options': [{'label': t(o), 'value': o.get('value', t(o))} for o in ch_.find_all('option')]})
    else: opts.append({'label': t(ch_), 'value': ch_.get('value', '')})
li = ad.select_one('.consultation-linkedin')
d['contact'] = {'id': 'contact', 'eyebrow': t(cc.select_one('.eyebrow')), 'title': t(cc.find('h2').find(string=True, recursive=False)), 'accent': t(cc.find('h2').find('span')),
    'text': t(cc.find('p', recursive=False)),
    'person': {'name': t(ad.find('strong')), 'role': t(ad.select_one('.consultation-role')), 'email': t(ad.select('.consultation-links a')[0]), 'phoneLabel': t(ad.select('.consultation-links a')[1]),
               'phoneHref': ad.select('.consultation-links a')[1]['href'], 'linkedinLabel': t(li.find(string=True, recursive=False)).strip(), 'linkedin': li['href']},
    'form': {'serviceOptions': opts, 'submitLabel': t(form.find('button')), 'disclaimer': t(form.select_one('.v40-form-disclaimer')),
             'fields': [{'name': e.get('name'), 'label': e.get('aria-label'), 'placeholder': e.get('placeholder'), 'type': e.get('type', 'text'), 'required': e.has_attr('required'), 'autocomplete': e.get('autocomplete')} for e in form.find_all(['input', 'textarea']) ]}}
open(f'{OUT}/{slug}.ts', 'w', encoding='utf8').write(
    f'/* Generated from the original Infinium website (existing-website/{slug}.html). Text is unchanged. */\n'
    f'import type {{ WebPackagesPage }} from "./types";\n\nexport const page: WebPackagesPage = {json.dumps(d, indent=2, ensure_ascii=False)};\n')
print('ok')
