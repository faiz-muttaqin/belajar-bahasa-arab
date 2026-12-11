#!/usr/bin/env python3
"""Generate src/lib/content/lessons/modus-fiil-questions.ts from the recorded Wiktionary cells.

Usage: python3 scripts/build-modus-questions.py . && npx prettier --write src/lib/content/lessons/modus-fiil-questions.ts
(argument: repository root). The raw output is not formatted: run prettier afterwards so the
file matches the committed one.

Every verb form in a generated item is read from data/wiktionary/verb-paradigms.json. Hand-written
items (meaning and masdar) are listed below and checked against the same table by the unit test.
"""
import json
import sys
from pathlib import Path

ROOT = Path(sys.argv[1])
data = json.load(open(ROOT / 'data/wiktionary/verb-paradigms.json', encoding='utf8'))
V = {v['id']: v for v in data['verbs']}


def cell(vid, tense, person, voice='active'):
    forms = V[vid][voice][tense][person]
    assert len(forms) == 1, (vid, tense, person, forms)
    return forms[0]


VERBS = {
    'kataba': dict(id='fiil-kataba', lemma='كَتَبَ', phrase='menulis', comp='هُنَا', comp_id='di sini'),
    'jalasa': dict(id='wikt-jalasa', lemma='جَلَسَ', phrase='duduk', comp='هُنَا', comp_id='di sini'),
    'fataha': dict(id='fiil-fataha', lemma='فَتَحَ', phrase='membuka', comp='بَابًا', comp_id='sebuah pintu'),
    'qaraa': dict(id='fiil-qaraa', lemma='قَرَأَ', phrase='membaca', comp='كِتَابًا', comp_id='sebuah buku'),
    'bana': dict(id='wikt-bana', lemma='بَنَى', phrase='membangun', comp='بَيْتًا', comp_id='sebuah rumah'),
    'baa': dict(id='wikt-baa', lemma='بَاعَ', phrase='menjual', comp='بَيْتًا', comp_id='sebuah rumah'),
    'wajada': dict(id='wikt-wajada', lemma='وَجَدَ', phrase='menemukan', comp='كِتَابًا', comp_id='sebuah buku'),
}
SRC_KEYS = {
    'kataba': 'wiktKataba', 'jalasa': 'wiktJalasa', 'fataha': 'wiktFataha', 'qaraa': 'wiktQaraa',
    'bana': 'wiktBana', 'baa': 'wiktBaa', 'wajada': 'wiktWajada',
}

PERSON_ID = {'2ms': 'orang kedua maskulin tunggal', '3ms': 'orang ketiga maskulin tunggal'}

AUD = {
    '2ms': dict(ar='لِلطَّالِبِ', id='satu murid laki-laki', short='satu laki-laki', pron='kamu (laki-laki)'),
    '2fs': dict(ar='لِلطَّالِبَةِ', id='satu murid perempuan', short='satu perempuan', pron='kamu (perempuan)'),
    '2mp': dict(ar='لِلطُّلَّابِ', id='beberapa murid laki-laki', short='beberapa laki-laki', pron='kalian'),
}
AUD_CHOICES = ['satu perempuan', 'satu laki-laki', 'beberapa laki-laki']  # order for C items

out = []  # list of (bucket, dict)


def q(bucket, id_, kind, context, arabic, prompt, choices, correct, reason, sources):
    assert len(choices) == 3 and len(set(choices)) == 3, (id_, choices)
    assert 0 <= correct <= 2
    out.append((bucket, dict(id=id_, kind=kind, context=context, arabic=arabic, prompt=prompt,
                             choices=choices, correct=correct, reason=reason, sources=sources)))


def rotate(correct_text, wrongs, slot):
    """Place the correct choice at index slot (0..2)."""
    items = list(wrongs)
    items.insert(slot, correct_text)
    return items, slot


