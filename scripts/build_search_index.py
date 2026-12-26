#!/usr/bin/env python3
"""Bangun data/search-index.json.gz untuk Pencarian Lintas Semua Rak di musearchive/perpustakaan.

Membaca isi semua rak dari pages/<id>.js (lewat scripts/extract_shelf_items.mjs):
  - Novel GL 52shuku (Rak 1-48 + Rak Novel GL Mirip)
  - Fanfic Caitlyn x Vi, Ei x Miko, Keqing x Ganyu (AO3); Homura x Madoka, Shizuru x Natsuki (FF.net)
  - Manga/Manhwa/Manhua Yuri/GL, Animasi Yuri/GL
  - Buku f15library, video YouTube (belajar, animasi), dashboard chart X, ensiklopedia pola trading
Item yang sama di beberapa rak digabung menjadi satu entri, dengan daftar semua rak tempatnya berada.
Setiap entri menyimpan kunci URL yang dinormalkan (AO3, FF.net, 52shuku, YouTube, AniList, X, ...)
supaya menempel tautan juga menemukan itemnya.

Pemakaian:  python3 scripts/build_search_index.py
Jalankan ulang setiap kali isi rak berubah.
"""
import json, gzip, os, re, sys, subprocess, collections, html
from urllib.parse import urlparse, parse_qs, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = os.path.join(ROOT, 'pages')
OUT = os.path.join(ROOT, 'data', 'search-index.json.gz')
CACHE = '/tmp/perp_shelf_items.json'
HOME = '825dff79-a912-40af-8098-0dafec576140'

# Data tambahan opsional: ID karya AO3 untuk fanfic Caitlyn/Vi yang di rak hanya punya tautan pencarian.
CAITVI_IDS = ['/workspace/caitvi-expand/curated.json', '/workspace/ao3-caitvi/catalog_full.json']


def full_ids():
    return sorted(f[:-3] for f in os.listdir(PAGES) if f.endswith('.js'))


IDS = full_ids()


def fid(prefix):
    m = [i for i in IDS if i.startswith(prefix)]
    if len(m) != 1:
        raise SystemExit('id tidak unik/tdk ada: %s %r' % (prefix, m))
    return m[0]


def load():
    subprocess.run(['node', os.path.join(ROOT, 'scripts', 'extract_shelf_items.mjs'), CACHE], check=True)
    return json.load(open(CACHE, encoding='utf-8'))


def clean(s):
    s = html.unescape(str(s or ''))
    return re.sub(r'\s+', ' ', s).strip()


def snippet(s, n=280):
    s = clean(s)
    if len(s) <= n:
        return s
    cut = s[:n]
    k = cut.rfind(' ')
    if k > n * 0.6:
        cut = cut[:k]
    return cut.rstrip(' ,;:.') + '…'


def tkey(s):
    s = clean(s).lower()
    s = re.sub(r'[\W_]+', ' ', s)
    return s.strip()


