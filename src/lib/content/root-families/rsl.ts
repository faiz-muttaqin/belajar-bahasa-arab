import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('rsl', 'رسل');
const L = (entry: number) => lane('ur0', entry);

/** ر س ل: mengutus, melepaskan, dan mengulur; dari situ pengiriman, utusan, surat, dan sikap pelan-pelan. */
export const rsl: RootFamily = {
	root: 'رسل',
	slug: 'rsl',
	core: {
		short:
			'Melepaskan dan mengutus; dari situ mengirim, utusan, surat, dan sikap tidak tergesa-gesa.',
		id: 'Ibnu Fāris menyebut akar ر س ل sebagai satu asal yang menunjukkan الانبعاث والامتداد: bergerak atau terlepas keluar, dan memanjang. Contohnya الرسل sebagai langkah yang mudah dan rambut yang terurai (مسترسل), dan sesuatu yang dilepas, misalnya kambing yang dilepas ke tempat gembala. Lane memberi arti أَرْسَلَ sebagai mengirim, juga melepaskan sesuatu dan membiarkannya jatuh terurai. Wiktionary menyebut akar ini terkait “mengirim”. Dari makna melepaskan dan mengirim bercabang pengiriman (إِرْسَال), yang mengirim (مُرْسِل), yang dikirim (مُرْسَل), pesan dan surat (رِسَالَة), dan utusan (رَسُول). Ibnu Fāris memasukkan pula sikap pelan-pelan (رِسْل, عَلَى رِسْلِكَ) ke dalam asal yang sama, dengan alasan orangnya berjalan lepas tanpa bersusah payah. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الِانْبِعَاث وَالِامْتِدَاد',
		quotes: [
			maqayis(
				2,
				392,
				'رسل',
				'الراء والسين واللام أصل واحد مطرد منقاس، يدل على الانبعاث والامتداد.'
			),
			laneQuote('ur0', 1311, 'The act of sending'),
			wiktQuote('rsl', 'رسل', 'related to sending')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'rsl-rasila',
			lemma: 'رَسِلَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: '(unta) ringan langkahnya; (rambut) terurai lurus',
			link: 'Bentuk dasar yang tercatat di Lane: unta yang mudah langkahnya, dan rambut yang terurai tidak keriting. Ibnu Fāris menyebut الرسل: السير السهل dan شعر رسل: مسترسل di bawah makna “memanjang dan terlepas”.',
			sources: [L(1308), maqayisRef(2, 392, 'رسل'), w],
			confidence: 'medium'
		},
		{
			id: 'rsl-arsala',
			lemma: 'أَرْسَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengirim; mengutus; melepaskan',
			link: 'Bentuk IV (أَفْعَلَ) menjadikan sesuatu terlepas atau terkirim. Lane mencatat أَرْسَلَ إِلَيْهِ رَسُولًا, “ia mengirim utusan kepadanya”, dan arti melepaskan: أَرْسَلْتُ الطَّائِرَ مِنْ يَدِي, “aku melepaskan burung dari tanganku”, serta membiarkan rambut terurai.',
			sources: [L(1311), verb('أرسل-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'rsl-irsal',
			lemma: 'إِرْسَال',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pengiriman; pelepasan',
			link: 'Maṣdar dari أَرْسَلَ. Lane mencatat الإِرْسَال sebagai tindakan mengirim, dan juga tindakan melepaskan sesuatu.',
			sources: [L(1311), verb('أرسل-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'rsl-mursil',
			lemma: 'مُرْسِل',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'pengirim; yang mengirim',
			link: 'Pelaku perbuatan أَرْسَلَ: yang mengirim sesuatu.',
			sources: [verb('أرسل-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'rsl-mursal',
			lemma: 'مُرْسَل',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang dikirim; yang diutus',
			link: 'Yang dikenai perbuatan أَرْسَلَ. Lane menyamakannya dengan رَسُول: orang yang dikirim membawa pesan.',
			kindEvidence: verb('أرسل-IV-1', true),
			note: 'Lane juga mencatat مُرْسَل sebagai istilah ilmu hadis dan ilmu kamus, untuk riwayat yang rangkaian perawinya terputus.',
			sources: [L(1329), verb('أرسل-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'rsl-rasul',
			lemma: 'رَسُول',
			kind: 'isim-maful',
			pattern: 'فَعُول',
			glossId: 'utusan; pembawa pesan',
			link: 'Lane menyamakan رَسُول dengan رِسَالَة dan menjelaskannya sebagai orang yang membawa pesan, sama dengan مُرْسَل, dengan pola فَعُول yang bermakna مَفْعُول. Lane juga mengutip penjelasan bahwa kata ini berkaitan dengan جَاءَتِ الإِبِلُ رَسَلًا, unta datang beriringan. Lane juga mencatat رُسُل sebagai salah satu jamak رَسُول. Penjelasan keagamaan kata ini hanya dari sisi bahasa.',
			kindEvidence: L(1322),
			awaitsUstadz: true,
			sources: [L(1322), L(1318), w],
			confidence: 'high'
		},
		{
			id: 'rsl-risalah',
			lemma: 'رِسَالَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعَالَة',
			glossId: 'pesan; surat',
			link: 'Lane menjelaskan رِسَالَة sebagai pesan dan surat, kata benda dari أَرْسَلَ إِلَيْهِ (mengirim kepadanya). Jamaknya رَسَائِل. Lane tidak menyebutnya maṣdar, sehingga jenis katanya belum ditentukan.',
			sources: [L(1325), w],
			confidence: 'high'
		},
		{
			id: 'rsl-rasala',
			lemma: 'رَاسَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berkirim pesan atau surat; berhubungan',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan timbal balik: saling mengirim pesan. Lane mencatat رَاسَلَهُ sebagai “ia mengirim pesan dan surat kepadanya, dan dia melakukan hal yang sama”.',
			sources: [L(1310), verb('راسل-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'rsl-tarasala',
			lemma: 'تَرَاسَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berkirim pesan',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat تَرَاسَلُوا sebagai “mereka saling mengirim pesan atau utusan”.',
			sources: [L(1313), w],
			confidence: 'high'
		},
		{
			id: 'rsl-murasalah',
			lemma: 'مُرَاسَلَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'surat-menyurat; korespondensi',
			link: 'Maṣdar dari رَاسَلَ. Lane menyebut maṣdar bentuk III ini مُرَاسَلَة, dan Wiktionary mencatatnya dengan arti saling berkirim surat.',
			sources: [L(1310), verb('راسل-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'rsl-tarassala',
			lemma: 'تَرَسَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'bersikap tenang dan pelan-pelan; membaca dengan tenang',
			link: 'Bentuk V (تَفَعَّلَ). Lane mencatat تَرَسَّلَ sebagai bertindak dengan lembut, tidak tergesa-gesa, dan tenang. Dalam entri bentuk II ia mencatat تَرَسَّلَ فِي قِرَاءَتِهِ, membaca dengan pelan, dan maṣdar تَرَسُّل sepadan dengan تَرْسِيل dalam bacaan. Ibnu Fāris memasukkan على رِسْلِكَ, “pelan-pelan saja” (على هينتك), ke dalam bab ini karena orangnya “berjalan lepas tanpa bersusah payah” (يمضي مرسلا من غير تجشم).',
			awaitsUstadz: true,
			sources: [L(1312), maqayisRef(2, 392, 'رسل'), w],
			confidence: 'medium'
		},
		{
			id: 'rsl-tarsil',
			lemma: 'تَرْسِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pembacaan dengan pelan dan tenang',
			link: 'Lane mencatat تَرْسِيل dalam bacaan sebagai sama dengan تَرْتِيل: ucapan yang mudah dan tidak tergesa-gesa. Penjelasan keagamaan kata ini hanya dari sisi bahasa.',
			awaitsUstadz: true,
			sources: [L(1309)],
			confidence: 'medium'
		},
		{
			id: 'rsl-istarsala',
			lemma: 'اِسْتَرْسَلَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'terurai; mengulur; bersikap santai',
			link: 'Lane mencatat اِسْتَرْسَلَ untuk rambut yang terurai lurus dan sesuatu yang longgar, dan untuk langkah yang pelan. Data Wiktionary memberi pula arti “santai, rileks”.',
			sources: [L(1314), verb('استرسل-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'rsl-risl',
			lemma: 'رِسْل',
			kind: 'belum-ditentukan',
			pattern: 'فِعْل',
			glossId: 'kelembutan; sikap tidak tergesa-gesa',
			link: 'Lane menjelaskan رِسْل sebagai kelembutan dan cara bertindak yang tidak tergesa-gesa, misalnya اِفْعَلْ عَلَى رِسْلِكَ, “kerjakan dengan pelan-pelan”. Ibnu Fāris memasukkan ungkapan ini (على رِسْلِكَ, yakni على هينتك) ke dalam bab ini karena orangnya “berjalan lepas tanpa bersusah payah” (يمضي مرسلا من غير تجشم).',
			sources: [L(1316), maqayisRef(2, 392, 'رسل'), w],
			confidence: 'medium'
		},
		{
			id: 'rsl-rasal',
			lemma: 'رَسَل',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'kawanan (unta atau kambing)',
			link: 'Ibnu Fāris menjelaskan الرسل sebagai ما أرسل من الغنم إلى الرعي, kambing yang dilepas ke tempat gembala. Lane mencatatnya sebagai kawanan unta atau kambing.',
			kindEvidence: L(1317),
			sources: [L(1317), maqayisRef(2, 392, 'رسل'), w],
			confidence: 'medium'
		},
		{
			id: 'rsl-rasl',
			lemma: 'رَسْل',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: '(langkah) mudah dan ringan',
			link: 'Menurut Ibnu Fāris, الرسل adalah السير السهل, langkah yang mudah, dan Lane memakainya sebagai sifat langkah atau unta yang mudah jalannya (ada bentuk feminin dengan ة). Pola فَعْل tidak punya kandidat sifat dalam pengklasifikasi, jadi jenisnya dibiarkan belum ditentukan.',
			sources: [L(1315), maqayisRef(2, 392, 'رسل'), w],
			confidence: 'medium'
		}
	]
};