# ------------------------------------------------------------------ type A: choose the command form
def type_a(bucket, prefix, n, verb, person, slot, kind):
    v = VERBS[verb]
    imp = cell(v['id'], 'imperative', person)
    pres = cell(v['id'], 'present', person)
    past = cell(v['id'], 'past', person)
    aud = AUD[person]
    arabic = f"قَالَ الْمُعَلِّمُ {aud['ar']}: ____ {v['comp']}."
    choices, correct = rotate(imp, [pres, past], slot)
    reason = (
        f"Untuk {aud['short']}, amr dari {cell(v['id'], 'present', '3ms')} adalah {imp} "
        f"(sel amr di tabel Wiktionary). {pres} adalah muḍāri‘ (“{aud['pron']} {v['phrase']}”) dan {past} "
        f"adalah lampau, jadi keduanya bukan perintah."
    )
    q(bucket, f"{prefix}-{n}", kind, 'Bentuk perintah', arabic,
      f"Guru meminta {aud['id']} untuk {v['phrase']} {v['comp_id']}. Pilih bentuk perintah yang tepat.",
      choices, correct, reason, ['madinah40', SRC_KEYS[verb]])


# ------------------------------------------------------------------ type C: who is addressed
def type_c(bucket, prefix, n, verb, person, slot, kind):
    v = VERBS[verb]
    imp = cell(v['id'], 'imperative', person)
    arabic = f"{imp} {v['comp']}."
    aud = AUD[person]
    wrongs = [c for c in AUD_CHOICES if c != aud['short']]
    choices, correct = rotate(aud['short'], wrongs, slot)
    why = {
        '2ms': 'Tanpa akhiran dan berakhir sukūn atau huruf ‘illah yang gugur: perintah untuk satu laki-laki.',
        '2fs': 'Akhiran yā’ (ـِي) menandai orang kedua feminin: perintah untuk satu perempuan.',
        '2mp': 'Akhiran wāw (ـُوا) menandai jamak maskulin: perintah untuk beberapa laki-laki.',
    }[person]
    reason = f"{imp} adalah amr dari {v['lemma']}. {why}"
    q(bucket, f"{prefix}-{n}", kind, 'Kepada siapa perintah ditujukan', arabic,
      'Perintah ini ditujukan kepada siapa?', choices, correct, reason, ['madinah40', SRC_KEYS[verb]])


# ------------------------------------------------------------------ type D/E/F: mood after a particle
def type_mood(bucket, prefix, n, particle, verb, person, subject, slot, kind):
    """particle: 'lan' (naṣb) or 'lam' (jazm)."""
    v = VERBS[verb]
    target = 'subjunctive' if particle == 'lan' else 'jussive'
    right = cell(v['id'], target, person)
    pres = cell(v['id'], 'present', person)
    other = cell(v['id'], 'jussive' if particle == 'lan' else 'subjunctive', person)
    choices, correct = rotate(right, [pres, other], slot)
    p_ar = 'لَنْ' if particle == 'lan' else 'لَمْ'
    arabic = f"{subject['ar']} {p_ar} ____ {v['comp']}."
    mood_name = 'manṣūb' if particle == 'lan' else 'majzūm'
    meaning = 'tidak akan' if particle == 'lan' else 'tidak (lampau)'
    prompt = f"{subject['id']} {meaning} {v['phrase']} {v['comp_id']}. Pilih bentuk muḍāri‘ yang tepat."
    reason = (
        f"{p_ar} membuat muḍāri‘ {mood_name}: bentuk yang tercatat adalah {right}. "
        f"{pres} masih marfū‘ (tanpa partikel) dan {other} adalah bentuk "
        f"{'majzūm' if particle == 'lan' else 'manṣūb'}, yang dipakai setelah partikel lain."
    )
    q(bucket, f"{prefix}-{n}", kind, 'Akhir muḍāri‘ setelah partikel', arabic, prompt,
      choices, correct, reason, ['madinah36', SRC_KEYS[verb]])