# ---------------------------------------------------------------- URL keys
def url_keys(u):
    """Kembalikan daftar kunci ternormalkan untuk sebuah URL."""
    if not u or not isinstance(u, str):
        return []
    s = u.strip()
    if not re.match(r'^[a-zA-Z][a-zA-Z0-9+.-]*://', s):
        if re.match(r'^(www\.|m\.)?[a-z0-9.-]+\.[a-z]{2,}/', s, re.I):
            s = 'https://' + s
        else:
            return []
    try:
        p = urlparse(s)
    except Exception:
        return []
    host = (p.hostname or '').lower()
    host = re.sub(r'^(www\.|m\.|mobile\.)', '', host)
    path = unquote(p.path or '')
    keys = []
    if host == 'archiveofourown.org':
        m = re.search(r'/(?:works|chapters)/(\d+)', path) if '/works/' in path else None
        if m and '/works/' in path:
            keys.append('ao3:' + m.group(1))
        q = parse_qs(p.query)
        t = q.get('work_search[title]')
        if t:
            keys.append('ao3t:' + tkey(t[0]))
    elif host == 'fanfiction.net':
        m = re.match(r'/s/(\d+)', path)
        if m:
            keys.append('ffn:' + m.group(1))
    elif host.endswith('52shuku.net') or host.endswith('52shuku.vip'):
        sl = path.strip('/')
        sl = re.sub(r'\.html?$', '', sl, flags=re.I)
        sl = re.sub(r'_\d+$', '', sl)
        if sl:
            keys.append('52:' + sl)
    elif host in ('youtube.com', 'youtu.be', 'youtube-nocookie.com'):
        vid = ''
        if host == 'youtu.be':
            vid = path.strip('/').split('/')[0]
        else:
            q = parse_qs(p.query)
            if q.get('v'):
                vid = q['v'][0]
            else:
                m = re.match(r'/(?:shorts|embed|live)/([\w-]{6,})', path)
                if m:
                    vid = m.group(1)
        if vid:
            keys.append('yt:' + vid)
    elif host in ('x.com', 'twitter.com'):
        m = re.search(r'/status/(\d+)', path)
        if m:
            keys.append('x:' + m.group(1))
    elif host == 'anilist.co':
        m = re.match(r'/(manga|anime)/(\d+)', path)
        if m:
            keys.append('anilist:%s:%s' % (m.group(1), m.group(2)))
    elif host == 'myanimelist.net':
        m = re.match(r'/(manga|anime)/(\d+)', path)
        if m:
            keys.append('mal:%s:%s' % (m.group(1), m.group(2)))
    elif host == 'mangadex.org':
        m = re.match(r'/title/([0-9a-f-]{36})', path)
        if m:
            keys.append('mdx:' + m.group(1))
    elif host == 'mangago.me':
        m = re.match(r'/read-manga/([^/]+)', path)
        if m:
            keys.append('mgo:' + m.group(1).lower())
    elif host == 'dynasty-scans.com':
        m = re.match(r'/series/([^/]+)', path)
        if m:
            keys.append('dyn:' + m.group(1).lower())
    elif host == 'f15library.com':
        m = re.match(r'/books/([^/]+)', path)
        if m:
            keys.append('f15:' + m.group(1).lower())
    if not keys:
        norm = host + re.sub(r'/+$', '', path)
        if norm:
            keys.append('url:' + norm.lower())
    return keys


# ---------------------------------------------------------------- shelves
G_NOVEL = 'Novel GL 52shuku'
G_CAIT = 'Fanfic Caitlyn × Vi'
G_EI = 'Fanfic Ei × Miko'
G_KQ = 'Fanfic Keqing × Ganyu'
G_HM = 'Fanfic Homura × Madoka'
G_SN = 'Fanfic Shizuru × Natsuki'
G_COMIC = 'Manga/Manhwa/Manhua Yuri/GL'
G_ANIM = 'Animasi Yuri/GL'
G_BOOK = 'Buku f15library'
G_YT = 'Video YouTube'
G_CHART = 'Dashboard Chart'
G_TRADE = 'Ensiklopedia Pola Trading'
G_LP = 'Riset LP di X'

shelves = []   # dict(id, name, group, kind)
cards = []     # dict(si, key, kind, t, a, st, u, keys, syn, meta, alt)


def add_shelf(pid, name, group, kind='shelf'):
    shelves.append(dict(id=pid, name=name, group=group, kind=kind))
    return len(shelves) - 1


def add_card(si, **kw):
    kw['si'] = si
    cards.append(kw)


