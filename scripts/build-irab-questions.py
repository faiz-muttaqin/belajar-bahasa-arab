#!/usr/bin/env python3
"""Generate src/lib/content/lessons/irab-questions.ts (KB-07b).

Usage: python3 scripts/build-irab-questions.py . && npx prettier --write src/lib/content/lessons/irab-questions.ts src/lib/content/lessons/irab-bank.ts
(argument: repository root). The raw output is not formatted: run prettier afterwards.

Every question asks about one word of a short sentence. The answer is fixed by the table below,
and the three choices always have three different statuses (marfu', mansub, majrur, or the three
moods of a verb), so exactly one choice is right. Each wrong choice is explained by naming the
right status. The sentences are written by the project from words already used in the kaidah
pages; sources are cited for terms only (ADR-004 D-9, D-10).
"""
import json
import sys
from pathlib import Path

ROOT = Path(sys.argv[1])

STATUS = {'R': 'Marfū‘', 'N': 'Manṣūb', 'J': 'Majrūr', 'Z': 'Majzūm'}
CAT = {'R': 'marfū‘āt', 'N': 'manṣūbāt', 'J': 'majrūrāt'}

# ---- families of kaidah, each with a short statement used in explanations
FAMILY = {
    'verbal': ('Jumlah fi‘liyyah: fā‘il dan maf‘ūl bih', 'fā‘il marfū‘ dan maf‘ūl bih manṣūb', 'g04.verbal'),
    'nominal': ('Mubtada’ dan khabar', 'mubtada’ dan khabar sama-sama marfū‘', 'g04.nominal'),
    'idafah': ('Iḍāfah: muḍāf dan muḍāf ilaih', 'muḍāf ilaih majrūr dan muḍāf tidak bertanwin', 'g01.idafah'),
    'jar': ('Ḥarf jarr dan majrūr', 'isim sesudah ḥarf jarr menjadi majrūr', 'g03.idafah-jar'),
    'kana': ('Kāna dan saudaranya', 'ism-nya marfū‘ dan khabar-nya manṣūb', 'g04.kana-sisters'),
    'inna': ('Inna dan saudaranya', 'ism-nya manṣūb dan khabar-nya marfū‘', 'g04.inna-sisters'),
    'lajins': ('Lā nāfiyah li-l-jins', 'isim nakirah sesudah لَا manṣūb tanpa tanwin', 'g04.la-jins'),
    'hal': ('Ḥāl', 'ḥāl adalah isim nakirah manṣūb yang menjelaskan keadaan', 'g05.hal-types'),
    'tamyiz': ('Tamyīz', 'tamyīz menjelaskan bilangan atau ukuran yang samar', 'g05.tamyiz-numbers'),
    'istitsna': ('Istitsnā’ dengan إِلَّا', 'mustatsnā sesudah إِلَّا pada kalimat positif manṣūb', 'g05.istitsna-edge'),
    'munada': ('Munādā', 'munādā mufrad ‘alam dan nakirah maqṣūdah mabnī pada ḍamma, sedangkan nakirah ghayr maqṣūdah, muḍāf dan syibh muḍāf manṣūb', 'g04.munada'),
    'athaf': ('‘Aṭf', 'ma‘ṭūf mengikuti kasus kata yang dihubungkannya', 'g05.coordination'),
    'naat': ('Na‘t mengikuti man‘ūt', 'na‘t mengikuti kasus, jenis dan jumlah man‘ūt', 'g03.naat-agreement'),
    'asma': ('Al-asmā’ al-khamsa', 'beberapa isim (lima menurut nama kaidah ini, enam menurut Al-Ājurrūmiyyah dan Madinah Arabic yang menyertakan هَنٌ) memakai wāw, alif dan yā’ sebagai tanda i‘rab', 'g03.asma-khamsa'),
    'jamak': ('Mutsanna dan jamak mudzakkar sālim', 'mutsanna dan jamak sālim memakai huruf sebagai tanda i‘rab, dan عِشْرُونَ serta saudaranya diperlakukan seperti jamak mudzakkar sālim (mulḥaq)', 'g03.jumlah-dan-gender'),
    'lan': ('Lan + muḍāri‘ manṣūb', 'muḍāri‘ sesudah لَنْ manṣūb', 'g04.lan-mansub'),
    'lam': ('Lam + muḍāri‘ majzūm', 'muḍāri‘ sesudah لَمْ majzūm', 'g04.lam-majzum'),
    'plain': ('Muḍāri‘ marfū‘ tanpa partikel', 'muḍāri‘ marfū‘ bila tidak didahului pemaṣab atau pejazm', 'g04.negation'),
}
# Families that can never explain a given one (used as wrong choices).
WRONG = {
    'jar': ['kana', 'hal'], 'verbal': ['kana', 'lajins'], 'nominal': ['verbal', 'hal'], 'idafah': ['kana', 'hal'],
    'kana': ['verbal', 'tamyiz'], 'inna': ['kana', 'hal'], 'lajins': ['kana', 'munada'],
    'hal': ['kana', 'idafah'], 'tamyiz': ['kana', 'munada'], 'istitsna': ['nominal', 'kana'],
    'munada': ['inna', 'verbal'], 'athaf': ['hal', 'kana'], 'naat': ['verbal', 'kana'],
    'asma': ['kana', 'munada'], 'jamak': ['kana', 'munada'], 'lan': ['kana', 'idafah'],
    'lam': ['inna', 'idafah'], 'plain': ['lajins', 'idafah'],
}

# ---- sentence bank. Token: ar, gloss, and (when askable) a dict with status, fn, sign, why, fam, tanwin
def t(ar, gloss, status=None, fn=None, sign=None, why=None, fam=None, tw=False, verb=False, tabi=None, sh=None, src=()):
    return dict(ar=ar, gloss=gloss, status=status, fn=fn, sign=sign, why=why, fam=fam, tw=tw, verb=verb, tabi=tabi, sh=sh, src=list(src))