def type_khamsah(bucket, prefix, n, particle, verb, person, subject, wrong_third, slot, kind):
    v = VERBS[verb]
    target = 'subjunctive' if particle == 'lan' else 'jussive'
    right = cell(v['id'], target, person)
    pres = cell(v['id'], 'present', person)
    odd = cell(v['id'], target, wrong_third)
    choices, correct = rotate(right, [pres, odd], slot)
    p_ar = 'لَنْ' if particle == 'lan' else 'لَمْ'
    arabic = f"{subject['ar']} {p_ar} ____ {v['comp']}."
    meaning = 'tidak akan' if particle == 'lan' else 'tidak (lampau)'
    prompt = f"{subject['id']} {meaning} {v['phrase']} {v['comp_id']}. Pilih bentuk muḍāri‘ yang tepat."
    reason = (
        f"{pres} adalah salah satu af‘āl khamsah: tanda rafa‘-nya nūn. Setelah {p_ar} nūn itu gugur "
        f"dan hasilnya {right}. {odd} adalah bentuk {'majzūm' if particle == 'lam' else 'manṣūb'} "
        f"{PERSON_ID[wrong_third]}, bukan untuk pelaku ini."
    )
    q(bucket, f"{prefix}-{n}", kind, 'Af‘āl khamsah', arabic, prompt, choices, correct, reason,
      ['madinah37', 'ajurrumiyyah', SRC_KEYS[verb]])


# ------------------------------------------------------------------ hand-written items
def hand(bucket, prefix, n, kind, context, arabic, prompt, right, wrongs, slot, reason, sources):
    choices, correct = rotate(right, wrongs, slot)
    q(bucket, f"{prefix}-{n}", kind, context, arabic, prompt, choices, correct, reason, sources)


