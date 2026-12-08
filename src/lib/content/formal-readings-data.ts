/**
 * OER-03 reading texts. Every Arabic sentence is original to this project and fully voweled;
 * no sentence, example or exercise is taken from a course or dictionary. See formal-readings.ts
 * for the contract and the validator.
 *
 * Case endings are written in full (no pausal forms) so that the i‘rāb notes can point at them.
 */
import type { FormalLemma, FormalReading } from './formal-readings.js';
import { irabSources as s } from './formal-readings-sources.js';

const CHECKED = '2026-12-08';
const lemma = (arabic: string, page: string, entryGloss: string): FormalLemma => ({
	arabic,
	page,
	entryGloss,
	checkedOn: CHECKED
});

/** New lemmas. entryGloss is the English sense that the dictionary page gives. */
const lemmas: Record<string, FormalLemma> = {
	thamin: lemma('ثَامِن', 'ثامن', 'eighth'),
	khamis: lemma('خَامِس', 'خامس', 'fifth'),
	istiara: lemma('اِسْتِعَارَة', 'استعارة', 'verbal noun of اِسْتَعَارَ (to borrow); also: metaphor'),
	ibraz: lemma('إِبْرَاز', 'إبراز', 'presentation (verbal noun of أَبْرَزَ)'),
	hafl: lemma('حَفْل', 'حفل', 'celebration, festival'),
	jadwal: lemma('جَدْوَل', 'جدول', 'list, roster, index, chart, table, schedule'),
	ahad: lemma('الْأَحَد', 'الأحد', 'Sunday'),
	ithnayn: lemma('الِاثْنَيْن', 'الاثنين', 'Monday'),
	thulatha: lemma('الثُّلَاثَاء', 'الثلاثاء', 'Tuesday'),
	arbia: lemma('الْأَرْبِعَاء', 'الأربعاء', 'Wednesday'),
	jumua: lemma('الْجُمُعَة', 'الجمعة', 'Friday'),
	qaa: lemma('قَاعَة', 'قاعة', 'hall; vestibule; corridor'),
	wujida: lemma('وُجِدَ', 'وجد', '(passive) to exist, to be there, to be found'),
	sawt: lemma('صَوْت', 'صوت', 'the sound of human speech; a voice'),
	ali: lemma('عَالٍ', 'عال', 'high'),
	tahaddatha: lemma('تَحَدَّثَ', 'تحدث', 'to speak, to talk'),
	fawran: lemma('فَوْرًا', 'فورا', 'instantly, immediately'),
	daa: lemma('ضَاعَ', 'ضاع', 'to be lost'),
	haql: lemma('حَقْل', 'حقل', 'field'),
	khatt: lemma('خَطّ', 'خط', 'line; handwriting'),
	wadih: lemma('وَاضِح', 'واضح', 'clear, evident'),
	kamil: lemma('كَامِل', 'كامل', 'complete, whole'),
	tarikh: lemma('تَارِيخ', 'تاريخ', 'date; history'),
	raqm: lemma('رَقْم', 'رقم', 'numeral, number, figure'),
	qabila: lemma('قَبِلَ', 'قبل', 'to accept'),
	naqis: lemma('نَاقِص', 'ناقص', 'incomplete, lacking'),
	lugha: lemma('لُغَة', 'لغة', 'language'),
	arabi: lemma('عَرَبِيّ', 'عربي', 'Arab; Arabic'),
	ism: lemma('اِسْم', 'اسم', 'name; noun'),
	mal: lemma('مَلْء', 'ملء', 'verbal noun of مَلَأَ (to fill)'),
	muhtaram: lemma('مُحْتَرَم', 'محترم', 'respected (passive participle of اِحْتَرَمَ, to respect)'),
	tahiyya: lemma('تَحِيَّة', 'تحية', 'a greeting (verbal noun of حَيَّا)'),
	tayyib: lemma('طَيِّب', 'طيب', 'good, wholesome, nice, fine'),
	liqa: lemma('لِقَاء', 'لقاء', 'meeting, encounter'),
	arfaqa: lemma('أَرْفَقَ', 'أرفق', 'to attach; to enclose'),
	nuskha: lemma('نُسْخَة', 'نسخة', 'copy'),
	taawun: lemma('تَعَاوُن', 'تعاون', 'cooperation (verbal noun of تَعَاوَنَ, to cooperate)'),
	tafaddala: lemma('تَفَضَّلَ', 'تفضل', 'to have the kindness of; be so kind; deign'),
	qabul: lemma('قَبُول', 'قبول', 'acceptance'),
	faiq: lemma('فَائِق', 'فائق', 'exceeding, exceptional'),
	ihtiram: lemma('اِحْتِرَام', 'احترام', 'respect (verbal noun of اِحْتَرَمَ)'),
	ams: lemma('أَمْسِ', 'أمس', 'yesterday'),
	ighlaq: lemma('إِغْلَاق', 'إغلاق', 'verbal noun of أَغْلَقَ (to close, to shut)'),
	raisi: lemma('رَئِيسِيّ', 'رئيسي', 'main, chief, principal'),
	wasat: lemma('وَسَط', 'وسط', 'middle, center'),
	thalatha: lemma('ثَلَاثَة', 'ثلاثة', 'three'),
	siyana: lemma('صِيَانَة', 'صيانة', 'maintenance'),
	istamarra: lemma('اِسْتَمَرَّ', 'استمر', 'to continue; to last (a specified amount of time)'),
	nasaha: lemma('نَصَحَ', 'نصح', 'to give sincere advice, to counsel'),
	gharbi: lemma('غَرْبِيّ', 'غربي', 'western'),
	tawaqqa: lemma('تَوَقَّعَ', 'توقع', 'to expect (something), to anticipate'),
	salaka: lemma('سَلَكَ', 'سلك', 'to follow a road, to travel along'),
	hasab: lemma('حَسَب', 'حسب', 'according to'),
	intaha: lemma('اِنْتَهَى', 'انتهى', 'to end, to finish'),
	taghyir: lemma('تَغْيِير', 'تغيير', 'changing, alteration, modification'),
	taghayyara: lemma('تَغَيَّرَ', 'تغير', 'to change, to be altered'),
	naqala: lemma('نَقَلَ', 'نقل', 'to transport, to bring from one place to another'),
	ajra: lemma('أَجْرَى', 'أجرى', 'to conduct, to perform, to carry out'),
	kubra: lemma('كُبْرَى', 'كبرى', 'feminine singular of أَكْبَر (bigger, greater)'),
	taarud: lemma(
		'تَعَارُض',
		'تعارض',
		'verbal noun of تَعَارَضَ (to be in opposition; to be incompatible with)'
	),
	tawfiq: lemma('تَوْفِيق', 'توفيق', 'verbal noun of وَفَّقَ (to grant success)'),
	tamanna: lemma('تَمَنَّى', 'تمنى', 'to wish for, to desire'),
	ishaar: lemma('إِشْعَار', 'إشعار', 'making known, notification, announcement'),
	qism: lemma('قِسْم', 'قسم', 'section'),
	haja: lemma('حَاجَة', 'حاجة', 'need, necessity'),
	hasil: lemma('حَاصِل', 'حاصل', 'obtained, acquired; achieved'),
	ishtarata: lemma('اِشْتَرَطَ', 'اشترط', 'to require; to stipulate'),
	faddala: lemma('فَضَّلَ', 'فضل', 'to prefer, to favor'),
	atqana: lemma('أَتْقَنَ', 'أتقن', 'to perfect'),
	amkana: lemma('أَمْكَنَ', 'أمكن', 'to be possible for (someone); to enable'),
	talimat: lemma('تَعْلِيمَات', 'تعليمات', 'instructions, directions, directives')
};