def main():
    data = load()

    def rec(prefix):
        return data[fid(prefix)]

    def title_of(prefix):
        return rec(prefix).get('__title', '')

    # ---------------- Novel GL 52shuku
    novel_shelves = []
    for pid in IDS:
        t = data[pid].get('__title', '')
        m = re.match(r'Rak (\d+) · Perpustakaan Novel GL', t)
        if m:
            novel_shelves.append((int(m.group(1)), pid))
    novel_shelves.sort()
    for n, pid in novel_shelves:
        si = add_shelf(pid, 'Rak %d · Novel GL' % n, G_NOVEL)
        r = data[pid]
        tags = r.get('TAGS') or []
        for row in r.get('ROWS') or []:
            keys = ['52:' + row[8]] if len(row) > 8 and row[8] else []
            tg = ', '.join(tags[k] for k in (row[6] or []) if isinstance(k, int) and k < len(tags))
            add_card(si, kind='novel', t=row[0], a=row[2], o=row[1], st=row[9] if len(row) > 9 else '',
                     u=('https://www.52shuku.net/gl/%s.html' % row[8]) if keys else '', keys=keys,
                     syn=row[7] if len(row) > 7 else '', meta='%s halaman' % row[5] if len(row) > 5 else '',
                     tags=tg)
    pid = fid('fbacabcc')
    si = add_shelf(pid, 'Rak Novel GL Mirip 《逆光[重生]》', G_NOVEL)
    for row in rec('fbacabcc').get('RAW') or []:
        url = row[8]
        add_card(si, kind='novel', t=row[1], a=row[3], o=row[2], st=row[6], u=url, keys=url_keys(url),
                 syn=row[9] if len(row) > 9 else '', meta='%s halaman' % row[5], tags='')

    # ---------------- Fanfic AO3 (Caitlyn/Vi, Ei/Miko, Keqing/Ganyu)
    cait_ids = {}
    for p in CAITVI_IDS:
        if os.path.exists(p):
            try:
                for x in json.load(open(p, encoding='utf-8')):
                    wid = x.get('work_id') or ''
                    if not wid:
                        m = re.search(r'/works/(\d+)', x.get('url') or '')
                        wid = m.group(1) if m else ''
                    if wid:
                        cait_ids[(tkey(x.get('title')), tkey(x.get('author')))] = wid
            except Exception:
                pass

    def ao3_shelf(prefix, name, group, status):
        si = add_shelf(fid(prefix), name, group)
        rows = rec(prefix).get('ROWS') or []
        for row in rows:
            raw = str(row[2])
            keys = []
            url = ''
            if raw.isdigit():
                keys.append('ao3:' + raw)
                url = 'https://archiveofourown.org/works/' + raw
            else:
                keys += url_keys(raw)
                url = raw
                wid = cait_ids.get((tkey(row[0]), tkey(row[1]))) if group == G_CAIT else None
                if wid:
                    keys.insert(0, 'ao3:' + wid)
                    url = 'https://archiveofourown.org/works/' + wid
            keys.append('ao3ta:' + tkey(row[0]) + '|' + tkey(row[1]))
            chap = str(row[6])
            meta = ' · '.join(x for x in [chap + ' bab' if chap else '', ('%s kudos' % format(row[9], ',').replace(',', '.')) if isinstance(row[9], int) else '', row[3]] if x)
            add_card(si, kind='fanfic', t=row[0], a=row[1], st=status, u=url, keys=keys,
                     syn=row[14] if len(row) > 14 else '', meta=meta, src='AO3')

    cait = []
    for pid in IDS:
        t = data[pid].get('__title', '')
        m = re.match(r'Rak (Tamat|Berlanjut) (\d+) — Caitlyn/Vi', t)
        if m:
            cait.append((0 if m.group(1) == 'Tamat' else 1, int(m.group(2)), pid, m.group(1)))
    for _, n, pid, st in sorted(cait):
        ao3_shelf(pid[:8], 'Rak %s %d — Caitlyn/Vi' % (st, n), G_CAIT, st)
    ao3_shelf('7191da39', 'Rak Tamat · Ei × Miko', G_EI, 'Tamat')
    ao3_shelf('2005ce54', 'Rak Berlanjut · Ei × Miko', G_EI, 'Berlanjut')
    ao3_shelf('827476c9', 'Rak Tamat · Keqing × Ganyu', G_KQ, 'Tamat')
    ao3_shelf('3a242a76', 'Rak Berlanjut · Keqing × Ganyu', G_KQ, 'Berlanjut')

    # ---------------- Fanfic FF.net
    def ffn_shelf(prefix, name, group, status):
        si = add_shelf(fid(prefix), name, group)
        for row in rec(prefix).get('ROWS') or []:
            sid = str(row[0])
            syn = row[-2] if isinstance(row[-2], str) else ''
            chap = row[6] if group == G_SN else row[5]
            fav = row[9] if group == G_SN else row[8]
            meta = ' · '.join(x for x in ['%s chapter' % chap, '%s favorit' % fav] if x)
            add_card(si, kind='fanfic', t=row[1], a=row[2], st=status,
                     u='https://www.fanfiction.net/s/' + sid, keys=['ffn:' + sid], syn=syn, meta=meta, src='FF.net')

    ffn_shelf('625d3316', 'Rak Tamat — Homura × Madoka', G_HM, 'Tamat')
    ffn_shelf('d14d921d', 'Rak Berlanjut — Homura × Madoka', G_HM, 'Berlanjut')
    ffn_shelf('e3833e79', 'Rak Tamat · Shizuru × Natsuki', G_SN, 'Tamat')
    for i, p in enumerate(['1f758ea1', '0a738da2', '9f7acf09'], 1):
        ffn_shelf(p, 'Rak Berlanjut %d · Shizuru × Natsuki' % i, G_SN, 'Berlanjut')

    # ---------------- Manga / Manhwa / Manhua
    for p in ['c5bf2a38', '1893b71c', '8916f634', '81514d4b', '9edc09a2']:
        name = title_of(p).replace('Manhwa GL Korea Pilihan', 'Manhwa & Webtoon GL Korea Pilihan')
        si = add_shelf(fid(p), name, G_COMIC)
        for it in rec(p).get('ITEMS') or []:
            urls = [x for x in it if isinstance(x, str) and x.startswith('http')]
            keys = []
            for x in urls:
                for k in url_keys(x):
                    if k not in keys:
                        keys.append(k)
            main = next((x for x in urls if 'anilist' in x), urls[0] if urls else '')
            meta = ' · '.join(str(x) for x in [it[6], it[3], ('skor ' + str(it[4])) if it[4] else '', it[7]] if x)
            add_card(si, kind='komik', t=it[1], a='', o=it[2], st=it[5], u=main, keys=keys, urls=urls,
                     syn=it[9], meta=meta, tags=', '.join(it[8]) if isinstance(it[8], list) else '')

    # ---------------- Animasi Yuri/GL
    for p in ['3b627b53', '7431fac2', '28168d23', 'c8c5f4d1']:
        si = add_shelf(fid(p), title_of(p), G_ANIM)
        for it0 in rec(p).get('ITEMS') or []:
            # Animasi Barat tidak punya judul asli: sisipkan kolom kosong agar posisinya sama.
            it = list(it0) if isinstance(it0[2], str) else [it0[0], it0[1], ''] + list(it0[2:])
            urls = [x for x in it if isinstance(x, str) and x.startswith('http') and '9anime' not in x]
            keys = []
            for x in urls:
                for k in url_keys(x):
                    if k not in keys:
                        keys.append(k)
            main = next((x for x in urls if 'anilist' in x), urls[0] if urls else '')
            genres = next((x for x in it if isinstance(x, list)), [])
            syn = ''
            for idx, x in enumerate(it):
                if x is genres and idx > 0:
                    if idx + 1 < len(it) and isinstance(it[idx + 1], str):
                        syn = it[idx + 1]
                    break
            meta = ' · '.join(str(x) for x in [it[5], it[3], ('skor ' + str(it[4])) if it[4] else ''] if x)
            add_card(si, kind='animasi', t=it[1], a=it[7] if isinstance(it[7], str) else '', o=it[2], st=it[5],
                     u=main, keys=keys, urls=urls, syn=syn, meta=meta, tags=', '.join(genres))
    # video YouTube GL di hub animasi
    si = add_shelf(fid('c0814115'), title_of('c0814115'), G_ANIM)
    for v in rec('c0814115').get('VIDEOS') or []:
        add_video(si, v)

    # ---------------- Buku f15library
    cats = {c[0]: c for c in rec('7842b75c').get('CATS') or []}
    book_pages = {}
    for c in cats.values():
        book_pages[c[5].rsplit('/', 1)[1].replace('.html', '')] = c
    for pid, c in book_pages.items():
        si = add_shelf(pid, 'Buku f15library — ' + c[1], G_BOOK)
        for it in data[pid].get('ITEMS') or []:
            slug = it[8]
            meta = ' · '.join(str(x) for x in [it[6], it[3], ('%s hlm' % it[4]) if it[4] else ''] if x)
            add_card(si, kind='buku', t=it[0], a=it[1], o=it[2] if it[2] != it[0] else '', st='',
                     u='https://www.f15library.com/books/' + slug, keys=['f15:' + slug.lower()],
                     syn=it[7], meta=meta)

    # ---------------- Video YouTube (rak kategori)
    yt_hub_groups = {}
    for pid in IDS:
        r = data[pid]
        t = r.get('__title', '')
        if 'VIDEOS' in r and pid[:8] != 'c0814115':
            yt_pages.append((pid, t))
    for pid, t in yt_pages:
        si = add_shelf(pid, t, G_YT)
        for v in data[pid].get('VIDEOS') or []:
            add_video(si, v)

    # ---------------- Dashboard chart
    def chart_shelf(pid, name, account):
        si = add_shelf(pid, name, G_CHART)
        r = data[pid]
        seen = set()
        posts = []
        for a in r.get('ARCH') or []:
            posts.append((str(a.get('i')), a.get('d', ''), a.get('s', ''), a.get('t', ''), a.get('h', '')))
        for it in r.get('ITEMS') or []:
            if isinstance(it, dict):
                m = re.search(r'/status/(\d+)', it.get('u', ''))
                if m:
                    posts.append((m.group(1), it.get('d', ''), it.get('a', ''), (it.get('s', '') + ' ' + it.get('p', '')).strip(), it.get('tf', '')))
            elif isinstance(it, list) and len(it) > 2:
                txt = next((x for x in it[3:] if isinstance(x, str) and len(x) > 40), '')
                sym = next((x for x in it[3:11] if isinstance(x, str) and re.fullmatch(r'[A-Z0-9.]{2,10}', x)), '')
                posts.append((str(it[1]), it[2], sym, txt, ''))
        for pid_, d_, sym, txt, h in posts:
            if not pid_ or pid_ in seen:
                continue
            seen.add(pid_)
            first = clean(txt).split(' http')[0]
            title = first[:90] + ('…' if len(first) > 90 else '')
            add_card(si, kind='chart', t=title or ('Postingan ' + account), a=account, st='',
                     u='https://x.com/%s/status/%s' % (account.lstrip('@'), pid_), keys=['x:' + pid_],
                     syn=txt, meta=' · '.join(x for x in [sym, d_] if x))

    for pid in IDS:
        t = data[pid].get('__title', '')
        if t.startswith('@buzysqw:'):
            # Dashboard @buzysqw Bitcoin hanya punya halaman Bagian 1/2; jadikan keduanya rak.
            if 'Bagian' in t and not t.startswith('@buzysqw: Bitcoin'):
                continue
            chart_shelf(pid, t, '@buzysqw')
        elif t.startswith('@wick_btc:'):
            chart_shelf(pid, t, '@wick_btc')
        elif t.startswith('VinnyDiF:'):
            chart_shelf(pid, t, '@vinnydif')

    # ---------------- Pola trading
    for pid in IDS:
        t = data[pid].get('__title', '')
        if t.startswith('Kategori ') and 'PATTERNS' in data[pid]:
            si = add_shelf(pid, t, G_TRADE)
            for p in data[pid]['PATTERNS']:
                add_card(si, kind='pola', t=p.get('name', ''), a='', st='', u='', keys=['pola:' + p.get('id', '')],
                         syn=p.get('def', ''), meta=' · '.join(x for x in [p.get('catName') or t, p.get('type', '')] if x),
                         anchor=p.get('id', ''), tags=p.get('kw', ''))
    pid = fid('5f04c088')
    si = add_shelf(pid, 'Playbook Konfluensi Multi-Aliran & Manajemen Risiko', G_TRADE)
    for p in data[pid].get('RECIPES') or []:
        add_card(si, kind='pola', t=p.get('title', ''), a='', st='', u='', keys=['resep:' + p.get('id', '')],
                 syn=p.get('idea', ''), meta='Playbook konfluensi')

    # ---------------- Riset LP
    pid = fid('325b071e')
    si = add_shelf(pid, 'Riset LP Gacor di X', G_LP)
    for a in data[pid].get('accounts') or []:
        links = [l.get('url') for l in a.get('links') or [] if l.get('url')]
        keys = ['xuser:' + a.get('handle', '').lower()]
        for l in links:
            keys += [k for k in url_keys(l) if k not in keys]
        add_card(si, kind='akun', t='@' + a.get('handle', ''), a=a.get('name', ''), st='',
                 u='https://x.com/' + a.get('handle', ''), keys=keys, syn=a.get('style', '') or a.get('evidence', ''),
                 meta=' · '.join(x for x in [a.get('role', ''), a.get('tier', '')] if x))

    dedupe_and_write(data)