M = 'Apa arti kalimat ini?'
B_POOL = [
    ('اِجْلِسْ هُنَا.', 'Duduklah di sini.', ['Jangan duduk di sini.', 'Kamu tidak duduk di sini.'],
     'اِجْلِسْ adalah amr (perintah) untuk satu laki-laki. Tanpa لَا di depannya, kalimat ini bukan larangan dan bukan penafian.', ['madinah40', 'wiktJalasa']),
    ('لَا تَجْلِسْ هُنَا.', 'Jangan duduk di sini.', ['Duduklah di sini.', 'Kamu tidak duduk di sini.'],
     'لَا larangan menjazmkan muḍāri‘: تَجْلِسْ berakhir sukūn. Itu larangan: “jangan duduk”.', ['madinah36', 'wiktJalasa']),
    ('لَا تَجْلِسُ هُنَا.', 'Kamu tidak duduk di sini.', ['Jangan duduk di sini.', 'Duduklah di sini.'],
     'تَجْلِسُ berakhir ḍamma, jadi masih marfū‘: لَا di sini penafian biasa. (تَجْلِسُ juga dapat berarti “dia perempuan duduk”; konteks menentukan.)', ['madinah36', 'wiktJalasa']),
    ('لَا تَفْتَحْ بَابًا.', 'Jangan membuka sebuah pintu.', ['Bukalah sebuah pintu.', 'Kamu tidak membuka sebuah pintu.'],
     'تَفْتَحْ berakhir sukūn setelah لَا larangan: larangan “jangan membuka”.', ['madinah36', 'wiktFataha']),
    ('بِعْ بَيْتًا.', 'Juallah sebuah rumah.', ['Jangan menjual sebuah rumah.', 'Dia menjual sebuah rumah.'],
     'بِعْ adalah amr dari بَاعَ untuk satu laki-laki. Bentuk tidak memakai لَا, jadi ini perintah, bukan larangan.', ['madinah40', 'wiktBaa']),
    ('لَا تَبِعْ بَيْتًا.', 'Jangan menjual sebuah rumah.', ['Juallah sebuah rumah.', 'Kamu tidak menjual sebuah rumah.'],
     'تَبِعْ adalah muḍāri‘ majzūm dari بَاعَ (yā’ tengah tidak tampil). Setelah لَا larangan artinya “jangan menjual”.', ['madinah36', 'wiktBaa']),
    ('لَا تَبْنِ بَيْتًا.', 'Jangan membangun sebuah rumah.', ['Bangunlah sebuah rumah.', 'Kamu tidak membangun sebuah rumah.'],
     'تَبْنِ adalah majzūm dari fi‘il nāqiṣ (yā’ akhir gugur). Setelah لَا larangan artinya “jangan membangun”.', ['madinah36', 'wiktBana']),
    ('اِقْرَأْ كِتَابًا.', 'Bacalah sebuah buku.', ['Jangan membaca sebuah buku.', 'Dia membaca sebuah buku.'],
     'اِقْرَأْ adalah amr dari قَرَأَ untuk satu laki-laki: perintah “bacalah”.', ['madinah40', 'wiktQaraa']),
    ('لَا تَقْرَأْ كِتَابًا.', 'Jangan membaca sebuah buku.', ['Bacalah sebuah buku.', 'Kamu tidak membaca sebuah buku.'],
     'تَقْرَأْ berakhir sukūn setelah لَا: larangan “jangan membaca”.', ['madinah36', 'wiktQaraa']),
    ('لَا تَكْتُبْ هُنَا.', 'Jangan menulis di sini.', ['Tulislah di sini.', 'Kamu tidak menulis di sini.'],
     'تَكْتُبْ berakhir sukūn setelah لَا larangan: “jangan menulis”.', ['madinah36', 'wiktKataba']),
]
G_POOL = [
    ('جَلَسَ الطَّالِبُ لِيَقْرَأَ.', 'Murid itu duduk untuk membaca.', ['Murid itu duduk setelah membaca.', 'Murid itu tidak duduk untuk membaca.'],
     'لِ + يَقْرَأَ (manṣūb) menyatakan tujuan: “duduk untuk membaca”.', ['madinah36', 'masdarWiki', 'wiktQaraa']),
    ('لَنْ يَبْنِيَ بَيْتًا.', 'Dia tidak akan membangun sebuah rumah.', ['Dia tidak membangun sebuah rumah (tadi).', 'Dia sedang membangun sebuah rumah.'],
     'لَنْ menaṣabkan muḍāri‘ (يَبْنِيَ) dan menafikan masa depan: “tidak akan”.', ['madinah36', 'wiktBana']),
    ('لَمْ يَبْنِ بَيْتًا.', 'Dia tidak membangun sebuah rumah (tadi).', ['Dia tidak akan membangun sebuah rumah.', 'Dia akan membangun sebuah rumah.'],
     'لَمْ menjazmkan muḍāri‘ (يَبْنِ) dan menafikan masa lampau: “tidak membangun (tadi)”.', ['madinah36', 'wiktBana']),
    ('لَنْ أَكْتُبَ هُنَا.', 'Saya tidak akan menulis di sini.', ['Saya tidak menulis di sini (tadi).', 'Jangan menulis di sini.'],
     'لَنْ + أَكْتُبَ (manṣūb) berarti “saya tidak akan menulis”. Bukan larangan, karena larangan memakai لَا dan majzūm.', ['madinah36', 'wiktKataba']),
    ('لَمْ تَجِدْ كِتَابًا.', 'Kamu tidak menemukan sebuah buku (tadi).', ['Kamu tidak akan menemukan sebuah buku.', 'Temukanlah sebuah buku.'],
     'لَمْ + تَجِدْ (majzūm) menafikan masa lampau: “tidak menemukan”.', ['madinah36', 'wiktWajada']),
    ('فَتَحْتُ كِتَابًا لِأَقْرَأَ.', 'Saya membuka sebuah buku untuk membaca.', ['Saya membuka sebuah buku setelah membaca.', 'Saya tidak membuka buku untuk membaca.'],
     'لِ + أَقْرَأَ (manṣūb) menyatakan tujuan: “untuk membaca”. فَتَحْتُ adalah lampau orang pertama.', ['madinah36', 'masdarWiki', 'wiktQaraa', 'wiktFataha']),
    ('مِنَ الْمُهِمِّ أَنْ تَكْتُبَ.', 'Menulis itu penting.', ['Menulis itu tidak penting.', 'Kamu telah menulis hal yang penting.'],
     'أَنْ تَكْتُبَ dibaca seperti maṣdar “menulis” dan menjadi mubtada’; مِنَ الْمُهِمِّ adalah khabar yang mendahului.', ['masdarWiki', 'wiktKataba']),
    ('لَنْ تَقْرَأَ كِتَابًا.', 'Kamu tidak akan membaca sebuah buku.', ['Kamu tidak membaca sebuah buku (tadi).', 'Jangan membaca sebuah buku.'],
     'لَنْ + تَقْرَأَ (manṣūb): “tidak akan membaca”.', ['madinah36', 'wiktQaraa']),
    ('لَمْ أَبِعْ بَيْتًا.', 'Saya tidak menjual sebuah rumah (tadi).', ['Saya tidak akan menjual sebuah rumah.', 'Juallah sebuah rumah.'],
     'لَمْ + أَبِعْ (majzūm, yā’ tengah tidak tampil): “tidak menjual (tadi)”.', ['madinah36', 'wiktBaa']),
]
H_POOL = [
    ('أَنْ تَكْتُبَ مُفِيدٌ.', 'الْكِتَابَةُ مُفِيدَةٌ.', ['الْكِتَابُ مُفِيدٌ.', 'الْقِرَاءَةُ مُفِيدَةٌ.'],
     'أَنْ تَكْتُبَ (maṣdar mu’awwal) bermakna dekat dengan maṣdar ṣarīḥ كِتَابَةٌ: “menulis itu bermanfaat”. الْكِتَابُ adalah “buku”, bukan “menulis”.', ['masdarWiki', 'wiktKataba']),
    ('أَنْ تَقْرَأَ مُفِيدٌ.', 'الْقِرَاءَةُ مُفِيدَةٌ.', ['الْكِتَابَةُ مُفِيدَةٌ.', 'الْقِرَاءَةُ كَبِيرَةٌ.'],
     'أَنْ تَقْرَأَ (maṣdar mu’awwal) dekat maknanya dengan قِرَاءَةٌ (maṣdar ṣarīḥ): “membaca itu bermanfaat”.', ['masdarWiki', 'wiktQaraa']),
    ('الْقِرَاءَةُ مُفِيدَةٌ.', 'أَنْ تَقْرَأَ مُفِيدٌ.', ['أَنْ تَكْتُبَ مُفِيدٌ.', 'لَنْ تَقْرَأَ مُفِيدٌ.'],
     'قِرَاءَةٌ (maṣdar ṣarīḥ) dapat diganti أَنْ + muḍāri‘ manṣūb dari قَرَأَ: أَنْ تَقْرَأَ.', ['masdarWiki', 'wiktQaraa']),
]


