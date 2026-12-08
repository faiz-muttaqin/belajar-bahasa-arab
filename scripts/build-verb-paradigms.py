#!/usr/bin/env python3
"""
Extracts full Form I conjugation tables (active and passive voice) of a short, hand-picked
list of verbs from the English Wiktionary and writes data/wiktionary/verb-paradigms.json.

Source: the rendered conjugation table (Module:ar-verb) of each Wiktionary page, read through
the MediaWiki API (action=parse). Licence: CC BY-SA 4.0 and GFDL (see data/sources/registry.json,
id "wiktionary"). Nothing is generated here: a form is written only when the table shows it.

Usage (needs network):  python3 scripts/build-verb-paradigms.py [--out data/wiktionary/verb-paradigms.json]

The Arabic cells are read by position (person columns and the m/f sub-rows), so the script
fails loudly when a table has another layout. A page can hold several tables (for example
another verb with the same spelling); the one whose active 3rd masculine singular past equals the
lemma and which has the most passive cells is used. If the active forms of several candidate
tables differ, the script stops instead of choosing.
"""
import json, sys, urllib.parse, urllib.request
from datetime import date
from html.parser import HTMLParser

API = 'https://en.wiktionary.org/w/api.php'
UA = 'belajar-bahasa-arab-data-build/1.0 (static learning site; Wiktionary API)'

# id: project lexeme id. verbClass and transitive are curated here, not read from Wiktionary.
VERBS = [
    {'id': 'fiil-kataba', 'page': 'كتب', 'lemma': 'كَتَبَ', 'root': 'كتب', 'verbClass': 'sound', 'transitive': True},
    {'id': 'fiil-qaraa', 'page': 'قرأ', 'lemma': 'قَرَأَ', 'root': 'قرء', 'verbClass': 'hamzated', 'transitive': True},
    {'id': 'fiil-fataha', 'page': 'فتح', 'lemma': 'فَتَحَ', 'root': 'فتح', 'verbClass': 'sound', 'transitive': True},
    {'id': 'wikt-baa', 'page': 'باع', 'lemma': 'بَاعَ', 'root': 'بيع', 'verbClass': 'hollow', 'transitive': True},
    {'id': 'wikt-bana', 'page': 'بنى', 'lemma': 'بَنَى', 'root': 'بني', 'verbClass': 'defective', 'transitive': True},
    {'id': 'wikt-wajada', 'page': 'وجد', 'lemma': 'وَجَدَ', 'root': 'وجد', 'verbClass': 'assimilated', 'transitive': True},
    {'id': 'wikt-jalasa', 'page': 'جلس', 'lemma': 'جَلَسَ', 'root': 'جلس', 'verbClass': 'sound', 'transitive': False},
    {'id': 'wikt-ghaba', 'page': 'غاب', 'lemma': 'غَابَ', 'root': 'غيب', 'verbClass': 'hollow', 'transitive': False},
]

# person key: (grid column, m/f sub-row). 1st person and the 2nd person dual are shared by genders.
PERSONS = {
    '1s': (2, 'm'), '2ms': (3, 'm'), '2fs': (3, 'f'), '3ms': (4, 'm'), '3fs': (4, 'f'),
    '1p': (10, 'm'), '2d': (7, 'm'), '3md': (8, 'm'), '3fd': (8, 'f'),
    '2mp': (11, 'm'), '2fp': (11, 'f'), '3mp': (12, 'm'), '3fp': (12, 'f'),
}
TENSES = {
    'الْمَاضِي': 'past', 'الْمُضَارِع الْمَرْفُوع': 'present', 'الْمُضَارِع الْمَنْصُوب': 'subjunctive',
    'الْمُضَارِع الْمَجْزُوم': 'jussive', 'الْأَمْر': 'imperative',
}