yt_pages = []


def add_video(si, v):
    vid = v[0]
    note = ''
    # catatan bahasa Indonesia: string terakhir yang bukan kode
    strs = [x for x in v[1:] if isinstance(x, str)]
    cand = [x for x in strs[2:] if not re.fullmatch(r'[\d:]+', x) and not re.search(r'ditonton', x) and not re.fullmatch(r'\d{4}-\d\d-\d\d', x)]
    if cand:
        note = max(cand, key=len) if len(cand) > 1 else cand[0]
        # prefer the descriptive note (usually last meaningful string)
        note = cand[-1] if len(cand[-1]) >= 12 else note
    meta = ' · '.join(x for x in [v[4] if len(v) > 4 and isinstance(v[4], str) else '', v[5] if len(v) > 5 and isinstance(v[5], str) and re.fullmatch(r'[\d:]+', v[5]) else ''] if x)
    add_card(si, kind='video', t=v[1], a=v[2], st='', u='https://www.youtube.com/watch?v=' + vid,
             keys=['yt:' + vid], syn=note, meta=meta)


def dedupe_and_write(data):
    par = list(range(len(cards)))

    def find(x):
        while par[x] != x:
            par[x] = par[par[x]]
            x = par[x]
        return x

    def union(a, b):
        ra, rb = find(a), find(b)
        if ra != rb:
            par[rb] = ra

    owner = {}
    for i, c in enumerate(cards):
        for k in c['keys']:
            if k.startswith('ao3t:'):
                continue  # judul pencarian AO3 tidak unik
            kk = (c['kind'], k)
            if kk in owner:
                union(owner[kk], i)
            else:
                owner[kk] = i
    byta = {}
    for i, c in enumerate(cards):
        if c['kind'] in ('chart',):
            continue
        k = (c['kind'], tkey(c['t']), tkey(c.get('a')))
        if not k[1]:
            continue
        if k in byta:
            # jangan gabung dua karya berbeda yang kebetulan judul+pembuat sama tapi URL sumber berbeda
            j = byta[k]
            ki = set(x for x in c['keys'] if not x.startswith(('ao3t:', 'ao3ta:')))
            kj = set(x for x in cards[j]['keys'] if not x.startswith(('ao3t:', 'ao3ta:')))
            if ki and kj and not (ki & kj) and c['kind'] in ('video',):
                continue
            union(j, i)
        else:
            byta[k] = i

    groups = collections.defaultdict(list)
    for i in range(len(cards)):
        groups[find(i)].append(i)

    items = []
    for _, idxs in groups.items():
        ms = [cards[i] for i in idxs]
        p = max(ms, key=lambda c: len(c.get('syn') or ''))
        base = ms[0]
        keys = []
        for m in ms:
            for k in m['keys']:
                if k not in keys:
                    keys.append(k)
        urls = []
        for m in ms:
            for x in m.get('urls') or []:
                if x not in urls:
                    urls.append(x)
        sh = []
        for m in ms:
            if m['si'] not in sh:
                sh.append(m['si'])
        alts = []
        for m in ms:
            if m['t'] != p['t'] and m['t'] not in alts:
                alts.append(m['t'])
        u = p.get('u') or base.get('u') or ''
        for m in ms:
            if m.get('u') and ('/works/search' not in m['u']):
                u = m['u']
                break
        it = {'t': clean(p['t']), 'k': p['kind'], 'sh': sh}
        if p.get('a'):
            it['a'] = clean(p['a'])
        if p.get('o') and clean(p['o']) != it['t']:
            it['o'] = clean(p['o'])
        st = next((m.get('st') for m in ms if m.get('st')), '')
        if st:
            it['st'] = clean(st)
        if u:
            it['u'] = u
        if urls:
            it['ul'] = urls
        if keys:
            it['keys'] = keys
        syn = snippet(p.get('syn'))
        if syn:
            it['syn'] = syn
        meta = next((m.get('meta') for m in ms if m.get('meta')), '')
        if meta:
            it['m'] = clean(meta)
        tags = next((m.get('tags') for m in ms if m.get('tags')), '')
        if tags:
            it['tg'] = clean(tags)
        if p.get('src'):
            it['src'] = p['src']
        if p.get('anchor'):
            it['an'] = p['anchor']
        if alts:
            it['alt'] = alts
        items.append(it)

    items.sort(key=lambda r: (r['k'], r['t'].lower()))

    # halaman -> konteks (rak atau grup)
    pages = {}
    for i, s in enumerate(shelves):
        pages[s['id']] = {'s': i}
    hubs = {
        '8d05c459': G_NOVEL, 'e8d3addb': G_CAIT, 'e86dc51f': G_EI, 'f8c52268': G_KQ,
        '96151565': G_HM, 'cf530a0d': G_SN, 'a48c5a73': G_COMIC, '20d9dcfb': G_ANIM,
        '7842b75c': G_BOOK, '2835f961': G_TRADE,
        '24fe6901': G_CHART, 'ccdcf4e6': G_CHART, '292b7644': G_CHART,
    }
    for pid in IDS:
        t = data[pid].get('__title', '')
        if t.startswith('Perpustakaan Video') or t.startswith('Perpustakaan Animasi') or t.startswith('Perpustakaan YouTube'):
            hubs[pid[:8]] = G_YT
    for h, gname in hubs.items():
        pages[fid(h)] = {'g': gname, 'hub': 1}
    # bagian dashboard buzysqw -> rak induk
    for pid in IDS:
        t = data[pid].get('__title', '')
        m = re.match(r'(@buzysqw: .*) — Bagian \d', t)
        if m:
            parent = [i for i, s in enumerate(shelves) if s['name'] == m.group(1)]
            if parent:
                pages[pid] = {'s': parent[0]}

    out = {
        'v': 1,
        'home': HOME,
        'shelves': [[s['id'], s['name'], s['group'], s['kind']] for s in shelves],
        'pages': pages,
        'items': items,
    }
    raw = json.dumps(out, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with gzip.GzipFile(OUT, 'wb', compresslevel=9, mtime=0) as f:
        f.write(raw)
    bykind = collections.Counter(i['k'] for i in items)
    bygroup = collections.Counter()
    for i in items:
        for gname in set(shelves[s]['group'] for s in i['sh']):
            bygroup[gname] += 1
    multi = sum(1 for i in items if len(i['sh']) > 1)
    print(json.dumps({
        'file': OUT, 'bytes': os.path.getsize(OUT), 'raw_bytes': len(raw),
        'cards': len(cards), 'unique_items': len(items), 'shelves': len(shelves),
        'pages_mapped': len(pages), 'items_on_multiple_shelves': multi,
        'by_kind': dict(bykind), 'by_group': dict(bygroup),
    }, ensure_ascii=False, indent=1))
    per = collections.Counter()
    for c in cards:
        per[c['si']] += 1
    for i, s in enumerate(shelves):
        print('%4d  %s  [%s]' % (per[i], s['name'], s['group']), file=sys.stderr)


if __name__ == '__main__':
    main()