def build():
    # ---- CB-27 lesson (12): A 4, B 4, C 4
    A_L = [('kataba', '2ms'), ('jalasa', '2fs'), ('fataha', '2mp'), ('bana', '2ms')]
    for i, (vb, pr) in enumerate(A_L, 1):
        type_a('amr-lesson', 'm7-amr-form', i, vb, pr, i % 3, 'guided' if i <= 2 else 'transfer')
    for i, item in enumerate(B_POOL[:4], 1):
        hand('amr-lesson', 'm7-amr-read', i, 'guided' if i <= 2 else 'transfer', 'Perintah atau larangan',
             item[0], M, item[1], item[2], (i + 1) % 3, item[3], item[4])
    C_L = [('fataha', '2fs'), ('kataba', '2mp'), ('baa', '2fs'), ('bana', '2mp')]
    for i, (vb, pr) in enumerate(C_L, 1):
        type_c('amr-lesson', 'm7-amr-who', i, vb, pr, i % 3, 'transfer')
    # ---- CB-27 checkpoint (20): A 8, B 6, C 6
    A_C = [('fataha', '2ms'), ('wajada', '2mp'), ('baa', '2mp'), ('qaraa', '2ms'),
           ('qaraa', '2fs'), ('jalasa', '2mp'), ('fataha', '2fs'), ('bana', '2fs')]
    for i, (vb, pr) in enumerate(A_C, 1):
        type_a('amr-check', 'amr-form', i, vb, pr, (i + 1) % 3, 'transfer')
    for i, item in enumerate(B_POOL[4:], 1):
        hand('amr-check', 'amr-read', i, 'transfer', 'Perintah atau larangan', item[0], M,
             item[1], item[2], (i + 2) % 3, item[3], item[4])
    C_C = [('jalasa', '2mp'), ('bana', '2ms'), ('qaraa', '2fs'), ('wajada', '2mp'), ('kataba', '2fs'), ('fataha', '2ms')]
    for i, (vb, pr) in enumerate(C_C, 1):
        type_c('amr-check', 'amr-who', i, vb, pr, (i + 2) % 3, 'transfer')

    S = {
        '1s': dict(ar='أَنَا', id='Saya'),
        '2ms': dict(ar='أَنْتَ', id='Kamu (laki-laki)'),
        '3ms': dict(ar='هُوَ', id='Dia (laki-laki)'),
        '2fs': dict(ar='أَنْتِ', id='Kamu (perempuan)'),
        '3mp': dict(ar='الطُّلَّابُ', id='Para murid'),
        '3md': dict(ar='هُمَا', id='Mereka berdua'),
        '2mp': dict(ar='أَنْتُمْ', id='Kalian (laki-laki)'),
    }
    # ---- CB-28 lesson (12): lan 3, lam 3, khamsah 2, meaning 3, masdar 1
    for i, (vb, pr) in enumerate([('kataba', '1s'), ('baa', '3ms'), ('wajada', '2ms')], 1):
        type_mood('modus-lesson', 'm7-lan-form', i, 'lan', vb, pr, S[pr], i % 3, 'guided' if i == 1 else 'transfer')
    for i, (vb, pr) in enumerate([('jalasa', '2ms'), ('bana', '3ms'), ('qaraa', '1s')], 1):
        type_mood('modus-lesson', 'm7-lam-form', i, 'lam', vb, pr, S[pr], (i + 1) % 3, 'transfer')
    type_khamsah('modus-lesson', 'm7-khamsah', 1, 'lan', 'kataba', '3mp', S['3mp'], '3ms', 0, 'guided')
    type_khamsah('modus-lesson', 'm7-khamsah', 2, 'lam', 'fataha', '2fs', S['2fs'], '2ms', 1, 'transfer')
    for i, item in enumerate(G_POOL[:3], 1):
        hand('modus-lesson', 'm7-modus-read', i, 'guided' if i == 1 else 'transfer', 'Arti kalimat dengan partikel',
             item[0], M, item[1], item[2], (i + 1) % 3, item[3], item[4])
    hand('modus-lesson', 'm7-masdar', 1, 'transfer', 'Maṣdar ṣarīḥ dan maṣdar mu’awwal', H_POOL[0][0],
         'Kalimat mana yang maknanya paling dekat?', H_POOL[0][1], H_POOL[0][2], 2, H_POOL[0][3], H_POOL[0][4])
    # ---- CB-28 checkpoint (20): lan 4, lam 4, khamsah 4, meaning 6, masdar 2
    for i, (vb, pr) in enumerate([('jalasa', '3ms'), ('fataha', '2ms'), ('bana', '1s'), ('qaraa', '3ms')], 1):
        # ensure subject differs from lesson items
        type_mood('modus-check', 'lan-form', i, 'lan', vb, pr, S[pr], (i + 1) % 3, 'transfer')
    for i, (vb, pr) in enumerate([('kataba', '3ms'), ('baa', '1s'), ('wajada', '3ms'), ('fataha', '2ms')], 1):
        type_mood('modus-check', 'lam-form', i, 'lam', vb, pr, S[pr], (i + 2) % 3, 'transfer')
    for i, (p, vb, pr, wr) in enumerate([
        ('lan', 'fataha', '3mp', '3ms'), ('lam', 'qaraa', '3md', '3ms'),
        ('lan', 'kataba', '3md', '3ms'), ('lam', 'kataba', '2fs', '2ms'),
    ], 1):
        type_khamsah('modus-check', 'khamsah', i, p, vb, pr, S[pr], wr, i % 3, 'transfer')
    for i, item in enumerate(G_POOL[3:], 1):
        hand('modus-check', 'modus-read', i, 'transfer', 'Arti kalimat dengan partikel',
             item[0], M, item[1], item[2], (i + 1) % 3, item[3], item[4])
    for i, item in enumerate(H_POOL[1:], 1):
        hand('modus-check', 'masdar', i, 'transfer', 'Maṣdar ṣarīḥ dan maṣdar mu’awwal', item[0],
             'Kalimat mana yang maknanya paling dekat?', item[1], item[2], (i + 1) % 3, item[3], item[4])