S = {}
def sent(sid, tokens, tr):
    S[sid] = dict(id=sid, tokens=tokens, tr=tr)

sent('S01', [t('قَرَأَ', 'membaca'), t('الطَّالِبُ', 'murid itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan membaca dan disebut sesudah fi‘il', 'verbal'),
             t('الْكِتَابَ', 'buku itu', 'N', 'maf‘ūl bih', 'fatḥa', 'ia yang dibaca, objek langsung dari fi‘il', 'verbal'),
             t('فِي', 'di'), t('الْمَكْتَبَةِ', 'perpustakaan itu', 'J', 'majrūr oleh ḥarf jarr', 'kasra', 'ia didahului ḥarf jarr فِي', 'jar')],
     'Murid itu membaca buku itu di perpustakaan.')
sent('S02', [t('كَتَبَ', 'menulis'), t('الْمُعَلِّمُ', 'guru itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan menulis', 'verbal'),
             t('دَرْسًا', 'sebuah pelajaran', 'N', 'maf‘ūl bih', 'tanwin fatḥ', 'ia yang ditulis, objek langsung, dan nakirah sehingga bertanwin', 'verbal', True),
             t('جَدِيدًا', 'yang baru', 'N', 'na‘t', 'tanwin fatḥ', 'ia sifat dari دَرْسًا dan mengikuti kasus manṣūb-nya', 'naat', True, tabi='naat')],
     'Guru itu menulis pelajaran yang baru.')
sent('S03', [t('فَتَحَ', 'membuka'), t('الْمُعَلِّمُ', 'guru itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan membuka', 'verbal'),
             t('بَابَ', 'pintu', 'N', 'maf‘ūl bih sekaligus muḍāf', 'fatḥa', 'ia yang dibuka dan diberi iḍāfah ke الْمَدْرَسَةِ, sehingga tidak bertanwin', 'verbal'),
             t('الْمَدْرَسَةِ', 'sekolah itu', 'J', 'muḍāf ilaih', 'kasra', 'ia isim yang dimiliki dan dijarrkan oleh muḍāf (iḍāfah)', 'idafah')],
     'Guru itu membuka pintu sekolah.')
sent('S04', [t('جَلَسَ', 'duduk'), t('الطَّالِبُ', 'murid itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan duduk', 'verbal'),
             t('فِي', 'di'), t('الْبَيْتِ', 'rumah itu', 'J', 'majrūr oleh ḥarf jarr', 'kasra', 'ia didahului ḥarf jarr فِي', 'jar')],
     'Murid itu duduk di rumah.')
sent('S05', [t('الْبَابُ', 'pintu itu', 'R', 'mubtada’', 'ḍamma', 'ia pokok pembicaraan di awal kalimat nominal', 'nominal'),
             t('كَبِيرٌ', 'besar', 'R', 'khabar', 'tanwin ḍamm', 'ia kabar tentang الْبَابُ dan nakirah', 'nominal', True)],
     'Pintu itu besar.')
sent('S06', [t('كِتَابُ', 'buku', 'R', 'mubtada’ sekaligus muḍāf', 'ḍamma', 'ia pokok kalimat dan diberi iḍāfah ke الطَّالِبِ, sehingga tidak bertanwin', 'nominal'),
             t('الطَّالِبِ', 'murid itu', 'J', 'muḍāf ilaih', 'kasra', 'ia isim yang dimiliki dan dijarrkan oleh muḍāf (iḍāfah)', 'idafah'),
             t('جَدِيدٌ', 'baru', 'R', 'khabar', 'tanwin ḍamm', 'ia kabar tentang كِتَابُ الطَّالِبِ', 'nominal', True)],
     'Buku murid itu baru.')
sent('S07', [t('كَانَ', 'adalah (dahulu)'), t('الْبَابُ', 'pintu itu', 'R', 'ism kāna', 'ḍamma', 'ism kāna tetap marfū‘', 'kana'),
             t('مَفْتُوحًا', 'terbuka', 'N', 'khabar kāna', 'tanwin fatḥ', 'khabar kāna menjadi manṣūb', 'kana', True)],
     'Pintu itu dahulu terbuka.')
sent('S08', [t('كَانَ', 'adalah (dahulu)'), t('الدَّرْسُ', 'pelajaran itu', 'R', 'ism kāna', 'ḍamma', 'ism kāna tetap marfū‘', 'kana'),
             t('سَهْلًا', 'mudah', 'N', 'khabar kāna', 'tanwin fatḥ', 'khabar kāna menjadi manṣūb', 'kana', True)],
     'Pelajaran itu dahulu mudah.')
sent('S09', [t('لَيْسَ', 'tidak'), t('الْكِتَابُ', 'buku itu', 'R', 'ism laysa', 'ḍamma', 'ism laysa tetap marfū‘', 'kana'),
             t('كَبِيرًا', 'besar', 'N', 'khabar laysa', 'tanwin fatḥ', 'khabar laysa menjadi manṣūb', 'kana', True)],
     'Buku itu tidak besar.')
sent('S10', [t('إِنَّ', 'sesungguhnya'), t('الْبَيْتَ', 'rumah itu', 'N', 'ism inna', 'fatḥa', 'ism inna menjadi manṣūb', 'inna'),
             t('كَبِيرٌ', 'besar', 'R', 'khabar inna', 'tanwin ḍamm', 'khabar inna tetap marfū‘', 'inna', True)],
     'Sesungguhnya rumah itu besar.')
sent('S11', [t('لَعَلَّ', 'mudah-mudahan'), t('الْمُعَلِّمَ', 'guru itu', 'N', 'ism la‘alla', 'fatḥa', 'ism la‘alla menjadi manṣūb', 'inna'),
             t('حَاضِرٌ', 'hadir', 'R', 'khabar la‘alla', 'tanwin ḍamm', 'khabar tetap marfū‘', 'inna', True)],
     'Mudah-mudahan guru itu hadir.')