class Tables(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tables, self.stack, self.cell, self.arab = [], [], None, 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'table':
            self.stack.append([])
        elif not self.stack:
            return
        elif tag == 'tr':
            self.stack[-1].append([])
        elif tag in ('th', 'td'):
            self.cell = {'rs': int(a.get('rowspan', 1)), 'cs': int(a.get('colspan', 1)), 'forms': [], 'text': ''}
            self.stack[-1][-1].append(self.cell)
        elif tag == 'span' and self.cell is not None:
            classes = a.get('class', '').split()
            if self.arab:
                self.arab += 1
            elif 'Arab' in classes:
                self.arab = 1
                self.cell['forms'].append('')

    def handle_endtag(self, tag):
        if tag == 'table' and self.stack:
            self.tables.append(self.stack.pop())
        elif tag == 'span' and self.arab:
            self.arab -= 1
        elif tag in ('th', 'td'):
            self.cell = None

    def handle_data(self, data):
        if self.cell is not None:
            self.cell['text'] += data
            if self.arab and self.cell['forms']:
                self.cell['forms'][-1] += data


def to_grid(rows):
    grid, held = [], {}
    for r, row in enumerate(rows):
        line, c = {}, 0
        for cell in row:
            while (r, c) in held:
                line[c] = held[(r, c)]
                c += 1
            for dr in range(cell['rs']):
                for dc in range(cell['cs']):
                    if dr == 0:
                        line[c + dc] = cell
                    else:
                        held[(r + dr, c + dc)] = cell
            c += cell['cs']
        while (r, c) in held:
            line[c] = held[(r, c)]
            c += 1
        grid.append(line)
    return grid


def paradigm(table):
    rows = [row for row in table if not any(cell['cs'] >= 100 for cell in row)]
    result, voice = {'active': {}, 'passive': {}}, None
    for line in to_grid(rows):
        head = line[0]['text'].strip()
        if head.startswith('active voice'):
            voice = 'active'
        elif head.startswith('passive voice'):
            voice = 'passive'
        elif voice and line[0]['forms'] and line[0]['forms'][0] in TENSES:
            tense, sub = TENSES[line[0]['forms'][0]], line[1]['text'].strip()
            for key, (col, gender) in PERSONS.items():
                if gender != sub:
                    continue
                forms = [f.strip() for f in line[col]['forms'] if f.strip()]
                if forms:
                    result[voice].setdefault(tense, {})[key] = forms
    return result


def fetch(page):
    query = urllib.parse.urlencode(
        {'action': 'parse', 'page': page, 'prop': 'text|revid', 'format': 'json', 'formatversion': 2})
    request = urllib.request.Request(API + '?' + query, headers={'User-Agent': UA})
    with urllib.request.urlopen(request, timeout=60) as response:
        payload = json.load(response)['parse']
    parser = Tables()
    parser.feed(payload['text'])
    tables = [t for t in parser.tables if 'active voice' in ''.join(c['text'] for r in t for c in r)]
    return payload['revid'], [paradigm(t) for t in tables]


def count(p):
    return sum(len(v) for voice in p.values() for v in voice.values())


def main():
    out = 'data/wiktionary/verb-paradigms.json'
    if '--out' in sys.argv:
        out = sys.argv[sys.argv.index('--out') + 1]
    verbs = []
    for spec in VERBS:
        revid, candidates = fetch(spec['page'])
        matching = [p for p in candidates if p['active'].get('past', {}).get('3ms') == [spec['lemma']]]
        if not matching:
            raise SystemExit('no table for ' + spec['lemma'])
        if any(p['active'] != matching[0]['active'] for p in matching):
            raise SystemExit('active forms differ between tables of ' + spec['lemma'])
        best = max(matching, key=count)
        passive = best['passive'] if spec['transitive'] else {}
        verbs.append({
            'id': spec['id'], 'lemma': spec['lemma'], 'root': spec['root'], 'verbClass': spec['verbClass'],
            'page': 'https://en.wiktionary.org/wiki/' + urllib.parse.quote(spec['page']),
            'revid': revid, 'active': best['active'], 'passive': passive,
        })
        print(spec['lemma'], revid, count({'a': best['active'], 'p': passive}))
    data = {
        'schema': 1,
        'license': 'CC BY-SA 4.0 and GFDL',
        'attribution': 'Conjugation tables of the English Wiktionary (en.wiktionary.org), read through the MediaWiki API. Each verb links to its page and revision.',
        'retrievedOn': date.today().isoformat(),
        'tool': 'scripts/build-verb-paradigms.py',
        'persons': list(PERSONS),
        'verbs': verbs,
    }
    with open(out, 'w', encoding='utf-8') as handle:
        json.dump(data, handle, ensure_ascii=False, indent=1)
        handle.write('\n')


if __name__ == '__main__':
    main()
