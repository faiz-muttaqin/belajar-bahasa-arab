/**
 * DZ-02: daily supplications and dzikir with a dalil. The Arabic is verbatim from the pinned
 * hadith-api snapshot (data/third-party/), byte for byte; translations, word breakdowns and notes
 * are written by the project. No Qur'an text or Qur'an translation is shipped (ADR-004 D-3): whole
 * surahs are references only, and Qur'an words quoted in a hadith carry no project translation. Ḥiṣn al-Muslim is only an index that helped find hadiths (registry
 * `reference-only`); none of its text is used. Every reading is a draft that awaits the ustadz and
 * carries no audio and no claim of merit.
 *
 * Roots: a word links to an existing root family (`rootFamilySlug` with the branch `lemma`),
 * or is marked `rootPending` when DZ-03 plans the family but it does not exist yet. Other
 * roots are given as letters only.
 */
import type { Dalil, HadithBook, Supplication, SupplicationWord } from '#lib/domain/dalil/types.js';

const hadith = (book: HadithBook, number: string, role: 'teks' | 'konteks' = 'teks'): Dalil => ({
	kind: 'hadith',
	sourceId: 'hadith-api-arabic',
	book,
	number,
	role
});
const quran = (surah: number, from: number, to: number, role: 'rujukan' | 'kutipan'): Dalil => ({
	kind: 'quran',
	surah,
	from,
	to,
	role
});

type Opts = Omit<SupplicationWord, 'surface' | 'gloss'>;
const w = (surface: string, gloss: string, opts: Opts = {}): SupplicationWord => ({
	surface,
	gloss,
	...opts
});
const fam = (root: string, slug: string, lemma: string, note?: string): Opts => ({
	root,
	rootFamilySlug: slug,
	lemma,
	...(note ? { note } : {})
});
const pending = (root: string, note?: string): Opts => ({
	root,
	rootPending: true,
	...(note ? { note } : {})
});
const letters = (root: string, note?: string): Opts => ({ root, ...(note ? { note } : {}) });

type Entry = Omit<Supplication, 'reviewStatus' | 'awaitsUstadz'>;
const entry = (e: Entry): Entry & { reviewStatus: 'draft'; awaitsUstadz: true } => ({
	...e,
	reviewStatus: 'draft',
	awaitsUstadz: true
});

export type SupplicationEntry = ReturnType<typeof entry>;