sent('S12', [t('لَا', 'tidak ada', None, 'ḥarf nafi li-l-jins', None, 'لَا menafikan seluruh jenis isim sesudahnya', 'lajins'),
             t('كِتَابَ', 'buku', 'N', 'ism lā', 'fatḥa tanpa tanwin', 'ism lā nakirah manṣūb tanpa tanwin', 'lajins', sh='Isim nakirah tanpa tanwin karena menjadi ism lā.'),
             t('فِي', 'di'), t('الْحَقِيبَةِ', 'tas itu', 'J', 'majrūr oleh ḥarf jarr', 'kasra', 'ia didahului ḥarf jarr فِي', 'jar')],
     'Tidak ada buku sama sekali di dalam tas.')
sent('S13', [t('لَا', 'tidak ada'), t('قَلَمَ', 'pena', 'N', 'ism lā', 'fatḥa tanpa tanwin', 'ism lā nakirah manṣūb tanpa tanwin', 'lajins'),
             t('فِي', 'di'), t('الْبَيْتِ', 'rumah itu', 'J', 'majrūr oleh ḥarf jarr', 'kasra', 'ia didahului ḥarf jarr فِي', 'jar')],
     'Tidak ada pena sama sekali di dalam rumah.')
sent('S14', [t('كَتَبَ', 'menulis'), t('الطُّلَّابُ', 'para murid', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan menulis', 'verbal'),
             t('الدَّرْسَ', 'pelajaran itu', 'N', 'maf‘ūl bih', 'fatḥa', 'ia yang ditulis', 'verbal'),
             t('إِلَّا', 'kecuali'), t('طَالِبًا', 'seorang murid', 'N', 'mustatsnā', 'tanwin fatḥ', 'ia disebut sesudah إِلَّا pada kalimat yang positif dan lengkap', 'istitsna', True)],
     'Para murid menulis pelajaran itu kecuali seorang murid.')
sent('S15', [t('جَلَسَ', 'duduk'), t('الطُّلَّابُ', 'para murid', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan duduk', 'verbal'),
             t('إِلَّا', 'kecuali'), t('طَالِبًا', 'seorang murid', 'N', 'mustatsnā', 'tanwin fatḥ', 'ia disebut sesudah إِلَّا pada kalimat yang positif dan lengkap', 'istitsna', True)],
     'Para murid duduk kecuali seorang murid.')
sent('S16', [t('جَاءَ', 'datang'), t('الْمُعَلِّمُ', 'guru itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan datang', 'verbal'),
             t('فَرِحًا', 'dengan senang', 'N', 'ḥāl', 'tanwin fatḥ', 'ia nakirah yang menjelaskan keadaan guru saat datang', 'hal', True)],
     'Guru itu datang dengan senang.')
sent('S17', [t('جَلَسَ', 'duduk'), t('الطَّالِبُ', 'murid itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan duduk', 'verbal'),
             t('مُبْتَسِمًا', 'sambil tersenyum', 'N', 'ḥāl', 'tanwin fatḥ', 'ia nakirah yang menjelaskan keadaan murid saat duduk', 'hal', True)],
     'Murid itu duduk sambil tersenyum.')
sent('S18', [t('اشْتَرَيْتُ', 'saya membeli'), t('عِشْرِينَ', 'dua puluh', 'N', 'maf‘ūl bih', 'yā’ (diperlakukan seperti jamak mudzakkar sālim)', 'ia yang dibeli; عِشْرِينَ diperlakukan seperti jamak mudzakkar sālim (mulḥaq) dan memakai yā’ pada naṣb', 'jamak', sh='Bilangan puluhan; bentuknya diperlakukan seperti jamak mudzakkar sālim (mulḥaq).'),
             t('قَلَمًا', 'pena', 'N', 'tamyīz', 'tanwin fatḥ', 'ia menjelaskan bilangan yang samar dan berbentuk tunggal manṣūb', 'tamyiz', True)],
     'Saya membeli dua puluh pena.')
sent('S19', [t('اشْتَرَيْتُ', 'saya membeli'), t('ثَلَاثَةَ', 'tiga', 'N', 'maf‘ūl bih sekaligus muḍāf', 'fatḥa', 'ia yang dibeli dan diberi iḍāfah ke أَقْلَامٍ', 'verbal'),
             t('أَقْلَامٍ', 'pena-pena', 'J', 'muḍāf ilaih (yang dihitung)', 'tanwin kasr', 'bilangan tiga sampai sepuluh diberi iḍāfah ke yang dihitung, yang berbentuk jamak majrūr', 'idafah', True)],
     'Saya membeli tiga pena.')
sent('S20', [t('يَا', 'wahai'), t('طَالِبُ', 'murid', None, 'munādā', 'ḍamma', 'munādā mufrad nakirah maqṣūdah mabnī pada ḍamma tanpa tanwin, di tempat naṣb', 'munada'),
             t('الْبَابُ', 'pintu itu', 'R', 'mubtada’', 'ḍamma', 'ia pokok kalimat nominal sesudah seruan', 'nominal'),
             t('مَفْتُوحٌ', 'terbuka', 'R', 'khabar', 'tanwin ḍamm', 'ia kabar tentang الْبَابُ', 'nominal', True)],
     'Hai murid, pintu itu terbuka.')
sent('S21', [t('قَرَأَ', 'membaca'), t('الطَّالِبُ', 'murid itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan membaca', 'verbal'),
             t('الْكِتَابَ', 'buku itu', 'N', 'maf‘ūl bih', 'fatḥa', 'ia yang dibaca', 'verbal'),
             t('وَ', 'dan'), t('الدَّرْسَ', 'pelajaran itu', 'N', 'ma‘ṭūf', 'fatḥa', 'ia dihubungkan dengan وَ ke الْكِتَابَ dan mengikuti kasus manṣūb-nya', 'athaf', tabi='athaf')],
     'Murid itu membaca buku dan pelajaran itu.')
sent('S22', [t('جَلَسَ', 'duduk'), t('الطَّالِبُ', 'murid itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan duduk', 'verbal'),
             t('وَ', 'dan'), t('الْمُعَلِّمُ', 'guru itu', 'R', 'ma‘ṭūf', 'ḍamma', 'ia dihubungkan dengan وَ ke الطَّالِبُ dan mengikuti kasus marfū‘-nya', 'athaf', tabi='athaf'),
             t('فِي', 'di'), t('الصَّفِّ', 'kelas itu', 'J', 'majrūr oleh ḥarf jarr', 'kasra', 'ia didahului ḥarf jarr فِي', 'jar')],
     'Murid dan guru itu duduk di kelas.')
sent('S23', [t('الطَّالِبُ', 'murid itu', 'R', 'mubtada’', 'ḍamma', 'ia pokok kalimat nominal', 'nominal'),
             t('الْكَبِيرُ', 'yang besar', 'R', 'na‘t', 'ḍamma', 'ia sifat dari الطَّالِبُ dan mengikuti kasus marfū‘-nya', 'naat', tabi='naat'),
             t('فِي', 'di'), t('الْبَيْتِ', 'rumah itu', 'J', 'majrūr oleh ḥarf jarr', 'kasra', 'ia didahului ḥarf jarr فِي', 'jar')],
     'Murid yang besar itu ada di rumah.')
sent('S24', [t('كَتَبْتُ', 'saya menulis'), t('فِي', 'di'), t('الدَّفْتَرِ', 'buku catatan itu', 'J', 'majrūr oleh ḥarf jarr', 'kasra', 'ia didahului ḥarf jarr فِي', 'jar'),
             t('الْجَدِيدِ', 'yang baru', 'J', 'na‘t', 'kasra', 'ia sifat dari الدَّفْتَرِ dan mengikuti kasus majrūr-nya', 'naat', tabi='naat')],
     'Saya menulis di buku catatan yang baru.')
sent('S25', [t('كَتَبَ', 'menulis'), t('أَبُو', 'ayah', 'R', 'fā‘il sekaligus muḍāf', 'wāw (al-asmā’ al-khamsa)', 'ia pelaku perbuatan menulis; al-asmā’ al-khamsa memakai wāw pada rafa‘', 'asma'),
             t('الطَّالِبِ', 'murid itu', 'J', 'muḍāf ilaih', 'kasra', 'ia isim yang dimiliki dan dijarrkan oleh muḍāf (iḍāfah)', 'idafah'),
             t('دَرْسًا', 'sebuah pelajaran', 'N', 'maf‘ūl bih', 'tanwin fatḥ', 'ia yang ditulis, nakirah', 'verbal', True)],
     'Ayah murid itu menulis sebuah pelajaran.')
sent('S26', [t('جَلَسَ', 'duduk'), t('الطَّالِبُ', 'murid itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan duduk', 'verbal'),
             t('فِي', 'di'), t('بَيْتِ', 'rumah', 'J', 'majrūr sekaligus muḍāf', 'kasra', 'ia didahului ḥarf jarr فِي dan diberi iḍāfah ke أَبِيهِ', 'jar'),
             t('أَبِيهِ', 'ayahnya', 'J', 'muḍāf ilaih', 'yā’ (al-asmā’ al-khamsa)', 'ia isim yang dimiliki; al-asmā’ al-khamsa memakai yā’ pada jarr', 'asma')],
     'Murid itu duduk di rumah ayahnya.')
sent('S27', [t('قَرَأَ', 'membaca'), t('الطَّالِبَانِ', 'dua murid', 'R', 'fā‘il', 'alif (mutsanna)', 'ia pelaku perbuatan membaca; mutsanna memakai alif pada rafa‘', 'jamak', src=['madinah55']),
             t('الْكِتَابَ', 'buku itu', 'N', 'maf‘ūl bih', 'fatḥa', 'ia yang dibaca', 'verbal')],
     'Dua murid itu membaca buku itu.')
sent('S28', [t('الْمُعَلِّمُونَ', 'para guru', 'R', 'mubtada’', 'wāw (jamak mudzakkar sālim)', 'ia pokok kalimat nominal; jamak mudzakkar sālim memakai wāw pada rafa‘', 'jamak', src=['madinah56']),
             t('فِي', 'di'), t('الْمَدْرَسَةِ', 'sekolah itu', 'J', 'majrūr oleh ḥarf jarr', 'kasra', 'ia didahului ḥarf jarr فِي', 'jar')],
     'Para guru ada di sekolah.')
sent('S29', [t('لَنْ', 'tidak akan'), t('يَكْتُبَ', 'menulis', 'N', 'muḍāri‘ manṣūb', 'fatḥa', 'ia didahului لَنْ yang menaṣabkan muḍāri‘', 'lan', verb=True),
             t('الطَّالِبُ', 'murid itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan menulis', 'verbal'),
             t('الدَّرْسَ', 'pelajaran itu', 'N', 'maf‘ūl bih', 'fatḥa', 'ia yang ditulis', 'verbal')],
     'Murid itu tidak akan menulis pelajaran itu.')
sent('S30', [t('الطَّالِبُ', 'murid itu', 'R', 'mubtada’', 'ḍamma', 'ia pokok kalimat', 'nominal'), t('لَمْ', 'tidak (lampau)'),
             t('يَجْلِسْ', 'duduk', 'Z', 'muḍāri‘ majzūm', 'sukūn', 'ia didahului لَمْ yang menjazmkan muḍāri‘', 'lam', verb=True), t('هُنَا', 'di sini')],
     'Murid itu tidak duduk di sini (tadi).')
sent('S31', [t('يَكْتُبُ', 'menulis', 'R', 'muḍāri‘ marfū‘', 'ḍamma', 'tidak ada pemaṣab atau pejazm sebelumnya', 'plain', verb=True),
             t('الطَّالِبُ', 'murid itu', 'R', 'fā‘il', 'ḍamma', 'ia pelaku perbuatan menulis', 'verbal'),
             t('الدَّرْسَ', 'pelajaran itu', 'N', 'maf‘ūl bih', 'fatḥa', 'ia yang ditulis', 'verbal')],
     'Murid itu menulis pelajaran.')

# ---- selection plan: (sentence, word) pairs, each used once in the whole file
PLAN = {
    'irab-lesson': [('S01', 'الْكِتَابَ'), ('S02', 'الْمُعَلِّمُ'), ('S04', 'الْبَيْتِ'), ('S07', 'مَفْتُوحًا'), ('S10', 'الْبَيْتَ'), ('S31', 'يَكْتُبُ')],
    'irab-check': [('S01', 'الطَّالِبُ'), ('S02', 'دَرْسًا'), ('S03', 'بَابَ'), ('S03', 'الْمَدْرَسَةِ'), ('S05', 'كَبِيرٌ'), ('S06', 'كِتَابُ'),
                   ('S06', 'الطَّالِبِ'), ('S08', 'سَهْلًا'), ('S09', 'كَبِيرًا'), ('S10', 'كَبِيرٌ'), ('S11', 'الْمُعَلِّمَ'), ('S12', 'كِتَابَ'),
                   ('S14', 'طَالِبًا'), ('S16', 'فَرِحًا'), ('S18', 'قَلَمًا'), ('S19', 'أَقْلَامٍ'), ('S25', 'أَبُو'), ('S27', 'الطَّالِبَانِ'),
                   ('S29', 'يَكْتُبَ'), ('S30', 'يَجْلِسْ')],
    'peta-lesson-cat': [('S03', 'الْمُعَلِّمُ'), ('S05', 'الْبَابُ'), ('S13', 'قَلَمَ'), ('S26', 'أَبِيهِ')],
    'peta-lesson-kaidah': [('S07', 'الْبَابُ'), ('S20', 'طَالِبُ')],
    'peta-lesson-tabi': [('S02', 'جَدِيدًا'), ('S21', 'الدَّرْسَ')],
    'peta-check-cat': [('S08', 'الدَّرْسُ'), ('S09', 'الْكِتَابُ'), ('S12', 'الْحَقِيبَةِ'), ('S15', 'طَالِبًا'), ('S17', 'مُبْتَسِمًا'),
                       ('S19', 'ثَلَاثَةَ'), ('S26', 'بَيْتِ'), ('S28', 'الْمَدْرَسَةِ')],
    'peta-check-kaidah': [('S11', 'حَاضِرٌ'), ('S14', 'الطُّلَّابُ'), ('S16', 'الْمُعَلِّمُ'), ('S18', 'عِشْرِينَ'), ('S20', 'الْبَابُ'),
                          ('S25', 'الطَّالِبِ'), ('S28', 'الْمُعَلِّمُونَ'), ('S29', 'الدَّرْسَ'), ('S12', 'لَا')],
    'peta-check-tabi': [('S22', 'الْمُعَلِّمُ'), ('S23', 'الْكَبِيرُ'), ('S24', 'الْجَدِيدِ')],
}

SRC = {
    'aj': 'ajurrumiyyah', 'md36': 'madinah36', 'md37': 'madinah37', 'md58': 'madinah58', 'md59': 'madinah59',
    'md60': 'madinah60', 'md61': 'madinah61', 'md64': 'madinah64', 'md66': 'madinah66',
}
# source keys per family (always the Ājurrūmiyyah chapter list plus one Madinah lesson)
FAM_SRC = {
    'verbal': ['ajurrumiyyah', 'madinah64', 'madinah66'], 'nominal': ['ajurrumiyyah'], 'idafah': ['ajurrumiyyah', 'madinah5'], 'jar': ['ajurrumiyyah'],
    'kana': ['ajurrumiyyah', 'madinah59'], 'inna': ['ajurrumiyyah', 'madinah60'], 'lajins': ['ajurrumiyyah', 'madinah61'],
    'hal': ['ajurrumiyyah'], 'tamyiz': ['ajurrumiyyah'], 'istitsna': ['ajurrumiyyah'],
    'munada': ['ajurrumiyyah'], 'athaf': ['ajurrumiyyah'], 'naat': ['ajurrumiyyah', 'madinah9'],
    'asma': ['ajurrumiyyah', 'madinah57'], 'jamak': ['ajurrumiyyah'], 'lan': ['ajurrumiyyah', 'madinah36'],
    'lam': ['ajurrumiyyah', 'madinah36'], 'plain': ['ajurrumiyyah', 'madinah36'],
}

out = []  # (bucket, item)
used = set()


def find(sid, word):
    s = S[sid]
    for tok in s['tokens']:
        if tok['ar'] == word:
            return s, tok
    raise KeyError((sid, word))


def mark(s, tok):
    out_ = ''
    for x in s['tokens']:
        word = '«' + x['ar'] + '»' if x is tok else x['ar']
        # The conjunction وَ is written attached to the next word.
        out_ += word if out_.endswith('وَ') or not out_ else ' ' + word
    return out_ + '.'


def rotate(correct, wrongs, slot):
    items = list(wrongs)
    items.insert(slot, correct)
    return items, slot


def add(bucket, id_, kind, context, arabic, prompt, choices, correct, reason, sources):
    assert len(choices) == 3 and len(set(choices)) == 3, (id_, choices)
    out.append((bucket, dict(id=id_, kind=kind, context=context, arabic=arabic, prompt=prompt,
                             choices=choices, correct=correct, reason=reason, sources=sources)))


def srcs(tok_family, extra=()):
    keys = list(dict.fromkeys(list(FAM_SRC[tok_family]) + list(extra)))
    return keys


def tok_srcs(tok):
    return srcs(tok['fam'], tok.get('src') or ())


def irab_item(bucket, n, kind, sid, word, slot):
    key = (sid, word)
    assert key not in used, key
    used.add(key)
    s, tok = find(sid, word)
    assert tok['status'], key
    label = lambda st, fn, sign: f"{STATUS[st]} ({sign}) · {fn}"
    correct = label(tok['status'], tok['fn'], tok['sign'])
    if tok['verb']:
        pool = [('R', 'ḍamma'), ('N', 'fatḥa'), ('Z', 'sukūn')]
        wrong = [(st, sg) for st, sg in pool if st != tok['status']]
        wrongs = [f"Muḍāri‘ {STATUS[st].lower()} ({sg})".replace('marfū‘', 'marfū‘').replace('Muḍāri‘ marfū‘', 'Muḍāri‘ marfū‘') for st, sg in wrong]
        correct = f"Muḍāri‘ {STATUS[tok['status']].lower()} ({tok['sign']})"
        wrong_status = [st for st, _ in wrong]
    else:
        tw = tok['tw']
        pool = {
            'R': ('R', 'tanwin ḍamm' if tw else 'ḍamma', 'khabar' if tw else 'fā‘il'),
            'N': ('N', 'tanwin fatḥ' if tw else 'fatḥa', 'maf‘ūl bih'),
            'J': ('J', 'tanwin kasr' if tw else 'kasra', 'majrūr oleh ḥarf jarr'),
        }
        others = [st for st in 'RNJ' if st != tok['status']]
        wrongs = [label(*pool[st][:1], pool[st][2], pool[st][1]) for st in others]
        wrong_status = others
    choices, c = rotate(correct, wrongs, slot)
    wrong_text = ' dan '.join(f"“{w}”" for w in wrongs)
    wst = ' dan '.join(STATUS[x].lower() for x in wrong_status)
    reason = (
        f"{tok['ar']} adalah {tok['fn']}: {tok['why']}. Statusnya {STATUS[tok['status']].lower()} dengan tanda {tok['sign']}. "
        f"Pilihan {wrong_text} salah karena kata ini {STATUS[tok['status']].lower()}, bukan {wst}."
    )
    prompt = 'Apa i‘rab kata yang diberi tanda « » pada kalimat ini?'
    add(bucket, f"{n}", kind, 'I‘rab dengan alasan', mark(s, tok), prompt, choices, c, reason,
        tok_srcs(tok))


def cat_item(bucket, n, kind, sid, word, slot):
    key = (sid, word)
    assert key not in used, key
    used.add(key)
    s, tok = find(sid, word)
    assert tok['status'] in 'RNJ' and not tok['verb'], key
    names = {'R': 'Marfū‘āt (yang dirafa‘kan)', 'N': 'Manṣūbāt (yang dinaṣabkan)', 'J': 'Majrūrāt (yang dijarrkan)'}
    correct = names[tok['status']]
    wrongs = [names[x] for x in 'RNJ' if x != tok['status']]
    choices, c = rotate(correct, wrongs, slot)
    others = ' dan '.join(CAT[x] for x in 'RNJ' if x != tok['status'])
    reason = (
        f"{tok['ar']} adalah {tok['fn']} dan berstatus {STATUS[tok['status']].lower()} (tanda {tok['sign']}), "
        f"jadi masuk {CAT[tok['status']]}. Ia bukan {others}: {tok['why']}."
    )
    add(bucket, f"{n}", kind, 'Peta i‘rab: kelompok', mark(s, tok),
        'Kata yang diberi tanda « » masuk kelompok mana dalam peta i‘rab?', choices, c, reason,
        tok_srcs(tok))


def kaidah_item(bucket, n, kind, sid, word, slot):
    key = (sid, word)
    assert key not in used, key
    used.add(key)
    s, tok = find(sid, word)
    fam = tok['fam'] if tok['fam'] else None
    if word == 'لَا':
        fam = 'lajins'
    label, rule, _ = FAMILY[fam]
    w1, w2 = WRONG[fam]
    wrongs = [FAMILY[w1][0], FAMILY[w2][0]]
    choices, c = rotate(label, wrongs, slot)
    fn = tok['fn']
    reason = (
        f"{tok['ar']} berfungsi sebagai {fn}. Yang menjelaskannya adalah kaidah “{label}”: {rule}. "
        f"“{wrongs[0]}” tidak berlaku di sini: kaidah itu mengatur bahwa {FAMILY[w1][1]}. “{wrongs[1]}” juga tidak: kaidah itu mengatur bahwa {FAMILY[w2][1]}."
    )
    add(bucket, f"{n}", kind, 'Peta i‘rab: kaidah', mark(s, tok),
        'Kaidah mana yang menjelaskan kata yang diberi tanda « » (kedudukan atau tanda i‘rab-nya)?', choices, c, reason,
        tok_srcs(tok) if fam == tok['fam'] else srcs(fam))


def tabi_item(bucket, n, kind, sid, word, slot):
    key = (sid, word)
    assert key not in used, key
    used.add(key)
    s, tok = find(sid, word)
    names = {'naat': 'Na‘t (sifat)', 'athaf': '‘Aṭf (ma‘ṭūf dengan huruf penghubung)', 'tawkid': 'Tawkīd (penegasan)'}
    correct = names[tok['tabi']]
    wrongs = [v for k, v in names.items() if k != tok['tabi']]
    choices, c = rotate(correct, wrongs, slot)
    why = {
        'naat': 'ia kata sifat yang mengikuti kata yang diterangkannya tanpa huruf penghubung',
        'athaf': 'ia dihubungkan oleh huruf وَ ke kata sebelumnya',
    }[tok['tabi']]
    reason = (
        f"{tok['ar']} adalah tābi‘ ({tok['fn']}): {why}, dan mengikuti status {STATUS[tok['status']].lower()}. "
        f"Pilihan “{wrongs[0]}” dan “{wrongs[1]}” salah karena kata ini adalah {tok['fn']}."
    )
    add(bucket, f"{n}", kind, 'Peta i‘rab: tawābi‘', mark(s, tok),
        'Jenis tābi‘ apa kata yang diberi tanda « » ini?', choices, c, reason, srcs('naat') if tok['tabi'] == 'naat' else srcs('athaf'))


def build():
    for i, (sid, w) in enumerate(PLAN['irab-lesson'], 1):
        irab_item('irab-lesson', f"i9-irab-{i}", 'guided' if i <= 2 else 'transfer', sid, w, (i + 1) % 3)
    for i, (sid, w) in enumerate(PLAN['irab-check'], 1):
        irab_item('irab-check', f"irab-{i}", 'transfer', sid, w, (i + 2) % 3)
    n = 0
    for i, (sid, w) in enumerate(PLAN['peta-lesson-cat'], 1):
        cat_item('peta-lesson', f"i9-peta-kelompok-{i}", 'guided' if i <= 2 else 'transfer', sid, w, i % 3)
    for i, (sid, w) in enumerate(PLAN['peta-lesson-kaidah'], 1):
        kaidah_item('peta-lesson', f"i9-peta-kaidah-{i}", 'transfer', sid, w, (i + 1) % 3)
    for i, (sid, w) in enumerate(PLAN['peta-lesson-tabi'], 1):
        tabi_item('peta-lesson', f"i9-peta-tabi-{i}", 'transfer', sid, w, (i + 2) % 3)
    for i, (sid, w) in enumerate(PLAN['peta-check-cat'], 1):
        cat_item('peta-check', f"peta-kelompok-{i}", 'transfer', sid, w, (i + 1) % 3)
    for i, (sid, w) in enumerate(PLAN['peta-check-kaidah'], 1):
        kaidah_item('peta-check', f"peta-kaidah-{i}", 'transfer', sid, w, (i + 2) % 3)
    for i, (sid, w) in enumerate(PLAN['peta-check-tabi'], 1):
        tabi_item('peta-check', f"peta-tabi-{i}", 'transfer', sid, w, i % 3)


build()
buckets = {}
for b, item in out:
    buckets.setdefault(b, []).append(item)
expected = {'irab-lesson': 6, 'irab-check': 20, 'peta-lesson': 8, 'peta-check': 20}
for k, n in expected.items():
    assert len(buckets[k]) == n, (k, len(buckets[k]))
allitems = [i for _, i in out]
assert len({i['id'] for i in allitems}) == len(allitems)
assert len({i['arabic'] for i in allitems}) == len(allitems), 'duplicate stimulus'
for i in allitems:
    assert i['choices'][i['correct']] and len(set(i['choices'])) == 3

# ---- analysis groups for the lesson (bedah per kata)
ANALYSIS = ['S01', 'S07', 'S10', 'S12', 'S14', 'S18']
KIND = lambda tok: ('Fi‘il' if tok['ar'] in ('قَرَأَ', 'كَانَ', 'كَتَبَ', 'اشْتَرَيْتُ') else
                    'Harf' if tok['ar'] in ('فِي', 'إِنَّ', 'لَا', 'إِلَّا', 'وَ', 'لَنْ', 'لَمْ', 'يَا') else 'Isim')


def sharaf_of(tok):
    ar = tok['ar']
    if ar == 'قَرَأَ':
        return 'Fi‘il māḍī orang ketiga maskulin tunggal.'
    if ar == 'كَتَبَ':
        return 'Fi‘il māḍī orang ketiga maskulin tunggal.'
    if ar == 'كَانَ':
        return 'Fi‘il māḍī nāqiṣ (nāsikh) yang ditasrif penuh (كَانَ، يَكُونُ، كُنْ).'
    if ar == 'اشْتَرَيْتُ':
        return 'Fi‘il māḍī orang pertama tunggal; tā’ adalah pelaku “saya”.'
    if tok.get('sh'):
        return tok['sh']
    if KIND(tok) == 'Harf':
        return 'Harf: bentuknya tidak berubah.'
    if tok['ar'].startswith('ال'):
        return 'Isim tertentu dengan الْـ.'
    if tok.get('tw'):
        return 'Isim nakirah bertanwin.'
    raise SystemExit('no sharaf note for ' + tok['ar'] + ': add sh= to the token')


def nahwu_of(tok):
    if tok['status']:
        base = f"{tok['fn'][0].upper() + tok['fn'][1:]}, {STATUS[tok['status']].lower()} (tanda {tok['sign']})."
        return base + ' ' + tok['why'][0].upper() + tok['why'][1:] + '.'
    if tok.get('fn'):
        return f"{tok['fn'][0].upper() + tok['fn'][1:]}. {tok['why'][0].upper() + tok['why'][1:]}."
    return 'Kata tugas: menentukan i‘rab kata sesudahnya.' if KIND(tok) == 'Harf' else 'Fi‘il māḍī: mabnī, bentuknya tidak berubah menurut kedudukan.'


STRUCT = {
    'S01': 'Fi‘il + fā‘il + maf‘ūl bih + jar–majrūr. Dalam kalimat verbal fā‘il marfū‘, maf‘ūl bih manṣūb dan majrūr mengikuti ḥarf jarr.',
    'S07': 'Kāna + ism + khabar. Ism kāna tetap marfū‘ dan khabar-nya manṣūb.',
    'S10': 'Inna + ism + khabar. Ism inna manṣūb dan khabar-nya tetap marfū‘.',
    'S12': 'Lā nāfiyah li-l-jins + ism lā + jar–majrūr. Ism lā nakirah manṣūb tanpa tanwin.',
    'S14': 'Fi‘il + fā‘il + maf‘ūl bih + إِلَّا + mustatsnā. Mustatsnā pada kalimat positif yang lengkap manṣūb.',
    'S18': 'Fi‘il dengan pelaku “saya” + bilangan sebagai maf‘ūl bih + tamyīz. Bilangan dua puluh manṣūb dengan yā’, tamyīz tunggal manṣūb.',
}


def analysis_ts():
    groups = []
    for sid in ANALYSIS:
        s = S[sid]
        words = []
        for tok in s['tokens']:
            words.append([tok['ar'], tok['gloss'], KIND(tok), sharaf_of(tok), nahwu_of(tok)])
        groups.append(dict(words=words, structure=STRUCT[sid], translation=s['tr']))
    return groups


def ts_str(s):
    return json.dumps(s, ensure_ascii=False)


def emit_item(i):
    srcs_ = ', '.join(ts_str(k) for k in i['sources'])
    return (
        f"\tquestion(\n\t\t{ts_str(i['id'])},\n\t\t{ts_str(i['kind'])},\n\t\t{ts_str(i['context'])},\n"
        f"\t\t{ts_str(i['arabic'])},\n\t\t{ts_str(i['prompt'])},\n"
        f"\t\t[{', '.join(ts_str(c) for c in i['choices'])}],\n\t\t{i['correct']},\n"
        f"\t\t{ts_str(i['reason'])},\n\t\t{srcs_}\n\t)"
    )


header = '''import type { AnalysisGroup } from './analysis.js';
import type { MeaningPractice, MeaningQuestion } from './types.js';

// KB-07b. Questions and word-by-word analyses for the two lessons of Tahap 9 and for the Tahap 9
// checkpoint. GENERATED by scripts/build-irab-questions.py; edit the script, not this file.
// Every question names one word of a short sentence and gives three choices with three different
// statuses, so exactly one choice is right; each wrong choice is explained by naming the right
// status. Sentences, reasons and glosses are written by the project; Al-Ājurrūmiyyah and
// Madinah Arabic are cited for terms and rules only (ADR-004 D-9, D-10).
'''
sources_ts = '''const madinah = (lesson: number, title: string) => ({
	label: `Madinah Arabic · ${title} (pelajaran ${lesson})`,
	href: `https://madinaharabic.com/free-content/grammar/lesson-${lesson}/part-1`,
	usageType: 'independent-original' as const
});
export const irabSources = {
	ajurrumiyyah: {
		label: 'Al-Ājurrūmiyyah (Wikisource Arab) · Bāb marfū‘āt, manṣūbāt dan makhfūḍāt al-asmā’',
		href: 'https://ar.wikisource.org/wiki/%D8%A7%D9%84%D8%A2%D8%AC%D8%B1%D9%88%D9%85%D9%8A%D8%A9_%D9%81%D9%8A_%D8%A7%D9%84%D9%86%D8%AD%D9%88',
		usageType: 'independent-original'
	},
	madinah5: madinah(5, 'Iḍāfah'),
	madinah9: madinah(9, 'Na‘t'),
	madinah36: madinah(36, 'Declension of the Present Verb'),
	madinah55: madinah(55, 'The dual'),
	madinah56: madinah(56, 'The sound masculine plural'),
	madinah57: madinah(57, 'The six nouns'),
	madinah58: madinah(58, 'The nominal sentence'),
	madinah59: madinah(59, 'kāna and its sisters'),
	madinah60: madinah(60, 'Annuller particles (inna and its sisters)'),
	madinah61: madinah(61, 'lā of generic negation'),
	madinah64: madinah(64, 'The doer'),
	madinah66: madinah(66, 'The direct object')
} as const;

type SourceKey = keyof typeof irabSources;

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
	sources: keys.map((key) => irabSources[key])
});
'''
names = {
    'peta-lesson': ('petaIrabMeaningQuestions', 'CB-40: 8 prompts for the lesson "Peta i‘rab".'),
    'irab-lesson': ('irabMeaningQuestions', 'CB-41: 6 prompts for the lesson on i‘rab with reasons.'),
    'peta-check': ('petaCheckpointQuestions', 'CB-40: 20 transfer prompts for the Tahap 9 checkpoint.'),
    'irab-check': ('irabCheckpointQuestions', 'CB-41: 20 transfer prompts for the Tahap 9 checkpoint.'),
}
body = header + sources_ts
for key in ['peta-lesson', 'irab-lesson', 'peta-check', 'irab-check']:
    nm, doc = names[key]
    body += f"\n/** {doc} */\nexport const {nm}: MeaningPractice = [\n" + ',\n'.join(emit_item(i) for i in buckets[key]) + '\n];\n'
body += "\n/** Word-by-word i‘rab analysis of six sentences, for the lesson on i‘rab with reasons. */\nexport const irabAnalysisSentences: AnalysisGroup['sentences'] = " + json.dumps(analysis_ts(), ensure_ascii=False) + ' as unknown as AnalysisGroup[\'sentences\'];\n'
bank_ts = ("// GENERATED by scripts/build-irab-questions.py; used by the unit tests only, never imported by pages.\n"
           "/** The sentence bank behind the i‘rab questions, with the status of every askable word. */\n"
           "export const irabBank = " + json.dumps({k: v for k, v in S.items()}, ensure_ascii=False) + ' as const;\n\n'
           "/** The (sentence, word) pairs the questions ask about, per question group. */\n"
           "export const irabPlan = " + json.dumps(PLAN, ensure_ascii=False) + ' as const;\n')
(ROOT / 'src/lib/content/lessons/irab-bank.ts').write_text(bank_ts, encoding='utf8')
(ROOT / 'src/lib/content/lessons/irab-questions.ts').write_text(body, encoding='utf8')
print({k: len(v) for k, v in buckets.items()})