build()

# --- checks
buckets = {}
for b, item in out:
    buckets.setdefault(b, []).append(item)
expected = {'amr-lesson': 12, 'amr-check': 20, 'modus-lesson': 12, 'modus-check': 20}
for k, n in expected.items():
    assert len(buckets[k]) == n, (k, len(buckets[k]))
all_items = [i for _, i in out]
assert len({i['id'] for i in all_items}) == len(all_items), 'duplicate ids'
assert len({i['arabic'] for i in all_items}) == len(all_items), \
    [a for a in {i['arabic'] for i in all_items} if sum(1 for j in all_items if j['arabic'] == a) > 1]


def ts_str(s):
    return json.dumps(s, ensure_ascii=False)


def emit_item(i):
    srcs = ', '.join(ts_str(k) for k in i['sources'])
    return (
        f"\tquestion(\n\t\t{ts_str(i['id'])},\n\t\t{ts_str(i['kind'])},\n\t\t{ts_str(i['context'])},\n"
        f"\t\t{ts_str(i['arabic'])},\n\t\t{ts_str(i['prompt'])},\n"
        f"\t\t[{', '.join(ts_str(c) for c in i['choices'])}],\n\t\t{i['correct']},\n"
        f"\t\t{ts_str(i['reason'])},\n\t\t{srcs}\n\t)"
    )


