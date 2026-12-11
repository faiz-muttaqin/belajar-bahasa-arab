"""Helper for the local OpenITI copy of Maqayis al-Lugha (Shamela0021710-ara1), used only to verify quotations of root families.
The copy (CC BY-NC-SA 4.0) is not stored in the repository: download it to a folder outside the repo and set MAQAYIS_TXT to the file.
usage:
  maqayis_lookup.py entry <root>      print the entry of a root with [vol hlm. page] markers (page = number of the next marker)
  maqayis_lookup.py find "<text>"     verbatim search (line breaks, '# ', '~~' and ms tags ignored); prints jld./hlm. of the text
"""
import re, sys
from pathlib import Path
import os
env = os.environ.get('MAQAYIS_TXT')
if not env:
    sys.exit('Set MAQAYIS_TXT to the local OpenITI copy of Maqayis al-Lugha (see data/sources/registry.json, id maqayis); it is never committed.')
SRC = Path(env)
raw = SRC.read_text(encoding='utf8').split('\n')

def norm_root(s):
    return re.sub(r'[أإآؤئء]', 'ء', re.sub(r'[ً-ٰٕ]', '', s)).strip()

# flatten into (text, page_vol, page) tokens: each line gets the page of the next marker
items = []  # (kind, text)
for line in raw:
    m = re.match(r'# PageV(\d+)P(\d+)', line)
    if m:
        items.append(('page', (int(m.group(1)), int(m.group(2)))))
        continue
    if line.startswith('### |'):
        items.append(('head', line))
        continue
    t = re.sub(r'^(#|~~)\s*', '', line)
    t = re.sub(r'\bms\d+\b', '', t)
    items.append(('text', t.strip()))

def pages():
    """yield (text, (vol,page)) for text lines."""
    pending = []
    for kind, val in items:
        if kind == 'page':
            for t in pending: yield t, val
            pending = []
        else:
            pending.append(val)
    for t in pending: yield t, None

def entry(root):
    want = norm_root(root)
    out, on, last = [], False, None
    pend = []
    for kind, val in items:
        if kind == 'head':
            if on and ('(' in val): break  # next entry
            if '[باب' in val and on: break
            m = re.search(r'\(([^)]*)\)', val)
            if m and norm_root(m.group(1)) == want and not on:
                on = True; pend.append(val)
            continue
        if not on: continue
        if kind == 'page':
            for t in pend: out.append(t)
            out.append(f'[jld. {val[0]} hlm. {val[1]}]')
            pend = []
        else:
            pend.append(val)
    out += pend
    return '\n'.join(out) if on else None

def find(q):
    qn = ' '.join(q.split())
    buf, spans = '', []
    for t, pg in pages():
        start = len(buf); buf += t + ' '; spans.append((start, len(buf), pg))
    i = buf.find(qn)
    if i < 0: return None
    for s, e, pg in spans:
        if s <= i < e: return pg
    return None

if __name__ == '__main__':
    if sys.argv[1] == 'entry':
        e = entry(sys.argv[2]); print(e if e else 'NOT FOUND')
    elif sys.argv[1] == 'find':
        r = find(sys.argv[2])
        print(f'FOUND jld. {r[0]} hlm. {r[1]}' if r else 'NOT FOUND')