const readings: FormalReading[] = [
	{
		id: 'pengumuman-perpustakaan',
		kind: 'pengumuman',
		level: 1,
		title: 'Pengumuman pembukaan perpustakaan',
		titleAr: 'إِعْلَانُ افْتِتَاحِ الْمَكْتَبَةِ',
		aim: 'Menangkap isi pengumuman: apa yang dibuka, kapan, dan siapa yang boleh memakainya.',
		lines: [
			{
				arabic: 'تُعْلِنُ إِدَارَةُ الْجَامِعَةِ عَنِ افْتِتَاحِ الْمَكْتَبَةِ الْجَدِيدَةِ.',
				translation: 'Bagian administrasi universitas mengumumkan pembukaan perpustakaan baru.'
			},
			{
				arabic: 'سَتَفْتَحُ الْمَكْتَبَةُ أَبْوَابَهَا يَوْمَ الْأَحَدِ فِي السَّاعَةِ الثَّامِنَةِ صَبَاحًا.',
				translation: 'Perpustakaan akan membuka pintunya pada hari Ahad pukul delapan pagi.'
			},
			{
				arabic: 'يُمْكِنُ لِلطُّلَّابِ وَالْمُوَظَّفِينَ اسْتِعَارَةُ الْكُتُبِ بِإِبْرَازِ الْهُوِيَّةِ.',
				translation:
					'Para mahasiswa dan pegawai dapat meminjam buku dengan menunjukkan kartu identitas.'
			},
			{
				arabic: 'الْمَكْتَبَةُ مَفْتُوحَةٌ لِلْجَمِيعِ حَتَّى السَّاعَةِ الْخَامِسَةِ مَسَاءً.',
				translation: 'Perpustakaan terbuka bagi semua orang sampai pukul lima sore.'
			},
			{
				arabic: 'وَنَدْعُو الْجَمِيعَ إِلَى حُضُورِ حَفْلِ الِافْتِتَاحِ.',
				translation: 'Dan kami mengundang semua orang untuk menghadiri acara pembukaan.'
			}
		],
		glosses: [
			{
				form: 'تُعْلِنُ',
				lemma: 'أَعْلَنَ',
				meaning: 'mengumumkan',
				link: { kind: 'akar', slug: 'aln' }
			},
			{
				form: 'إِدَارَةُ',
				lemma: 'إِدَارَة',
				meaning: 'bagian administrasi, pengelola',
				link: { kind: 'akar', slug: 'dwr' }
			},
			{
				form: 'الْجَامِعَةِ',
				lemma: 'جَامِعَة',
				meaning: 'universitas',
				link: { kind: 'kosakata', id: 'msa-jamiah' }
			},
			{
				form: 'افْتِتَاحِ',
				lemma: 'اِفْتِتَاح',
				meaning: 'pembukaan, peresmian',
				link: { kind: 'akar', slug: 'fth' }
			},
			{
				form: 'الْمَكْتَبَةِ',
				lemma: 'مَكْتَبَة',
				meaning: 'perpustakaan',
				link: { kind: 'kosakata', id: 'msa-maktabah' }
			},
			{
				form: 'أَبْوَابَهَا',
				lemma: 'بَاب',
				meaning: 'pintu-pintunya',
				link: { kind: 'akar', slug: 'bwb' },
				note: 'Jamak dari بَاب; akhiran هَا menunjuk perpustakaan.'
			},
			{
				form: 'الثَّامِنَةِ',
				lemma: 'ثَامِن',
				meaning: 'kedelapan',
				link: { kind: 'lemma', id: 'thamin' },
				note: 'Bentuk feminin karena السَّاعَة feminin: pukul delapan.'
			},
			{
				form: 'يُمْكِنُ',
				lemma: 'أَمْكَنَ',
				meaning: 'dapat, bisa dilakukan',
				link: { kind: 'lemma', id: 'amkana' }
			},
			{
				form: 'اسْتِعَارَةُ',
				lemma: 'اِسْتِعَارَة',
				meaning: 'peminjaman',
				link: { kind: 'lemma', id: 'istiara' },
				note: 'Dalam ilmu balaghah kata yang sama berarti metafora; di perpustakaan artinya meminjam.'
			},
			{
				form: 'بِإِبْرَازِ',
				lemma: 'إِبْرَاز',
				meaning: 'dengan menunjukkan',
				link: { kind: 'lemma', id: 'ibraz' }
			},
			{
				form: 'الْهُوِيَّةِ',
				lemma: 'هُوِيَّة',
				meaning: 'identitas, kartu identitas',
				link: { kind: 'kosakata', id: 'msa-huwiyyah' }
			},
			{
				form: 'مَفْتُوحَةٌ',
				lemma: 'مَفْتُوح',
				meaning: 'terbuka',
				link: { kind: 'akar', slug: 'fth' }
			},
			{
				form: 'لِلْجَمِيعِ',
				lemma: 'جَمِيع',
				meaning: 'bagi semua orang',
				link: { kind: 'akar', slug: 'jma' }
			},
			{
				form: 'الْخَامِسَةِ',
				lemma: 'خَامِس',
				meaning: 'kelima',
				link: { kind: 'lemma', id: 'khamis' }
			},
			{
				form: 'نَدْعُو',
				lemma: 'دَعَا',
				meaning: 'kami mengundang, kami menyeru',
				link: { kind: 'akar', slug: 'daw' }
			},
			{
				form: 'حَفْلِ',
				lemma: 'حَفْل',
				meaning: 'acara, perayaan',
				link: { kind: 'lemma', id: 'hafl' }
			}
		],
		questions: [
			{
				id: 'q1',
				skill: 'gagasan',
				prompt: 'Apa isi pokok pengumuman ini?',
				choices: [
					'Jam buka perpustakaan diperpanjang',
					'Perpustakaan lama akan ditutup',
					'Perpustakaan baru akan dibuka'
				],
				correct: 2,
				reason:
					'Kalimat pertama menyebut افْتِتَاحِ الْمَكْتَبَةِ الْجَدِيدَةِ; tidak ada kata tentang penutupan atau perpanjangan jam.'
			},
			{
				id: 'q2',
				skill: 'rincian',
				prompt: 'Kapan perpustakaan mulai membuka pintunya?',
				choices: [
					'Hari Ahad pukul delapan pagi',
					'Hari Ahad pukul lima sore',
					'Hari Senin pukul delapan pagi'
				],
				correct: 0,
				reason:
					'يَوْمَ الْأَحَدِ فِي السَّاعَةِ الثَّامِنَةِ صَبَاحًا; pukul lima sore adalah batas jam buka (حَتَّى السَّاعَةِ الْخَامِسَةِ مَسَاءً), bukan jam mulai.'
			},
			{
				id: 'q3',
				skill: 'rincian',
				prompt: 'Siapa yang dapat meminjam buku menurut teks?',
				choices: [
					'Siapa saja yang lewat',
					'Para mahasiswa dan pegawai, dengan menunjukkan identitas',
					'Hanya pengelola universitas'
				],
				correct: 1,
				reason: 'Kalimat ketiga menyebut الطُّلَّاب وَالْمُوَظَّفِين dan syarat إِبْرَاز الْهُوِيَّة.'
			},
			{
				id: 'q4',
				skill: 'batas-teks',
				prompt: 'Hal apa yang tidak dinyatakan teks?',
				choices: [
					'Biaya keanggotaan perpustakaan',
					'Hari pembukaan',
					'Undangan ke acara pembukaan'
				],
				correct: 0,
				reason:
					'Hari pembukaan ada di kalimat kedua, undangan di kalimat kelima. Teks tidak menyebut biaya sama sekali, jadi tidak boleh disimpulkan gratis atau berbayar.'
			}
		],
		irab: [
			{
				id: 'n1',
				lineIndex: 0,
				phrase: 'تُعْلِنُ إِدَارَةُ الْجَامِعَةِ',
				note: 'تُعْلِنُ adalah fi‘il muḍāri‘ yang marfū‘ (ḍammah). إِدَارَةُ adalah fā‘il marfū‘ dan sekaligus muḍāf. الْجَامِعَةِ adalah muḍāf ilaih yang majrūr (kasrah). Fi‘il mendahului fā‘il.',
				sources: [s.fail, s.makhfudat, s.af_al]
			},
			{
				id: 'n2',
				lineIndex: 1,
				phrase: 'يَوْمَ الْأَحَدِ',
				note: 'يَوْمَ manṣūb (fatḥah) sebagai ẓarf zamān, keterangan waktu bagi سَتَفْتَحُ. Ia juga muḍāf, dan الْأَحَدِ adalah muḍāf ilaih yang majrūr.',
				sources: [s.zharf, s.makhfudat]
			},
			{
				id: 'n3',
				lineIndex: 2,
				phrase: 'يُمْكِنُ لِلطُّلَّابِ وَالْمُوَظَّفِينَ اسْتِعَارَةُ الْكُتُبِ',
				note: 'يُمْكِنُ adalah fi‘il. لِلطُّلَّابِ adalah jar–majrūr; الْمُوَظَّفِينَ di-‘aṭaf-kan sehingga ikut majrūr, dengan tanda yā’ (jamak mudhakkar sālim; nūn menggantikan tanwin). اسْتِعَارَةُ adalah fā‘il bagi يُمْكِنُ yang marfū‘ dan muḍāf; الْكُتُبِ adalah muḍāf ilaih.',
				sources: [s.fail, s.atf, s.qatrTypes],
				caveat:
					'Menganalisis اسْتِعَارَةُ sebagai fā‘il adalah penerapan penulis atas bab fā‘il. Bab itu tidak membahas jar–majrūr yang menyela antara fi‘il dan fā‘il.'
			},
			{
				id: 'n4',
				lineIndex: 3,
				phrase: 'الْمَكْتَبَةُ مَفْتُوحَةٌ لِلْجَمِيعِ',
				note: 'Kalimat nominal: الْمَكْتَبَةُ adalah mubtada’ marfū‘ dan مَفْتُوحَةٌ adalah khabar marfū‘ yang sesuai gendernya. لِلْجَمِيعِ adalah jar–majrūr yang melengkapi khabar.',
				sources: [s.mubtada]
			}
		],
		criticalNote:
			'اسْتِعَارَة di perpustakaan berarti meminjam; kata yang sama dalam ilmu balaghah berarti metafora. Teks tidak menyebut biaya, jumlah buku atau lama peminjaman. Bentuk أَعْلَنَ عَنْ dan يُمْكِنُ لِـ lazim dalam bahasa resmi modern; bentuk tanpa عَنْ dan tanpa لِـ (أَعْلَنَ افْتِتَاحَ, يُمْكِنُ الطُّلَّابَ) juga benar dan terasa lebih klasik. Ini catatan proyek, tanpa sumber.',
		status: 'draft'
	},
	{
		id: 'jadwal-kuliah',
		kind: 'jadwal',
		level: 2,
		title: 'Jadwal kuliah pekan ini',
		titleAr: 'جَدْوَلُ الْمُحَاضَرَاتِ لِهَذَا الْأُسْبُوعِ',
		aim: 'Membaca jadwal: hari, kegiatan, tempat dan jam, serta membedakan “tidak ada” dari larangan.',
		lines: [
			{
				arabic: 'يَوْمُ الْأَحَدِ: مُحَاضَرَةُ الِاقْتِصَادِ فِي الْقَاعَةِ الْأُولَى مِنَ التَّاسِعَةِ إِلَى الْعَاشِرَةِ.',
				translation:
					'Hari Ahad: kuliah Ekonomi di ruang kuliah pertama, pukul sembilan sampai sepuluh.'
			},
			{
				arabic: 'يَوْمُ الِاثْنَيْنِ: دَرْسُ الْحَاسُوبِ فِي الْمُخْتَبَرِ مِنَ الثَّامِنَةِ إِلَى التَّاسِعَةِ.',
				translation:
					'Hari Senin: pelajaran Komputer di laboratorium, pukul delapan sampai sembilan.'
			},
			{
				arabic: 'يَوْمُ الثُّلَاثَاءِ: لَا تُوجَدُ مُحَاضَرَاتٌ، وَالْمَكْتَبَةُ مَفْتُوحَةٌ حَتَّى الْمَسَاءِ.',
				translation: 'Hari Selasa: tidak ada kuliah, dan perpustakaan buka sampai sore.'
			},
			{
				arabic: 'يَوْمُ الْأَرْبِعَاءِ: مُحَاضَرَةُ الِاقْتِصَادِ فِي الْقَاعَةِ الثَّانِيَةِ فِي السَّاعَةِ الْعَاشِرَةِ.',
				translation: 'Hari Rabu: kuliah Ekonomi di ruang kuliah kedua pukul sepuluh.'
			},
			{
				arabic: 'يَجِبُ عَلَى الطُّلَّابِ الْحُضُورُ قَبْلَ الْمَوْعِدِ.',
				translation: 'Mahasiswa wajib hadir sebelum waktu yang ditentukan.'
			}
		],
		glosses: [
			{
				form: 'جَدْوَلُ',
				lemma: 'جَدْوَل',
				meaning: 'jadwal, tabel',
				link: { kind: 'lemma', id: 'jadwal' }
			},
			{
				form: 'الْمُحَاضَرَاتِ',
				lemma: 'مُحَاضَرَة',
				meaning: 'kuliah, ceramah (jamak)',
				link: { kind: 'kosakata', id: 'msa-muhadarah' }
			},
			{
				form: 'الْأُسْبُوعِ',
				lemma: 'أُسْبُوع',
				meaning: 'pekan',
				link: { kind: 'kosakata', id: 'msa-usbu' }
			},
			{
				form: 'الْأَحَدِ',
				lemma: 'الْأَحَد',
				meaning: 'hari Ahad (Minggu)',
				link: { kind: 'lemma', id: 'ahad' }
			},
			{
				form: 'الِاثْنَيْنِ',
				lemma: 'الِاثْنَيْن',
				meaning: 'hari Senin',
				link: { kind: 'lemma', id: 'ithnayn' }
			},
			{
				form: 'الثُّلَاثَاءِ',
				lemma: 'الثُّلَاثَاء',
				meaning: 'hari Selasa',
				link: { kind: 'lemma', id: 'thulatha' }
			},
			{
				form: 'الْأَرْبِعَاءِ',
				lemma: 'الْأَرْبِعَاء',
				meaning: 'hari Rabu',
				link: { kind: 'lemma', id: 'arbia' }
			},
			{
				form: 'الِاقْتِصَادِ',
				lemma: 'اِقْتِصَاد',
				meaning: 'ekonomi, ilmu ekonomi',
				link: { kind: 'kosakata', id: 'msa-iqtisad' }
			},
			{
				form: 'الْقَاعَةِ',
				lemma: 'قَاعَة',
				meaning: 'ruang besar, aula',
				link: { kind: 'lemma', id: 'qaa' }
			},
			{
				form: 'دَرْسُ',
				lemma: 'دَرْس',
				meaning: 'pelajaran, sesi belajar',
				link: { kind: 'akar', slug: 'drs' }
			},
			{
				form: 'الْحَاسُوبِ',
				lemma: 'حَاسُوب',
				meaning: 'komputer',
				link: { kind: 'kosakata', id: 'msa-hasub' }
			},
			{
				form: 'الْمُخْتَبَرِ',
				lemma: 'مُخْتَبَر',
				meaning: 'laboratorium',
				link: { kind: 'kosakata', id: 'msa-mukhtabar' }
			},
			{
				form: 'تُوجَدُ',
				lemma: 'وُجِدَ',
				meaning: 'ada, terdapat',
				link: { kind: 'lemma', id: 'wujida' },
				note: 'Bentuk pasif yang dipakai dengan arti “ada”.'
			},
			{
				form: 'مَفْتُوحَةٌ',
				lemma: 'مَفْتُوح',
				meaning: 'terbuka, buka',
				link: { kind: 'akar', slug: 'fth' }
			},
			{
				form: 'الْمَسَاءِ',
				lemma: 'مَسَاء',
				meaning: 'sore, petang',
				link: { kind: 'kosakata', id: 'msa-masa' }
			},
			{ form: 'يَجِبُ', lemma: 'وَجَبَ', meaning: 'wajib', link: { kind: 'akar', slug: 'wjb' } },
			{
				form: 'الْحُضُورُ',
				lemma: 'حُضُور',
				meaning: 'kehadiran, hadir',
				link: { kind: 'akar', slug: 'hdr' }
			},
			{
				form: 'الْمَوْعِدِ',
				lemma: 'مَوْعِد',
				meaning: 'waktu yang ditetapkan, janji',
				link: { kind: 'kosakata', id: 'msa-mawid' }
			}
		],
		questions: [
			{
				id: 'q1',
				skill: 'gagasan',
				prompt: 'Teks apa yang sedang dibaca?',
				choices: [
					'Pengumuman kelulusan',
					'Jadwal kuliah dan kegiatan satu pekan',
					'Surat permohonan cuti'
				],
				correct: 1,
				reason: 'Judul menyebut جَدْوَلُ الْمُحَاضَرَاتِ dan empat baris pertama diawali nama hari.'
			},
			{
				id: 'q2',
				skill: 'rincian',
				prompt: 'Di mana pelajaran Komputer pada hari Senin?',
				choices: ['Di laboratorium', 'Di ruang kuliah kedua', 'Di perpustakaan'],
				correct: 0,
				reason: 'Baris kedua menyebut فِي الْمُخْتَبَرِ.'
			},
			{
				id: 'q3',
				skill: 'rincian',
				prompt: 'Apa yang terjadi pada hari Selasa?',
				choices: [
					'Ada ujian Ekonomi',
					'Tidak ada kuliah dan perpustakaan buka sampai sore',
					'Kuliah Ekonomi di ruang kedua'
				],
				correct: 1,
				reason: 'Baris ketiga: لَا تُوجَدُ مُحَاضَرَاتٌ dan الْمَكْتَبَةُ مَفْتُوحَةٌ حَتَّى الْمَسَاءِ.'
			},
			{
				id: 'q4',
				skill: 'bentuk',
				prompt: 'Apa arti لَا pada لَا تُوجَدُ مُحَاضَرَاتٌ?',
				choices: [
					'Larangan: jangan ada kuliah',
					'Penafian: tidak ada kuliah',
					'Pertanyaan: adakah kuliah?'
				],
				correct: 1,
				reason:
					'Fi‘il تُوجَدُ berakhir ḍammah, jadi marfū‘ dan لَا menafikan. Dengan sukūn (تُوجَدْ) fi‘il itu majzūm dan لَا dibaca sebagai larangan; harakat akhir menandai arti itu.'
			}
		],
		irab: [
			{
				id: 'n1',
				lineIndex: 0,
				phrase: 'مُحَاضَرَةُ الِاقْتِصَادِ فِي الْقَاعَةِ الْأُولَى',
				note: 'Sesudah titik dua terdapat kalimat nominal: مُحَاضَرَةُ adalah mubtada’ marfū‘ dan muḍāf, الِاقْتِصَادِ adalah muḍāf ilaih yang majrūr, dan فِي الْقَاعَةِ adalah khabar berupa jar–majrūr. الْأُولَى adalah na‘at bagi الْقَاعَةِ yang majrūr; kasrahnya tidak tampak karena kata itu berakhir alif maqṣūrah.',
				sources: [s.mubtada, s.naat, s.qatrTaqdir],
				caveat:
					'Kata يَوْمُ الْأَحَدِ sebelum titik dua adalah penanda baris jadwal dan tidak dianalisis sebagai bagian kalimat; sebagai judul baris ia dibaca rafa‘, sedangkan di dalam kalimat (يَوْمَ الْأَحَدِ pada bacaan pengumuman) ia manṣūb sebagai ẓarf.'
			},
			{
				id: 'n2',
				lineIndex: 2,
				phrase: 'لَا تُوجَدُ مُحَاضَرَاتٌ',
				note: 'تُوجَدُ adalah fi‘il muḍāri‘ mabnī lil-majhūl (awalnya diḍammahkan dan huruf sebelum akhir difatḥahkan) yang marfū‘. مُحَاضَرَاتٌ adalah nā’ib al-fā‘il yang marfū‘ (ḍammah dan tanwin). لَا di sini penafian dan tidak beramal, sehingga fi‘ilnya tetap marfū‘.',
				sources: [s.naibFail, s.af_al]
			},
			{
				id: 'n3',
				lineIndex: 2,
				phrase: 'حَتَّى الْمَسَاءِ',
				note: 'حَتَّى di sini adalah ḥarf jarr yang berarti “sampai”, jadi الْمَسَاءِ majrūr (kasrah).',
				sources: [s.qatrKhafd]
			},
			{
				id: 'n4',
				lineIndex: 4,
				phrase: 'يَجِبُ عَلَى الطُّلَّابِ الْحُضُورُ',
				note: 'الْحُضُورُ adalah fā‘il bagi يَجِبُ yang marfū‘. عَلَى الطُّلَّابِ adalah jar–majrūr, bukan fā‘il, sehingga tidak menentukan akhiran الْحُضُورُ.',
				sources: [s.fail, s.qatrFail, s.makhfudat]
			}
		],
		criticalNote:
			'Empat baris pertama diawali nama hari dan titik dua; sesudahnya bisa kalimat nominal (baris 1, 2 dan 4) atau kalimat verbal yang disambung kalimat nominal dengan وَ (baris 3). Dalam teks berharakat, ḍammah pada تُوجَدُ menandai penafian; dalam teks tanpa harakat, konteks jadwal yang menentukannya.',
		status: 'draft'
	},
	{
		id: 'petunjuk-perpustakaan',
		kind: 'instruksi',
		level: 1,
		title: 'Petunjuk memakai perpustakaan',
		titleAr: 'تَعْلِيمَاتُ اسْتِخْدَامِ الْمَكْتَبَةِ',
		aim: 'Membedakan perintah dari larangan dalam instruksi tertulis dan membaca syarat “jika … maka …”.',
		lines: [
			{
				arabic: 'أَحْضِرِ الْهُوِيَّةَ عِنْدَ الدُّخُولِ.',
				translation: 'Bawalah kartu identitas saat masuk.'
			},
			{
				arabic: 'لَا تَتَحَدَّثْ بِصَوْتٍ عَالٍ فِي قَاعَةِ الْقِرَاءَةِ.',
				translation: 'Jangan berbicara dengan suara keras di ruang baca.'
			},
			{
				arabic: 'أَعِدِ الْكُتُبَ قَبْلَ انْتِهَاءِ الْأُسْبُوعِ الثَّانِي.',
				translation: 'Kembalikan buku sebelum pekan kedua berakhir.'
			},
			{
				arabic: 'وَإِذَا ضَاعَ كِتَابٌ فَأَخْبِرِ الْمُوَظَّفَ فَوْرًا.',
				translation: 'Dan jika sebuah buku hilang, segera beri tahu petugas.'
			}
		],
		glosses: [
			{
				form: 'تَعْلِيمَاتُ',
				lemma: 'تَعْلِيمَات',
				meaning: 'petunjuk, instruksi',
				link: { kind: 'lemma', id: 'talimat' }
			},
			{
				form: 'اسْتِخْدَامِ',
				lemma: 'اِسْتِخْدَام',
				meaning: 'penggunaan, pemakaian',
				link: { kind: 'akar', slug: 'khdm' }
			},
			{
				form: 'أَحْضِرِ',
				lemma: 'أَحْضَرَ',
				meaning: 'bawalah, hadirkan (perintah)',
				link: { kind: 'akar', slug: 'hdr' }
			},
			{
				form: 'الْهُوِيَّةَ',
				lemma: 'هُوِيَّة',
				meaning: 'kartu identitas',
				link: { kind: 'kosakata', id: 'msa-huwiyyah' }
			},
			{
				form: 'الدُّخُولِ',
				lemma: 'دُخُول',
				meaning: 'masuk',
				link: { kind: 'akar', slug: 'dkhl' }
			},
			{
				form: 'تَتَحَدَّثْ',
				lemma: 'تَحَدَّثَ',
				meaning: 'berbicara',
				link: { kind: 'lemma', id: 'tahaddatha' }
			},
			{ form: 'بِصَوْتٍ', lemma: 'صَوْت', meaning: 'dengan suara', link: { kind: 'lemma', id: 'sawt' } },
			{ form: 'عَالٍ', lemma: 'عَالٍ', meaning: 'tinggi, keras', link: { kind: 'lemma', id: 'ali' } },
			{ form: 'قَاعَةِ', lemma: 'قَاعَة', meaning: 'ruang, aula', link: { kind: 'lemma', id: 'qaa' } },
			{
				form: 'الْقِرَاءَةِ',
				lemma: 'قِرَاءَة',
				meaning: 'membaca, bacaan',
				link: { kind: 'akar', slug: 'qra' }
			},
			{
				form: 'أَعِدِ',
				lemma: 'أَعَادَ',
				meaning: 'kembalikan (perintah)',
				link: { kind: 'akar', slug: 'awd' }
			},
			{
				form: 'الْكُتُبَ',
				lemma: 'كِتَاب',
				meaning: 'buku-buku',
				link: { kind: 'kosakata', id: 'msa-kitab' }
			},
			{
				form: 'انْتِهَاءِ',
				lemma: 'اِنْتَهَى',
				meaning: 'berakhirnya, selesainya',
				link: { kind: 'lemma', id: 'intaha' },
				note: 'Maṣdar dari اِنْتَهَى.'
			},
			{
				form: 'الْأُسْبُوعِ',
				lemma: 'أُسْبُوع',
				meaning: 'pekan',
				link: { kind: 'kosakata', id: 'msa-usbu' }
			},
			{ form: 'ضَاعَ', lemma: 'ضَاعَ', meaning: 'hilang', link: { kind: 'lemma', id: 'daa' } },
			{
				form: 'فَأَخْبِرِ',
				lemma: 'أَخْبَرَ',
				meaning: 'maka beri tahu (perintah)',
				link: { kind: 'akar', slug: 'khbr' }
			},
			{
				form: 'الْمُوَظَّفَ',
				lemma: 'مُوَظَّف',
				meaning: 'pegawai, petugas',
				link: { kind: 'kosakata', id: 'msa-muwazzaf' }
			},
			{ form: 'فَوْرًا', lemma: 'فَوْرًا', meaning: 'segera', link: { kind: 'lemma', id: 'fawran' } }
		],
		questions: [
			{
				id: 'q1',
				skill: 'bentuk',
				prompt: 'Hal apa yang dilarang oleh teks?',
				choices: [
					'Membawa kartu identitas saat masuk',
					'Berbicara dengan suara keras di ruang baca',
					'Mengembalikan buku tepat waktu'
				],
				correct: 1,
				reason:
					'Hanya baris kedua memakai لَا + fi‘il majzūm (تَتَحَدَّثْ), yaitu larangan. Baris-baris lain berbentuk perintah.'
			},
			{
				id: 'q2',
				skill: 'rincian',
				prompt: 'Kapan buku harus dikembalikan?',
				choices: [
					'Sebelum pekan kedua berakhir',
					'Setelah pekan kedua berakhir',
					'Pada hari pertama peminjaman'
				],
				correct: 0,
				reason: 'قَبْلَ انْتِهَاءِ الْأُسْبُوعِ الثَّانِي berarti “sebelum pekan kedua berakhir”.'
			},
			{
				id: 'q3',
				skill: 'rincian',
				prompt: 'Apa yang dilakukan jika sebuah buku hilang?',
				choices: [
					'Menunggu sampai akhir pekan',
					'Mengganti buku sendiri',
					'Segera memberi tahu petugas'
				],
				correct: 2,
				reason:
					'Jawaban syarat إِذَا ضَاعَ كِتَابٌ adalah perintah فَأَخْبِرِ الْمُوَظَّفَ فَوْرًا; teks tidak menyebut mengganti buku.'
			},
			{
				id: 'q4',
				skill: 'istilah',
				prompt: 'Siapa yang dimaksud الْمُوَظَّفَ di sini?',
				choices: [
					'Petugas atau pegawai yang menangani layanan',
					'Peminjam buku',
					'Mahasiswa tahun pertama'
				],
				correct: 0,
				reason:
					'الْمُوَظَّف adalah pegawai; teks tidak menyebut apakah ia pustakawan atau staf lain, jadi “petugas” sudah cukup.'
			}
		],
		irab: [
			{
				id: 'n1',
				lineIndex: 0,
				phrase: 'أَحْضِرِ الْهُوِيَّةَ',
				note: 'أَحْضِرِ adalah fi‘il amr. Bentuk dasarnya أَحْضِرْ dengan sukūn, mabnī ‘alā as-sukūn (Ājurrūmiyyah menyebutnya majzūm); kasrah pada ر muncul karena kata sesudahnya berawalan hamzah waṣl pada ال. Fā‘il-nya ḍamīr mustatir (أَنْتَ). الْهُوِيَّةَ adalah maf‘ūl bih yang manṣūb.',
				sources: [s.af_al, s.mafulBih],
				caveat:
					'Sebab munculnya kasrah (menghindari dua sukun berurutan) adalah keterangan penulis, bukan isi bab sumber. Istilah majzūm mengikuti Ājurrūmiyyah; label mabnī ‘alā as-sukūn adalah rumusan yang umum dalam buku nahwu (mazhab Baṣrah) dan dicantumkan tanpa sumber tingkat bab.'
			},
			{
				id: 'n2',
				lineIndex: 1,
				phrase: 'لَا تَتَحَدَّثْ',
				note: 'لَا di sini adalah lā an-nāhiyah (larangan). Sumber menyebutnya di antara jāzim: ia membuat fi‘il muḍāri‘ menjadi majzūm. Itu sebabnya تَتَحَدَّثْ berakhir sukūn, bukan ḍammah.',
				sources: [s.af_al]
			},
			{
				id: 'n3',
				lineIndex: 1,
				phrase: 'بِصَوْتٍ عَالٍ',
				note: 'صَوْتٍ majrūr oleh huruf بِ (kasrah dan tanwin). عَالٍ adalah na‘at bagi صَوْتٍ; keduanya nakirah. Ia isim manqūṣ: kasrah majrūr-nya tersembunyi dan yā’ tidak ditulis karena tanwin.',
				sources: [s.makhfudat, s.naat, s.qatrTaqdir]
			},
			{
				id: 'n4',
				lineIndex: 2,
				phrase: 'قَبْلَ انْتِهَاءِ الْأُسْبُوعِ الثَّانِي',
				note: 'قَبْلَ adalah keterangan waktu yang manṣūb dan muḍāf. انْتِهَاءِ adalah muḍāf ilaih yang majrūr dan sekaligus muḍāf bagi الْأُسْبُوعِ. الثَّانِي adalah na‘at bagi الْأُسْبُوعِ; ia manqūṣ, sehingga tanda majrūr-nya diperkirakan (kasrah muqaddarah).',
				sources: [s.zharf, s.makhfudat, s.naat, s.qatrTaqdir],
				caveat:
					'قَبْلَ tidak tercantum di antara contoh ẓarf pada bab sumber (yang ditutup dengan “dan sejenisnya”).'
			},
			{
				id: 'n5',
				lineIndex: 3,
				phrase: 'فَأَخْبِرِ الْمُوَظَّفَ',
				note: 'Jawaban syarat berupa perintah tidak dapat langsung mengikuti adat syarat, sehingga diawali فَـ. الْمُوَظَّفَ adalah maf‘ūl bih yang manṣūb.',
				sources: [s.qatrJawab, s.mafulBih],
				caveat:
					'Bab sumber menyebut aturan ini untuk adat syarat seperti إِنْ; menerapkannya pada إِذَا adalah penyamaan oleh penulis.'
			}
		],
		criticalNote:
			'Perintah (أَحْضِرِ) dan larangan (لَا تَتَحَدَّثْ) dibedakan oleh bentuk fi‘il dan kata لَا. Sukūn di akhir fi‘il membedakan larangan dari penafian (لَا تَتَحَدَّثُ, “kamu tidak berbicara”); tanpa harakat kedua tulisan itu sama dan konteks instruksi yang menentukan. Instruksi tertulis di tempat umum sering memakai maṣdar atau pasif (يُمْنَعُ التَّحَدُّثُ …); bentuk perintah langsung juga wajar.',
		status: 'draft'
	},
	{
		id: 'formulir-pendaftaran-kursus',
		kind: 'formulir',
		level: 1,
		title: 'Formulir pendaftaran kursus bahasa Arab',
		titleAr: 'اِسْتِمَارَةُ التَّسْجِيلِ فِي دَوْرَةِ اللُّغَةِ الْعَرَبِيَّةِ',
		aim: 'Membaca label bidang formulir, perintah pengisian dan syarat penerimaan.',
		lines: [
			{
				arabic: 'عَلَى الطَّالِبِ مَلْءُ جَمِيعِ الْحُقُولِ بِخَطٍّ وَاضِحٍ.',
				translation: 'Peserta wajib mengisi semua kolom dengan tulisan yang jelas.'
			},
			{ arabic: 'الِاسْمُ الْكَامِلُ: ........', translation: 'Nama lengkap: ........' },
			{ arabic: 'تَارِيخُ الْمِيلَادِ: ........', translation: 'Tanggal lahir: ........' },
			{ arabic: 'الْعُنْوَانُ: ........', translation: 'Alamat: ........' },
			{ arabic: 'رَقْمُ الْهَاتِفِ: ........', translation: 'Nomor telepon: ........' },
			{ arabic: 'الْبَرِيدُ الْإِلِكْتْرُونِيُّ: ........', translation: 'Surat elektronik: ........' },
			{ arabic: 'التَّوْقِيعُ: ........', translation: 'Tanda tangan: ........' },
			{
				arabic: 'لَا تُقْبَلُ الِاسْتِمَارَاتُ النَّاقِصَةُ.',
				translation: 'Formulir yang tidak lengkap tidak diterima.'
			}
		],
		glosses: [
			{
				form: 'اِسْتِمَارَةُ',
				lemma: 'اِسْتِمَارَة',
				meaning: 'formulir',
				link: { kind: 'kosakata', id: 'msa-istimarah' }
			},
			{
				form: 'التَّسْجِيلِ',
				lemma: 'تَسْجِيل',
				meaning: 'pendaftaran, pencatatan',
				link: { kind: 'akar', slug: 'sjl' }
			},
			{
				form: 'دَوْرَةِ',
				lemma: 'دَوْرَة',
				meaning: 'kursus, putaran',
				link: { kind: 'akar', slug: 'dwr' }
			},
			{ form: 'اللُّغَةِ', lemma: 'لُغَة', meaning: 'bahasa', link: { kind: 'lemma', id: 'lugha' } },
			{
				form: 'الْعَرَبِيَّةِ',
				lemma: 'عَرَبِيّ',
				meaning: 'Arab, berbahasa Arab',
				link: { kind: 'lemma', id: 'arabi' }
			},
			{
				form: 'الطَّالِبِ',
				lemma: 'طَالِب',
				meaning: 'pelajar, peserta',
				link: { kind: 'kosakata', id: 'msa-talib' },
				note: 'Arti dasar: yang meminta atau mencari (lihat طَالِبُ الْوَظِيفَةِ pada bacaan lowongan); di sini: pelajar, peserta.'
			},
			{ form: 'مَلْءُ', lemma: 'مَلْء', meaning: 'pengisian', link: { kind: 'lemma', id: 'mal' } },
			{
				form: 'الْحُقُولِ',
				lemma: 'حَقْل',
				meaning: 'kolom, bidang isian',
				link: { kind: 'lemma', id: 'haql' },
				note: 'Jamak dari حَقْل; arti dasarnya ladang.'
			},
			{
				form: 'بِخَطٍّ',
				lemma: 'خَطّ',
				meaning: 'dengan tulisan tangan',
				link: { kind: 'lemma', id: 'khatt' }
			},
			{ form: 'وَاضِحٍ', lemma: 'وَاضِح', meaning: 'jelas', link: { kind: 'lemma', id: 'wadih' } },
			{ form: 'الِاسْمُ', lemma: 'اِسْم', meaning: 'nama', link: { kind: 'lemma', id: 'ism' } },
			{ form: 'الْكَامِلُ', lemma: 'كَامِل', meaning: 'lengkap', link: { kind: 'lemma', id: 'kamil' } },
			{
				form: 'تَارِيخُ',
				lemma: 'تَارِيخ',
				meaning: 'tanggal',
				link: { kind: 'lemma', id: 'tarikh' },
				note: 'Arti lain: sejarah.'
			},
			{
				form: 'الْمِيلَادِ',
				lemma: 'مِيلَاد',
				meaning: 'kelahiran',
				link: { kind: 'akar', slug: 'wld' }
			},
			{
				form: 'الْعُنْوَانُ',
				lemma: 'عُنْوَان',
				meaning: 'alamat',
				link: { kind: 'kosakata', id: 'msa-unwan' },
				note: 'Kata ini juga berarti judul; di formulir artinya alamat.'
			},
			{ form: 'رَقْمُ', lemma: 'رَقْم', meaning: 'nomor', link: { kind: 'lemma', id: 'raqm' } },
			{
				form: 'الْهَاتِفِ',
				lemma: 'هَاتِف',
				meaning: 'telepon',
				link: { kind: 'kosakata', id: 'msa-hatif' }
			},
			{
				form: 'الْبَرِيدُ الْإِلِكْتْرُونِيُّ',
				lemma: 'بَرِيدٌ إِلِكْتْرُونِيٌّ',
				meaning: 'surat elektronik, email',
				link: { kind: 'kosakata', id: 'msa-barid-iliktruni' }
			},
			{
				form: 'التَّوْقِيعُ',
				lemma: 'تَوْقِيع',
				meaning: 'tanda tangan',
				link: { kind: 'kosakata', id: 'msa-tawqi' }
			},
			{ form: 'تُقْبَلُ', lemma: 'قَبِلَ', meaning: 'diterima', link: { kind: 'lemma', id: 'qabila' } },
			{
				form: 'النَّاقِصَةُ',
				lemma: 'نَاقِص',
				meaning: 'tidak lengkap, kurang',
				link: { kind: 'lemma', id: 'naqis' }
			}
		],
		questions: [
			{
				id: 'q1',
				skill: 'rincian',
				prompt: 'Apa kewajiban peserta pada baris pertama?',
				choices: [
					'Membayar biaya kursus lebih dahulu',
					'Mengisi semua kolom dengan tulisan yang jelas',
					'Membawa fotokopi paspor'
				],
				correct: 1,
				reason: 'عَلَى الطَّالِبِ مَلْءُ جَمِيعِ الْحُقُولِ بِخَطٍّ وَاضِحٍ; biaya dan paspor tidak disebut.'
			},
			{
				id: 'q2',
				skill: 'batas-teks',
				prompt: 'Data apa yang tidak diminta oleh formulir ini?',
				choices: ['Nomor paspor', 'Nomor telepon', 'Tanda tangan'],
				correct: 0,
				reason: 'Nomor telepon dan tanda tangan ada sebagai bidang; nomor paspor tidak ada.'
			},
			{
				id: 'q3',
				skill: 'istilah',
				prompt: 'Apa arti الْعُنْوَانُ pada formulir ini?',
				choices: ['Judul buku', 'Nama lengkap', 'Alamat'],
				correct: 2,
				reason:
					'الْعُنْوَان berarti alamat dan juga judul. Letaknya di antara tanggal lahir dan nomor telepon menunjukkan bahwa yang diminta adalah alamat.'
			},
			{
				id: 'q4',
				skill: 'rincian',
				prompt: 'Apa yang terjadi pada formulir yang tidak lengkap, menurut teks?',
				choices: ['Diterima dengan catatan', 'Tidak diterima', 'Dikembalikan setelah dua pekan'],
				correct: 1,
				reason:
					'لَا تُقْبَلُ الِاسْتِمَارَاتُ النَّاقِصَةُ berarti formulir yang tidak lengkap tidak diterima. Teks tidak menyebut pengembalian atau catatan.'
			}
		],
		irab: [
			{
				id: 'n1',
				lineIndex: 0,
				phrase: 'عَلَى الطَّالِبِ مَلْءُ جَمِيعِ الْحُقُولِ',
				note: 'عَلَى الطَّالِبِ adalah khabar berupa jar–majrūr yang didahulukan. مَلْءُ adalah mubtada’ yang marfū‘ dan muḍāf. جَمِيعِ adalah muḍāf ilaih dan sekaligus muḍāf bagi الْحُقُولِ.',
				sources: [s.mubtada, s.makhfudat],
				caveat:
					'Urutan khabar mendahului mubtada’ tidak diuraikan pada bab sumber; penulis menerapkan kaidah umum nahwu.'
			},
			{
				id: 'n2',
				lineIndex: 0,
				phrase: 'بِخَطٍّ وَاضِحٍ',
				note: 'خَطٍّ majrūr oleh huruf بِ (kasrah dan tanwin). وَاضِحٍ adalah na‘at bagi خَطٍّ; keduanya nakirah dan majrūr.',
				sources: [s.makhfudat, s.naat]
			},
			{
				id: 'n3',
				lineIndex: 1,
				phrase: 'الِاسْمُ الْكَامِلُ',
				note: 'الِاسْمُ adalah mubtada’ yang marfū‘ dan الْكَامِلُ adalah na‘at-nya; keduanya ma‘rifah dan marfū‘. Khabar tidak ditulis karena akan diisi oleh pengisi formulir.',
				sources: [s.mubtada, s.naat],
				caveat:
					'Label bidang formulir bukan kalimat lengkap. Analisis sebagai mubtada’ adalah pilihan penulis; label juga dapat dibaca sebagai khabar bagi mubtada’ yang dihilangkan.'
			},
			{
				id: 'n4',
				lineIndex: 7,
				phrase: 'لَا تُقْبَلُ الِاسْتِمَارَاتُ النَّاقِصَةُ',
				note: 'لَا adalah penafian dan tidak beramal, sehingga تُقْبَلُ tetap marfū‘. تُقْبَلُ adalah fi‘il muḍāri‘ mabnī lil-majhūl (awalnya diḍammahkan, huruf sebelum akhir difatḥahkan). الِاسْتِمَارَاتُ adalah nā’ib al-fā‘il yang marfū‘, dan النَّاقِصَةُ adalah na‘at-nya yang marfū‘.',
				sources: [s.naibFail, s.naat, s.qatrNaat],
				caveat:
					'Na‘at berbentuk feminin tunggal untuk jamak benda tak berakal belum dicek ke sumber tingkat bab; perlu tinjauan pengajar.'
			}
		],
		criticalNote:
			'الْعُنْوَان pada formulir berarti alamat, bukan judul. Label bidang bukan kalimat lengkap: bagian yang diisi pengguna tidak ditulis.',
		status: 'draft'
	}
];

export const formalReadingTexts = { lemmas, readings } as const;
