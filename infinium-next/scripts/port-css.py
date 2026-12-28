"""Usage (from the infinium-next folder; needs: pip install beautifulsoup4 tinycss2):

    python scripts/port-css.py seo app/components/packages/pks-seo.css ../../existing-website
    python scripts/port-css.py smo app/components/packages/pks-smo.css ../../existing-website
    python scripts/port-css.py web app/components/packages/pkw.css ../../existing-website

The original folder is only read, never written.
"""
"""Port original page CSS into a scoped stylesheet.
 - every class token is prefixed (pks- / pkw-) so it can't collide with Tailwind utilities (.grid, .container ...)
 - :root/body/* map to the wrapper class .<p>page ; html rules are dropped
 - rules are kept in original cascade order, @media blocks preserved."""
import re, sys, tinycss2
from bs4 import BeautifulSoup

DYN={'open','visible','show','active'}

def used_classes(main):
    s=set(main.get('class',[]))
    for el in main.find_all(True):
        for c in el.get('class',[]): s.add(c)
    return s

def prefix_selector(sel, p, wrapper):
    out=[]
    for part in [x.strip() for x in re.split(r',(?![^()]*\))', sel) if x.strip()]:
        if re.match(r'^html\b', part): continue
        masks=[]
        def mask(m): masks.append(m.group(0)); return '\x00%d\x00' % (len(masks)-1)
        part = re.sub(r'\[[^\]]*\]', mask, part)
        part = re.sub(r'\.(-?[_a-zA-Z][\w-]*)', lambda m: '.%s%s' % (p, m.group(1)), part)
        part = re.sub(r'\x00(\d+)\x00', lambda m: masks[int(m.group(1))], part)
        scope = ':where(%s)' % wrapper
        if part.startswith('#packages-page'):
            pass  # keep the original id selector (same specificity as the original cascade)
        elif part.startswith(':root') or part=='body' or part.startswith(('body ','body.',':root ')):
            part = scope + (part[5:] if part.startswith(':root') else part[4:])
        else:
            part = scope + ' ' + part
        out.append(part)
    return ','.join(out)

def classes_in(sel):
    return set(re.findall(r'\.(-?[_a-zA-Z][\w-]*)', sel))

IMPORTANT={}

def process(rules, p, keep, wrapper, depth=0, ctx=''):
    out=[]
    for r in rules:
        if r.type=='qualified-rule':
            sel=tinycss2.serialize(r.prelude).strip()
            parts=[x.strip() for x in re.split(r',(?![^()]*\))', sel) if x.strip()]
            parts=[x for x in parts if keep(x)]
            if not parts: continue
            new=prefix_selector(','.join(parts),p,wrapper)
            if not new: continue
            decls=tinycss2.parse_declaration_list(r.content, skip_whitespace=True, skip_comments=True)
            key=(ctx,new); seen=IMPORTANT.setdefault(key,set()); kept=[]
            for d in decls:
                if d.type!='declaration': continue
                if not d.important and d.lower_name in seen: continue   # an earlier !important declaration always wins
                if d.important: seen.add(d.lower_name)
                kept.append(d.serialize()+';')
            if not kept: continue
            out.append(new+'{'+''.join(kept).rstrip(';')+'}')
        elif r.type=='at-rule':
            name=r.lower_at_keyword
            if name=='media':
                inner=tinycss2.parse_rule_list(r.content, skip_whitespace=True, skip_comments=True)
                body=process(inner,p,keep,wrapper,depth+1,tinycss2.serialize(r.prelude))
                if body: out.append('@media'+tinycss2.serialize(r.prelude)+'{'+''.join(body)+'}')
            elif name in ('keyframes',):
                pass
    return out