export const supplications: readonly SupplicationEntry[] = [
	// Doa harian
	entry({
		id: 'doa-bangun-tidur',
		group: 'harian',
		occasion: 'Ketika bangun dari tidur',
		title: 'Doa bangun tidur',
		arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ',
		excerpt: { start: 'الْحَمْدُ', end: 'النُّشُورُ' },
		translation:
			'Segala puji bagi Allah yang menghidupkan kami setelah mematikan kami, dan kepada-Nyalah kebangkitan.',
		dalil: [hadith('bukhari', '6324')],
		words: [
			w('الْحَمْدُ', 'segala puji', fam('حمد', 'hmd', 'حَمْد')),
			w('أَحْيَانَا', 'menghidupkan kami', letters('حيي', 'Akhiran ـنَا berarti kami.')),
			w('أَمَاتَنَا', 'mematikan kami', letters('موت')),
			w('النُّشُورُ', 'kebangkitan', letters('نشر'))
		]
	}),
	entry({
		id: 'doa-sebelum-tidur',
		group: 'harian',
		occasion: 'Ketika hendak tidur',
		title: 'Doa sebelum tidur',
		arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
		excerpt: { start: 'بِاسْمِكَ', end: 'وَأَحْيَا' },
		translation: 'Dengan nama-Mu, ya Allah, aku mati dan aku hidup.',
		dalil: [hadith('bukhari', '6324')],
		words: [
			w('بِاسْمِكَ', 'dengan nama-Mu', fam('سمو', 'smw', 'اِسْم', 'Akhiran ـكَ berarti -Mu.')),
			w('اللَّهُمَّ', 'ya Allah'),
			w('أَمُوتُ', 'aku mati', letters('موت')),
			w('وَأَحْيَا', 'dan aku hidup', letters('حيي'))
		]
	}),
	entry({
		id: 'doa-syukur-sebelum-tidur',
		group: 'harian',
		occasion: 'Ketika menuju tempat tidur',
		title: 'Syukur sebelum tidur',
		arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَكَفَانَا وَآوَانَا',
		excerpt: { start: 'الْحَمْدُ', end: 'وَآوَانَا' },
		translation:
			'Segala puji bagi Allah yang memberi kami makan, memberi kami minum, mencukupi kami, dan memberi kami tempat bernaung.',
		note: 'Hadits berlanjut dengan kalimat tentang orang yang tidak punya pencukup dan tempat bernaung; kelanjutan itu tidak dikutip.',
		dalil: [hadith('abudawud', '5053')],
		words: [
			w('الْحَمْدُ', 'segala puji', fam('حمد', 'hmd', 'حَمْد')),
			w('أَطْعَمَنَا', 'memberi kami makan', letters('طعم')),
			w('وَسَقَانَا', 'dan memberi kami minum', letters('سقي')),
			w('وَكَفَانَا', 'dan mencukupi kami', letters('كفي')),
			w('وَآوَانَا', 'dan memberi kami tempat bernaung', letters('أوي'))
		]
	}),
	entry({
		id: 'doa-masuk-kamar-kecil',
		group: 'harian',
		occasion: 'Ketika masuk tempat buang hajat (الْخَلَاء); riwayat lain: hendak masuk',
		title: 'Doa masuk kamar kecil',
		arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
		excerpt: { start: 'اللَّهُمَّ', end: 'وَالْخَبَائِثِ' },
		translation:
			'Ya Allah, sungguh aku berlindung kepada-Mu dari yang jahat (jamak maskulin) dan yang jahat (jamak feminin).',
		note: 'Siapa yang dimaksud الْخُبُثِ dan الْخَبَائِثِ tidak ditetapkan di sini dan menunggu ustadz.',
		dalil: [hadith('bukhari', '142')],
		words: [
			w('أَعُوذُ', 'aku berlindung', pending('عوذ')),
			w('الْخُبُثِ', 'yang jahat (jamak maskulin)', letters('خبث')),
			w('وَالْخَبَائِثِ', 'dan yang jahat (jamak feminin)', letters('خبث'))
		]
	}),
	entry({
		id: 'doa-keluar-kamar-kecil',
		group: 'harian',
		occasion: 'Ketika keluar dari tempat buang hajat (الْغَائِط)',
		title: 'Doa keluar kamar kecil',
		arabic: 'غُفْرَانَكَ',
		excerpt: { start: 'غُفْرَانَكَ', end: 'غُفْرَانَكَ' },
		translation: '(Aku memohon) ampunan-Mu.',
		note: 'Satu kata benda; kata kerja permohonan tidak tertulis dalam hadits.',
		dalil: [hadith('abudawud', '30')],
		words: [w('غُفْرَانَكَ', 'ampunan-Mu', fam('غفر', 'ghfr', 'غُفْرَان', 'Akhiran ـكَ berarti -Mu.'))]
	}),
	entry({
		id: 'doa-makan-bila-lupa',
		group: 'harian',
		occasion: 'Ketika makan, bila lupa menyebut nama Allah di awalnya',
		title: 'Doa makan bila lupa di awal',
		arabic: 'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ',
		excerpt: { start: 'بِسْمِ', end: 'وَآخِرَهُ' },
		translation: 'Dengan nama Allah pada awalnya dan pada akhirnya.',
		note: 'Hadits memerintahkan menyebut nama Allah ketika makan (فَلْيَذْكُرِ اسْمَ اللَّهِ تَعَالَى); kalimat ini disebut untuk yang lupa di awal.',
		dalil: [hadith('abudawud', '3767')],
		words: [
			w('بِسْمِ', 'dengan nama', fam('سمو', 'smw', 'اِسْم')),
			w('أَوَّلَهُ', 'awalnya', letters('أول')),
			w('وَآخِرَهُ', 'dan akhirnya', fam('أخر', 'akhr', 'آخِر'))
		]
	}),
	entry({
		id: 'doa-sesudah-makan',
		group: 'harian',
		occasion: 'Ketika selesai makan (mengangkat hidangan)',
		title: 'Doa sesudah makan',
		arabic: 'الْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ، وَلاَ مُوَدَّعٍ وَلاَ مُسْتَغْنًى عَنْهُ، رَبَّنَا',
		excerpt: { start: 'الْحَمْدُ', end: 'رَبَّنَا' },
		translation:
			'Segala puji bagi Allah, pujian yang banyak, baik, dan diberkahi; (yang) tidak dicukupi, tidak ditinggalkan, dan tidak dapat dianggap tak diperlukan, wahai Tuhan kami.',
		note: 'Tiga sifat terakhir diterjemahkan menurut bentuk katanya (isim maf‘ūl); siapa yang dimaksud menunggu ustadz.',
		dalil: [hadith('bukhari', '5458')],
		words: [
			w('الْحَمْدُ', 'segala puji', fam('حمد', 'hmd', 'حَمْد')),
			w('كَثِيرًا', 'yang banyak', letters('كثر')),
			w('طَيِّبًا', 'yang baik', letters('طيب')),
			w('مُبَارَكًا', 'yang diberkahi', pending('برك')),
			w('مَكْفِيٍّ', 'dicukupi', letters('كفي')),
			w('مُوَدَّعٍ', 'ditinggalkan', letters('ودع')),
			w('مُسْتَغْنًى', 'dianggap tak diperlukan', letters('غني')),
			w('رَبَّنَا', 'wahai Tuhan kami', letters('ربب'))
		]
	}),
	entry({
		id: 'doa-sesudah-makan-abu-dawud',
		group: 'harian',
		occasion: 'Ketika selesai makan (riwayat lain)',
		title: 'Doa sesudah makan, riwayat Abu Dawud',
		arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا الطَّعَامَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ',
		excerpt: { start: 'الْحَمْدُ', end: 'قُوَّةٍ' },
		translation:
			'Segala puji bagi Allah yang memberiku makan makanan ini dan memberikannya kepadaku sebagai rezeki, tanpa daya dan kekuatan dariku.',
		dalil: [hadith('abudawud', '4023')],
		words: [
			w('أَطْعَمَنِي', 'memberiku makan', letters('طعم')),
			w('الطَّعَامَ', 'makanan', letters('طعم')),
			w('وَرَزَقَنِيهِ', 'dan memberikannya kepadaku sebagai rezeki', letters('رزق')),
			w('حَوْلٍ', 'daya', letters('حول')),
			w('قُوَّةٍ', 'kekuatan', letters('قوي'))
		]
	}),
	entry({
		id: 'doa-memakai-pakaian',
		group: 'harian',
		occasion: 'Ketika mengenakan pakaian',
		title: 'Doa memakai pakaian',
		arabic: 'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ',
		excerpt: { start: 'الْحَمْدُ', end: 'قُوَّةٍ' },
		translation:
			'Segala puji bagi Allah yang memakaikan aku pakaian ini dan memberikannya kepadaku sebagai rezeki, tanpa daya dan kekuatan dariku.',
		dalil: [hadith('abudawud', '4023')],
		words: [
			w('كَسَانِي', 'memakaikan aku', letters('كسو')),
			w('الثَّوْبَ', 'pakaian', letters('ثوب')),
			w('وَرَزَقَنِيهِ', 'dan memberikannya kepadaku sebagai rezeki', letters('رزق')),
			w('حَوْلٍ', 'daya', letters('حول')),
			w('قُوَّةٍ', 'kekuatan', letters('قوي'))
		]
	}),
	entry({
		id: 'doa-keluar-rumah',
		group: 'harian',
		occasion: 'Ketika keluar dari rumah',
		title: 'Doa keluar rumah',
		arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ',
		excerpt: { start: 'بِسْمِ', end: 'بِاللَّهِ' },
		translation:
			'Dengan nama Allah; aku bertawakal kepada Allah. Tidak ada daya dan tidak ada kekuatan kecuali dengan Allah.',
		dalil: [hadith('abudawud', '5095')],
		words: [
			w('بِسْمِ', 'dengan nama', fam('سمو', 'smw', 'اِسْم')),
			w('تَوَكَّلْتُ', 'aku bertawakal', letters('وكل')),
			w('حَوْلَ', 'daya', letters('حول')),
			w('قُوَّةَ', 'kekuatan', letters('قوي')),
			w('إِلاَّ', 'kecuali')
		]
	}),
	entry({
		id: 'doa-masuk-masjid',
		group: 'harian',
		occasion: 'Ketika masuk masjid',
		title: 'Doa masuk masjid',
		arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
		excerpt: { start: 'اللَّهُمَّ', end: 'رَحْمَتِكَ' },
		translation: 'Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.',
		dalil: [hadith('muslim', '713.01')],
		words: [
			w('افْتَحْ', 'bukakanlah', fam('فتح', 'fth', 'فَتَحَ', 'Bentuk perintah (amr).')),
			w('أَبْوَابَ', 'pintu-pintu', fam('بوب', 'bwb', 'بَاب', 'Jamak dari بَاب.')),
			w('رَحْمَتِكَ', 'rahmat-Mu', fam('رحم', 'rhm', 'رَحْمَة'))
		]
	}),
	entry({
		id: 'doa-keluar-masjid',
		group: 'harian',
		occasion: 'Ketika keluar dari masjid',
		title: 'Doa keluar masjid',
		arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
		excerpt: { start: 'اللَّهُمَّ', end: 'فَضْلِكَ' },
		translation: 'Ya Allah, sungguh aku memohon kepada-Mu sebagian dari karunia-Mu.',
		dalil: [hadith('muslim', '713.01')],
		words: [
			w('أَسْأَلُكَ', 'aku memohon kepada-Mu', fam('سءل', 'sal', 'سَأَلَ')),
			w('فَضْلِكَ', 'karunia-Mu', fam('فضل', 'fdl', 'فَضْل'))
		]
	}),
	entry({
		id: 'doa-naik-kendaraan',
		group: 'harian',
		occasion: 'Ketika berangkat dalam perjalanan di atas kendaraan',
		title: 'Doa naik kendaraan',
		arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
		excerpt: { start: 'سُبْحَانَ', end: 'لَمُنْقَلِبُونَ' },
		note: 'Kalimat ini adalah kutipan QS 43:13–14 yang dicatat dalam Muslim 1342. Terjemahan ayat tidak ditulis proyek; menunggu terjemahan QuranEnc indonesian_affairs sesuai ADR-004 D-3, jadi hanya glos kata yang ditampilkan. Menurut hadits, takbir tiga kali dibaca lebih dulu setelah duduk di atas kendaraan.',
		ustadz:
			'Bacaan ini memuat lafaz QS 43:13–14 sebagaimana dikutip dalam Muslim 1342 (ejaan hadith-api, bukan Tanzil), ditampilkan sebagai bagian hadits tanpa terjemahan ayat.',
		dalil: [hadith('muslim', '1342'), quran(43, 13, 14, 'kutipan')],
		words: [
			w('سُبْحَانَ', 'Mahasuci', pending('سبح')),
			w('سَخَّرَ', 'menundukkan', letters('سخر')),
			w('مُقْرِنِينَ', 'yang mampu menguasai', letters('قرن')),
			w('لَمُنْقَلِبُونَ', 'benar-benar akan kembali', letters('قلب'))
		]
	}),
	entry({
		id: 'doa-singgah',
		group: 'harian',
		occasion: 'Ketika singgah di suatu tempat',
		title: 'Doa singgah di suatu tempat',
		arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
		excerpt: { start: 'أَعُوذُ', end: 'خَلَقَ' },
		translation:
			'Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan apa yang Dia ciptakan.',
		dalil: [hadith('muslim', '2708.01')],
		words: [
			w('أَعُوذُ', 'aku berlindung', pending('عوذ')),
			w('بِكَلِمَاتِ', 'dengan kalimat-kalimat', letters('كلم')),
			w('التَّامَّاتِ', 'yang sempurna', letters('تمم')),
			w('شَرِّ', 'kejahatan', letters('شرر')),
			w('خَلَقَ', 'Dia ciptakan', letters('خلق'))
		]
	}),
	entry({
		id: 'doa-hujan',
		group: 'harian',
		occasion: 'Ketika melihat hujan',
		title: 'Doa ketika turun hujan',
		arabic: 'صَيِّبًا نَافِعًا',
		excerpt: { start: 'صَيِّبًا', end: 'نَافِعًا' },
		translation: 'Hujan lebat yang bermanfaat.',
		note: 'Hadits hanya memuat dua kata ini, tanpa kata kerja atau seruan.',
		dalil: [hadith('bukhari', '1032')],
		words: [w('صَيِّبًا', 'hujan lebat', letters('صوب')), w('نَافِعًا', 'yang bermanfaat', letters('نفع'))]
	}),
	entry({
		id: 'doa-bersin',
		group: 'harian',
		occasion: 'Ketika bersin',
		title: 'Ucapan ketika bersin',
		arabic: 'الْحَمْدُ لِلَّهِ',
		excerpt: { start: 'الْحَمْدُ', end: 'لِلَّهِ' },
		translation: 'Segala puji bagi Allah.',
		dalil: [hadith('bukhari', '6224')],
		words: [w('الْحَمْدُ', 'segala puji', fam('حمد', 'hmd', 'حَمْد'))]
	}),
	entry({
		id: 'doa-menjawab-bersin',
		group: 'harian',
		occasion: 'Ketika mendengar orang bersin',
		title: 'Menjawab orang yang bersin',
		arabic: 'يَرْحَمُكَ اللَّهُ',
		excerpt: { start: 'يَرْحَمُكَ', end: 'اللَّهُ' },
		translation: 'Semoga Allah merahmatimu.',
		dalil: [hadith('bukhari', '6224')],
		words: [w('يَرْحَمُكَ', 'merahmatimu', fam('رحم', 'rhm', 'رَحِمَ'))]
	}),
	entry({
		id: 'doa-membalas-doa-bersin',
		group: 'harian',
		occasion: 'Ucapan orang yang bersin ketika didoakan يَرْحَمُكَ اللَّهُ oleh orang yang mendengarnya',
		title: 'Membalas doa untuk orang bersin',
		arabic: 'يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ',
		excerpt: { start: 'يَهْدِيكُمُ', end: 'بَالَكُمْ' },
		translation: 'Semoga Allah memberi kalian petunjuk dan memperbaiki keadaan kalian.',
		dalil: [hadith('bukhari', '6224')],
		words: [
			w('يَهْدِيكُمُ', 'memberi kalian petunjuk', letters('هدي')),
			w('وَيُصْلِحُ', 'dan memperbaiki', letters('صلح')),
			w('بَالَكُمْ', 'keadaan kalian')
		]
	}),
	entry({
		id: 'doa-menjenguk-orang-sakit',
		group: 'harian',
		occasion: 'Ketika menjenguk orang sakit',
		title: 'Doa menjenguk orang sakit',
		arabic: 'لاَ بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ',
		excerpt: { start: 'لاَ', end: 'اللَّهُ' },
		translation: 'Tidak mengapa; (ini) pembersih, jika Allah menghendaki.',
		dalil: [hadith('bukhari', '3616')],
		words: [
			w('بَأْسَ', 'bahaya, kesusahan', letters('بءس')),
			w('طَهُورٌ', 'pembersih', letters('طهر')),
			w('شَاءَ', 'menghendaki', letters('شيء'))
		]
	}),
	// Dzikir sesudah shalat
	entry({
		id: 'dzikir-istighfar-sesudah-shalat',
		group: 'sesudah-shalat',
		occasion: 'Sesudah selesai dari shalat',
		title: 'Istighfar sesudah shalat',
		arabic: 'أَسْتَغْفِرُ اللَّهَ',
		excerpt: { start: 'أَسْتَغْفِرُ', end: 'اللَّهَ' },
		translation: 'Aku memohon ampun kepada Allah.',
		note: 'Hadits menyebut bahwa Nabi memohon ampun tiga kali; rumusan أَسْتَغْفِرُ اللَّهَ ada pada penjelasan perawi (al-Auza‘i), bukan pada kalimat Nabi.',
		dalil: [hadith('muslim', '591')],
		words: [
			w(
				'أَسْتَغْفِرُ',
				'aku memohon ampun',
				fam(
					'غفر',
					'ghfr',
					'اِسْتَغْفَرَ',
					'Pola اِسْتَفْعَلَ umumnya bermakna meminta; أَ- berarti aku. Menurut keluarga akar غ ف ر (bersumber Lane dan Maqāyīs).'
				)
			)
		]
	}),
	entry({
		id: 'dzikir-allahumma-antas-salam',
		group: 'sesudah-shalat',
		occasion: 'Sesudah salam dari shalat, setelah istighfar',
		title: 'Allāhumma antas-salām',
		arabic: 'اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ تَبَارَكْتَ ذَا الْجَلاَلِ وَالإِكْرَامِ',
		excerpt: { start: 'اللَّهُمَّ', end: 'وَالإِكْرَامِ' },
		translation:
			'Ya Allah, Engkau as-Salam (keselamatan) dan dari-Mu keselamatan. Engkau Mahaberkah, wahai Pemilik keagungan dan kemuliaan.',
		note: 'Hadits tidak menjelaskan bahwa السَّلاَم di sini adalah salah satu nama Allah; pemahaman itu menunggu ustadz.',
		dalil: [hadith('muslim', '591')],
		words: [
			w('السَّلاَمُ', 'keselamatan, kedamaian', fam('سلم', 'slm', 'سَلَام')),
			w('تَبَارَكْتَ', 'Engkau Mahaberkah', pending('برك')),
			w('الْجَلاَلِ', 'keagungan', letters('جلل')),
			w('وَالإِكْرَامِ', 'dan kemuliaan', letters('كرم'))
		]
	}),
	entry({
		id: 'dzikir-tahlil-sesudah-shalat',
		group: 'sesudah-shalat',
		occasion: 'Sesudah setiap shalat wajib',
		title: 'Lā ilāha illallāh sesudah shalat',
		arabic:
			'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهْوَ عَلَى كُلِّ شَىْءٍ قَدِيرٌ، اللَّهُمَّ لاَ مَانِعَ لِمَا أَعْطَيْتَ، وَلاَ مُعْطِيَ لِمَا مَنَعْتَ، وَلاَ يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
		excerpt: { start: 'لاَ', end: 'الْجَدُّ' },
		translation:
			'Tidak ada tuhan selain Allah semata; tidak ada sekutu bagi-Nya. Milik-Nya kerajaan dan milik-Nya pujian, dan Dia Mahakuasa atas segala sesuatu. Ya Allah, tidak ada yang dapat menahan apa yang Engkau berikan, tidak ada yang dapat memberi apa yang Engkau tahan, dan al-jadd tidak bermanfaat bagi pemilik al-jadd dari sisi-Mu.',
		note: 'Bukhari 844 mencatat penjelasan al-Hasan: الْجَدُّ غِنًى (kekayaan). Arti الْجَدّ dan cara membaca مِنْكَ tidak diputuskan di sini dan menunggu ustadz.',
		dalil: [hadith('bukhari', '844')],
		words: [
			w('وَحْدَهُ', 'semata', fam('وحد', 'whd', 'وَحْد')),
			w('شَرِيكَ', 'sekutu', fam('شرك', 'shrk', 'شَرِيك')),
			w('الْمُلْكُ', 'kerajaan, kekuasaan', letters('ملك')),
			w('الْحَمْدُ', 'pujian', fam('حمد', 'hmd', 'حَمْد')),
			w('قَدِيرٌ', 'Mahakuasa', letters('قدر')),
			w('مَانِعَ', 'yang menahan', letters('منع')),
			w('أَعْطَيْتَ', 'Engkau berikan', fam('عطو', 'ata', 'أَعْطَى')),
			w('الْجَدِّ', 'al-jadd', letters('جدد'))
		]
	}),
	entry({
		id: 'dzikir-tasbih-tahmid-takbir',
		group: 'sesudah-shalat',
		occasion: 'Sesudah shalat',
		title: 'Tasbih, tahmid dan takbir',
		arabic: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ',
		excerpt: { start: 'سُبْحَانَ', end: 'أَكْبَرُ' },
		translation: 'Mahasuci Allah, segala puji bagi Allah, dan Allah Mahabesar.',
		note: 'Hadits menyebut hitungan tiga puluh tiga (ثَلاَثًا وَثَلاَثِينَ) dan mencatat bahwa para sahabat sempat berbeda hitungan sebelum Nabi menjelaskannya; hitungan mengikuti teks hadits.',
		dalil: [hadith('bukhari', '843')],
		words: [
			w('سُبْحَانَ', 'Mahasuci', pending('سبح')),
			w('وَالْحَمْدُ', 'dan segala puji', fam('حمد', 'hmd', 'حَمْد')),
			w('أَكْبَرُ', 'Mahabesar', fam('كبر', 'kbr', 'أَكْبَر'))
		]
	}),
	entry({
		id: 'dzikir-bantuan-dzikir-syukur',
		group: 'sesudah-shalat',
		occasion: 'Pada akhir setiap shalat',
		title: 'Memohon pertolongan untuk dzikir dan syukur',
		arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
		excerpt: { start: 'اللَّهُمَّ', end: 'عِبَادَتِكَ' },
		translation:
			'Ya Allah, bantulah aku untuk mengingat-Mu, bersyukur kepada-Mu, dan beribadah kepada-Mu dengan baik.',
		dalil: [hadith('abudawud', '1522')],
		words: [
			w('أَعِنِّي', 'bantulah aku', letters('عون')),
			w('ذِكْرِكَ', 'mengingat-Mu', fam('ذكر', 'dhkr', 'ذِكْر')),
			w('وَشُكْرِكَ', 'bersyukur kepada-Mu', fam('شكر', 'shkr', 'شُكْر')),
			w('وَحُسْنِ', 'kebaikan', fam('حسن', 'hsn', 'حُسْن')),
			w('عِبَادَتِكَ', 'ibadah kepada-Mu', letters('عبد'))
		]
	}),
	// Dzikir pagi dan petang
	entry({
		id: 'dzikir-sayyidul-istighfar',
		group: 'pagi-petang',
		occasion: 'Siang dan malam (redaksi hadits); dikelompokkan ke pagi dan petang',
		title: 'Sayyidul istighfar',
		arabic:
			'اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ',
		excerpt: { start: 'اللَّهُمَّ', end: 'أَنْتَ' },
		translation:
			'Ya Allah, Engkau Tuhanku; tidak ada tuhan selain Engkau. Engkau menciptakan aku dan aku hamba-Mu, dan aku berada di atas perjanjian dan janji-Mu semampuku. Aku berlindung kepada-Mu dari kejahatan apa yang telah kuperbuat. Aku mengakui nikmat-Mu atasku dan aku mengakui dosaku; maka ampunilah aku, karena tidak ada yang mengampuni dosa-dosa selain Engkau.',
		note: 'Hadits menyebut siang (مِنَ النَّهَارِ) dan malam (مِنَ اللَّيْلِ); pengelompokan ke pagi dan petang mengikuti rencana proyek. Hadits ini juga memuat keterangan tambahan tentang pembacanya; keterangan itu tidak dikutip di sini.',
		ustadz:
			'Hadits memuat keterangan tambahan tentang pembacanya yang tidak dikutip; pengelompokan ke pagi-petang mengikuti rencana proyek.',
		dalil: [hadith('bukhari', '6306')],
		words: [
			w('عَبْدُكَ', 'hamba-Mu', letters('عبد')),
			w('عَهْدِكَ', 'perjanjian-Mu', letters('عهد')),
			w('وَوَعْدِكَ', 'dan janji-Mu', fam('وعد', 'wad', 'وَعْد')),
			w('اسْتَطَعْتُ', 'aku mampu', letters('طوع')),
			w('أَعُوذُ', 'aku berlindung', pending('عوذ')),
			w('صَنَعْتُ', 'aku perbuat', letters('صنع')),
			w('أَبُوءُ', 'aku mengakui', letters('بوء')),
			w('بِنِعْمَتِكَ', 'nikmat-Mu', letters('نعم')),
			w('بِذَنْبِي', 'dosaku', letters('ذنب')),
			w('فَاغْفِرْ', 'maka ampunilah', fam('غفر', 'ghfr', 'غَفَرَ', 'Bentuk perintah (amr).')),
			w('يَغْفِرُ', 'mengampuni', fam('غفر', 'ghfr', 'غَفَرَ'))
		]
	}),
	entry({
		id: 'dzikir-bismillah-la-yadurru',
		group: 'pagi-petang',
		occasion: 'Sore dan pagi',
		title: 'Dengan nama Allah yang tidak ada yang membahayakan bersama nama-Nya',
		arabic: 'بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَىْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
		excerpt: { start: 'بِسْمِ', end: 'الْعَلِيمُ' },
		translation:
			'Dengan nama Allah yang tidak ada sesuatu pun di bumi dan di langit yang membahayakan bersama nama-Nya, dan Dia Maha Mendengar, Maha Mengetahui.',
		note: 'Hadits menyebut bacaan ini tiga kali.',
		dalil: [hadith('abudawud', '5088')],
		words: [
			w('بِسْمِ', 'dengan nama', fam('سمو', 'smw', 'اِسْم')),
			w('يَضُرُّ', 'membahayakan', letters('ضرر')),
			w('الأَرْضِ', 'bumi', fam('ارض', 'urd', 'أَرْض')),
			w('السَّمَاءِ', 'langit', fam('سمو', 'smw', 'سَمَاء')),
			w('السَّمِيعُ', 'Maha Mendengar', letters('سمع')),
			w('الْعَلِيمُ', 'Maha Mengetahui', fam('علم', 'alm', 'عَلِيم'))
		]
	}),
	entry({
		id: 'dzikir-petang-amsayna',
		group: 'pagi-petang',
		occasion: 'Ketika memasuki waktu petang',
		title: 'Dzikir petang: amsaynā wa amsal-mulku lillāh',
		arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ',
		excerpt: { start: 'أَمْسَيْنَا', end: 'لَهُ' },
		translation:
			'Kami memasuki waktu petang, dan kerajaan pun memasuki waktu petang milik Allah. Segala puji bagi Allah. Tidak ada tuhan selain Allah semata; tidak ada sekutu bagi-Nya.',
		note: 'Teks hadits ini memuat tambahan lain setelah bagian ini, dengan jalur periwayatan yang berbeda; hanya bagian di atas yang dikutip. Status tambahan itu menunggu ustadz.',
		dalil: [hadith('muslim', '2723.01')],
		words: [
			w('أَمْسَيْنَا', 'kami memasuki waktu petang', letters('مسو')),
			w('الْمُلْكُ', 'kerajaan, kekuasaan', letters('ملك')),
			w('وَالْحَمْدُ', 'dan segala puji', fam('حمد', 'hmd', 'حَمْد')),
			w('وَحْدَهُ', 'semata', fam('وحد', 'whd', 'وَحْد')),
			w('شَرِيكَ', 'sekutu', fam('شرك', 'shrk', 'شَرِيك'))
		]
	}),
	entry({
		id: 'dzikir-pagi-bika-asbahna',
		group: 'pagi-petang',
		occasion: 'Ketika memasuki waktu pagi',
		title: 'Dzikir pagi: Allāhumma bika aṣbaḥnā',
		arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
		excerpt: { start: 'اللَّهُمَّ', end: 'النُّشُورُ' },
		translation:
			'Ya Allah, dengan-Mu kami memasuki waktu pagi, dengan-Mu kami memasuki waktu petang, dengan-Mu kami hidup, dengan-Mu kami mati, dan kepada-Mu kebangkitan.',
		dalil: [hadith('abudawud', '5068')],
		words: [
			w('أَصْبَحْنَا', 'kami memasuki waktu pagi', letters('صبح')),
			w('أَمْسَيْنَا', 'kami memasuki waktu petang', letters('مسو')),
			w('نَحْيَا', 'kami hidup', letters('حيي')),
			w('نَمُوتُ', 'kami mati', letters('موت')),
			w('النُّشُورُ', 'kebangkitan', letters('نشر'))
		]
	}),
	entry({
		id: 'dzikir-petang-bika-amsayna',
		group: 'pagi-petang',
		occasion: 'Ketika memasuki waktu petang',
		title: 'Dzikir petang: Allāhumma bika amsaynā',
		arabic: 'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
		excerpt: { start: 'اللَّهُمَّ', end: 'النُّشُورُ' },
		translation:
			'Ya Allah, dengan-Mu kami memasuki waktu petang, dengan-Mu kami hidup, dengan-Mu kami mati, dan kepada-Mu kebangkitan.',
		dalil: [hadith('abudawud', '5068')],
		words: [
			w('أَمْسَيْنَا', 'kami memasuki waktu petang', letters('مسو')),
			w('نَحْيَا', 'kami hidup', letters('حيي')),
			w('نَمُوتُ', 'kami mati', letters('موت')),
			w('النُّشُورُ', 'kebangkitan', letters('نشر'))
		]
	}),
	entry({
		id: 'dzikir-subhanallah-wa-bihamdih',
		group: 'pagi-petang',
		occasion: 'Ketika pagi dan ketika petang',
		title: 'Subḥānallāhi wa bi-ḥamdih',
		arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
		excerpt: { start: 'سُبْحَانَ', end: 'وَبِحَمْدِهِ' },
		translation: 'Mahasuci Allah dan dengan memuji-Nya.',
		note: 'Hadits menyebut seratus kali (مِائَةَ مَرَّةٍ). Redaksi hadits juga memuat keterangan tentang hasilnya; keterangan itu tidak dikutip di sini.',
		ustadz: 'Hadits memuat keterangan tambahan tentang hasilnya yang tidak dikutip.',
		dalil: [hadith('muslim', '2692')],
		words: [
			w('سُبْحَانَ', 'Mahasuci', pending('سبح')),
			w('وَبِحَمْدِهِ', 'dan dengan memuji-Nya', fam('حمد', 'hmd', 'حَمْد'))
		]
	}),
	// Surah utuh: hanya nama, dalil dan tautan ke mushaf resmi (ADR-004 D-3). Tanpa teks Arab dan terjemahan.
	entry({
		id: 'dzikir-al-ikhlas',
		group: 'pagi-petang',
		display: 'rujukan',
		occasion: 'Ketika sore dan pagi',
		title: 'Surah al-Ikhlas',
		note: 'Abu Dawud 5082 menyebut surah ini bersama al-Mu‘awwidzatain, tiga kali, ketika sore dan pagi. Teks surah belum ditampilkan; menunggu jawaban soal tashih (ADR-004 D-3).',
		ustadz: 'Tashih bila teks surah kelak ditampilkan (ADR-004 D-3).',
		dalil: [quran(112, 1, 4, 'rujukan'), hadith('abudawud', '5082', 'konteks')],
		words: []
	}),
	entry({
		id: 'dzikir-al-falaq',
		group: 'pagi-petang',
		display: 'rujukan',
		occasion: 'Ketika sore dan pagi',
		title: 'Surah al-Falaq',
		note: 'Abu Dawud 5082 menyebut al-Mu‘awwidzatain, tiga kali, ketika sore dan pagi, tanpa menyebut nama surahnya. Teks surah belum ditampilkan (ADR-004 D-3).',
		ustadz:
			'Apakah al-Mu‘awwidzatain pada Abu Dawud 5082 berarti al-Falaq dan an-Nas. Abu Dawud 1523 menyebut بِالْمُعَوِّذَاتِ sesudah setiap shalat tanpa nama surah, sehingga kedua surah tidak ditempatkan sesudah shalat.',
		ustadzRefs: [{ book: 'abudawud', number: '1523' }],
		dalil: [quran(113, 1, 5, 'rujukan'), hadith('abudawud', '5082', 'konteks')],
		words: []
	}),
	entry({
		id: 'dzikir-an-nas',
		group: 'pagi-petang',
		display: 'rujukan',
		occasion: 'Ketika sore dan pagi',
		title: 'Surah an-Nas',
		note: 'Abu Dawud 5082 menyebut al-Mu‘awwidzatain, tiga kali, ketika sore dan pagi, tanpa menyebut nama surahnya; bahwa yang dimaksud adalah al-Falaq dan an-Nas menunggu ustadz. Teks surah belum ditampilkan (ADR-004 D-3).',
		ustadz: 'Apakah al-Mu‘awwidzatain pada Abu Dawud 5082 berarti al-Falaq dan an-Nas.',
		dalil: [quran(114, 1, 6, 'rujukan'), hadith('abudawud', '5082', 'konteks')],
		words: []
	})
];

export const supplicationBySlug = (id: string) => supplications.find((s) => s.id === id);
