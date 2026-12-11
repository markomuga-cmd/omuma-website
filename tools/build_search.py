#!/usr/bin/env python3
"""Rebuild search-index.json from the site's HTML pages. Run from the repo root after adding or editing a page."""
import glob, html, json, re, os

SKIP = {'404.html', 'search.html'}
def clean(s):
    s = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', s, flags=re.S)
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()

items = []
for f in sorted(glob.glob('*.html')):
    if f in SKIP or f.startswith('google'):
        continue
    h = open(f, encoding='utf-8').read()
    t = re.search(r'<title>(.*?)</title>', h, re.S)
    title = clean(t.group(1)) if t else f
    title = re.split(r'\s[|·]\s', title)[0]
    d = re.search(r'<meta name="description" content="([^"]*)"', h)
    desc = html.unescape(d.group(1)) if d else ''
    m = re.search(r'<main[^>]*>(.*?)</main>', h, re.S)
    main = m.group(1) if m else h
    # leave out the signup form and share bar text
    main = re.sub(r'<section[^>]*id="subscribe".*?</section>', ' ', main, flags=re.S)
    main = re.sub(r'<div class="share-bar".*?</div>', ' ', main, flags=re.S)
    heads = [clean(x) for x in re.findall(r'<h2[^>]*>(.*?)</h2>', main, re.S)]
    bd = re.search(r'<div class="body">(.*?)<p class="disclaimer"', main, re.S)
    if bd:
        sf = re.search(r'<p class="standfirst">(.*?)</p>', main, re.S)
        body = clean((sf.group(1) + ' ' if sf else '') + bd.group(1))[:12000]
    else:
        body = clean(main)[:12000]
    if f.startswith('guide-'):
        kind = 'Guide'
    elif f.startswith('article-'):
        kind = 'Insight'
    elif f.startswith('insights-') or f in ('news.html', 'guides.html'):
        kind = 'Hub'
    else:
        kind = 'Page'
    items.append({'u': f if f != 'index.html' else '/', 't': title, 'd': desc, 'k': kind, 'h': heads, 'b': body})

with open('search-index.json', 'w', encoding='utf-8') as fh:
    json.dump(items, fh, ensure_ascii=False, separators=(',', ':'))
print(len(items), 'pages indexed,', os.path.getsize('search-index.json') // 1024, 'KB')