def run(html_path, p, wrapper, style_filter, class_filter_main=True, extra_keep=(), drop_bc=True):
    soup=BeautifulSoup(open(html_path,encoding='utf8').read(),'html.parser')
    main=soup.find('main'); used=used_classes(main)|set(extra_keep)
    tags={e.name for e in main.find_all(True)}|{'main','body'}
    ids={e.get('id') for e in main.find_all(True) if e.get('id')}|{main.get('id')}
    def keep(sel):
        cl=classes_in(sel)
        core=re.sub(r'\[[^\]]*\]|\([^)]*\)|::?[\w-]+','',sel)
        for t in re.findall(r'(?<![\w\-.#])([a-zA-Z][a-zA-Z0-9]*)',core):
            if t not in tags and t not in ('root',): return False
        for i in re.findall(r'#([\w-]+)',core):
            if i not in ids: return False
        if drop_bc and ('inf-page-breadcrumb' in sel or 'inf-breadcrumb' in sel): return False
        if sel.startswith(('header','footer','nav','.site','.nav','.menu','.logo')): return False
        if cl: return all(c in used or c in DYN for c in cl)
        if sel.startswith('#'): return True
        # element-only / base selectors (tags already validated against <main> above)
        return not re.match(r'^(html|header|footer)\b',sel)
    css=[]
    import os
    base=os.path.dirname(html_path)
    sources=[]
    for node in soup.find_all(['style','link']):
        if node.name=='style': sources.append(node.get_text())
        elif 'stylesheet' in (node.get('rel') or []) and (node.get('href') or '').startswith('assets/'):
            sources.append(open(os.path.join(base,node['href']),encoding='utf8').read())
    for i,t in enumerate(sources):
        if not style_filter(i,t): continue
        rules=tinycss2.parse_stylesheet(t, skip_whitespace=True, skip_comments=True)
        css+=process(rules,p,keep,wrapper)
    return '\n'.join(css)

PRELUDE = """
/* Restores browser default styling that Tailwind's reset removes, so the original page design renders identically. */
%(w)s{line-height:normal;-webkit-text-size-adjust:100%%}
%(w)s h1,%(w)s h2,%(w)s h3,%(w)s h4,%(w)s h5,%(w)s h6{font-weight:700}
%(w)s h1{font-size:2em;margin-block:.67em}
%(w)s h2{font-size:1.5em;margin-block:.83em}
%(w)s h3{font-size:1.17em;margin-block:1em}
%(w)s h4{font-size:1em;margin-block:1.33em}
%(w)s p,%(w)s ul,%(w)s ol,%(w)s blockquote{margin-block:1em}
%(w)s ul,%(w)s ol{padding-inline-start:40px;list-style:revert}
%(w)s blockquote{margin-inline:40px}
%(w)s address{font-style:italic}
%(w)s strong,%(w)s b{font-weight:700}
%(w)s em{font-style:italic}
%(w)s summary{display:list-item}
%(w)s button{cursor:default}
%(w)s table{border-spacing:2px}
%(w)s th{font-weight:700;text-align:center}
%(w)s svg{display:inline;vertical-align:baseline}
%(w)s input,%(w)s textarea,%(w)s select{border:2px inset;padding:1px 2px}
%(w)s button{padding:1px 6px;border:2px outset buttonborder}
%(w)s details>summary{cursor:pointer}
"""
if __name__=='__main__':
    which=sys.argv[1]; out=sys.argv[2]
    SRC=(sys.argv[3] if len(sys.argv)>3 else '../../existing-website').rstrip('/\\')+'/'
    if which=='seo':  w='.pks-w-seo'; css=run(SRC+'seo-packages.html','pks-',w,lambda i,t:True)
    elif which=='smo': w='.pks-w-smo'; css=run(SRC+'smo-packages.html','pks-',w,lambda i,t:True)
    else:
        w='.pkw-w'; css=run(SRC+'website-development-packages.html','pkw-',w,lambda i,t:True,extra_keep=['back-top','visible'],drop_bc=False)
        css=re.sub(r'(?m)^(.*?pkw-reveal.*?)\{', lambda m: m.group(1).replace(':where(.pkw-w) .pkw-reveal','.pkw-w.pkw-js .pkw-reveal')+'{', css)
    hdr='/* Generated by tools/port_css.py from the original page CSS (cascade order preserved). Do not edit by hand. */\n'
    css=re.sub(r'(?<![\w-])background-clip;','',css)  # invalid declaration in the original (ignored by browsers)
    open(out,'w').write(hdr+PRELUDE%{'w':':where(%s)' % w}+css+'\n')