names = {
    'amr-lesson': ('perintahMeaningQuestions', 'CB-27: 12 prompts for the lesson on commands and prohibitions.'),
    'modus-lesson': ('modusMeaningQuestions', 'CB-28: 12 prompts for the lesson on the mood after a particle.'),
    'amr-check': ('amrCheckpointQuestions', 'CB-27: 20 transfer prompts for the stage 7 checkpoint.'),
    'modus-check': ('modusCheckpointQuestions', 'CB-28: 20 transfer prompts for the stage 7 checkpoint.'),
}
sources_ts = '''const wikt = (lemma: string, slug: string, what: string) => ({
	label: `Wiktionary · tabel konjugasi ${lemma} (${what})`,
	href: `https://en.wiktionary.org/wiki/${slug}`,
	usageType: 'independent-original' as const
});
export const modusSources = {
	madinah36: {
		label: 'Madinah Arabic · Declension of the Present Verb (pelajaran 36)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-36/part-1',
		usageType: 'independent-original'
	},
	madinah37: {
		label: 'Madinah Arabic · Declension of the Five Verbs (pelajaran 37)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-37/part-1',
		usageType: 'independent-original'
	},
	madinah40: {
		label: 'Madinah Arabic · Indeclension of the Imperative Verb (pelajaran 40)',
		href: 'https://madinaharabic.com/free-content/grammar/lesson-40/part-1',
		usageType: 'independent-original'
	},
	ajurrumiyyah: {
		label: 'Al-Ājurrūmiyyah (Wikisource Arab) · Bāb ma‘rifat ‘alāmāt al-i‘rāb dan Bāb al-af‘āl',
		href: 'https://ar.wikisource.org/wiki/%D8%A7%D9%84%D8%A2%D8%AC%D8%B1%D9%88%D9%85%D9%8A%D8%A9_%D9%81%D9%8A_%D8%A7%D9%84%D9%86%D8%AD%D9%88',
		usageType: 'independent-original'
	},
	masdarWiki: {
		label: 'Wikipedia Arab · المصدر المؤول',
		href: 'https://ar.wikipedia.org/wiki/%D9%85%D8%B5%D8%AF%D8%B1_%D9%85%D8%A4%D9%88%D9%84',
		usageType: 'independent-original'
	},
	wiktKataba: wikt('كَتَبَ', '%D9%83%D8%AA%D8%A8', 'amr dan muḍāri‘'),
	wiktJalasa: wikt('جَلَسَ', '%D8%AC%D9%84%D8%B3', 'amr dan muḍāri‘'),
	wiktFataha: wikt('فَتَحَ', '%D9%81%D8%AA%D8%AD', 'amr dan muḍāri‘'),
	wiktQaraa: wikt('قَرَأَ', '%D9%82%D8%B1%D8%A3', 'amr dan muḍāri‘'),
	wiktBana: wikt('بَنَى', '%D8%A8%D9%86%D9%89', 'amr dan muḍāri‘'),
	wiktBaa: wikt('بَاعَ', '%D8%A8%D8%A7%D8%B9', 'amr dan muḍāri‘'),
	wiktWajada: wikt('وَجَدَ', '%D9%88%D8%AC%D8%AF', 'amr dan muḍāri‘')
} as const;

type SourceKey = keyof typeof modusSources;

const question = (
	id: string,
	kind: MeaningQuestion['kind'],
	context: string,
	arabic: string,
	prompt: string,
	choices: MeaningQuestion['choices'],
	correct: MeaningQuestion['correct'],
	reason: string,
	...keys: readonly [SourceKey, ...SourceKey[]]
): MeaningQuestion => ({
	id,
	kind,
	context,
	arabic,
	prompt,
	choices,
	correct,
	reason,
	sources: keys.map((key) => modusSources[key])
});
'''
header = '''import type { MeaningPractice, MeaningQuestion } from './types.js';

// KB-05a. Questions for the lessons on commands and on the mood of the muḍāri‘, and for the
// stage 7 checkpoint. GENERATED by scripts/build-modus-questions.py from the recorded Wiktionary
// conjugation table (data/wiktionary/verb-paradigms.json); the unit test sentence-rules-mood.spec.ts compares
// every verb form with that table. Sentences and reasons are written by the project; the sources are
// cited for forms and terms only (ADR-004 D-9, D-10).
'''
body = header + sources_ts
for key in ['amr-lesson', 'modus-lesson', 'amr-check', 'modus-check']:
    nm, doc = names[key]
    body += f"\n/** {doc} */\nexport const {nm}: MeaningPractice = [\n" + ',\n'.join(emit_item(i) for i in buckets[key]) + '\n];\n'
open(ROOT / 'src/lib/content/lessons/modus-fiil-questions.ts', 'w', encoding='utf8').write(body)
print({k: len(v) for k, v in buckets.items()})
