import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('glq', 'غلق');
const L = (entry: number) => lane('ug0', entry);
/** Halaman Maqāyīs: kalimat pembuka entri dan أغلقت الباب ada di hlm. 390; sisanya di hlm. 391. */
const M390 = maqayisRef(4, 390, 'غلق');
const M391 = maqayisRef(4, 391, 'غلق');

/** غ ل ق: sesuatu yang tertutup, terkunci, atau tersangkut. Akar sehat: pola dibaca dari lema. */
export const glq: RootFamily = {
	root: 'غلق',
	slug: 'glq',
	core: {
		short:
			'Tersangkut atau melekatnya sesuatu pada sesuatu yang lain (Ibnu Fāris); akar ini memuat arti menutup dan mengunci, kunci, dan hal yang tidak bisa lepas.',
		id: 'Ibnu Fāris menyebut akar غ ل ق satu asal yang sahih (أصل واحد صحيح) yang menunjukkan sesuatu yang tersangkut atau melekat pada sesuatu yang lain (نشوب شيء في شيء). Contoh pertamanya adalah الغلق: أَغْلَقْتُ الْبَابَ فَهُوَ مُغْلَقٌ (aku menutup pintu, maka ia tertutup). Contoh lainnya: barang gadai yang غَلِقَ di tangan penerima gadai bila tidak ditebus, dan ia merumuskan bahwa segala sesuatu yang tidak terlepas telah غَلِقَ; anak panah ketujuh dalam permainan al-maisir yang disebut المغلق; punggung unta yang terluka dan tidak sembuh; serta pohon kurma yang غَلِقَتْ, yaitu pangkal pelepahnya layu sehingga buahnya terputus. Wiktionary menggolongkan akar ini sebagai “terkait penutupan”. Lane memuat arti pintu yang tertutup atau terkunci, kunci, dan banyak arti kiasan seperti barang gadai yang menjadi hak penerimanya, tawanan yang tidak ditebus, dan ucapan yang kabur. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'نُشُوبُ شَيْءٍ فِي شَيْءٍ',
		quotes: [
			maqayis(4, 390, 'غلق', 'الغين واللام والقاف أصل واحد صحيح يدل على نشوب شيء في شيء.'),
			maqayis(4, 391, 'غلق', 'وكل شيء لم يتخلص فقد غلق'),
			laneQuote('ug0', 1041, 'he locked the door; or bolted it: or he closed, or shut, it'),
			wiktQuote('glq', 'غلق', 'related to closure')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'glq-aghlaqa',
			lemma: 'أَغْلَقَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menutup; mengunci (pintu)',
			link: 'Arti dasarnya sejalan dengan asal yang disebut Ibnu Fāris: أَغْلَقْتُ الْبَابَ فَهُوَ مُغْلَقٌ. Lane mencatat أَغْلَقَ الْبَابَ sebagai mengunci atau menutup pintu, lawan فَتَحَهُ (membukanya), dan mencatat arti kiasan seperti memaksa seseorang melakukan sesuatu.',
			sources: [L(1041), verb('أغلق-IV-1', true), M390, w],
			confidence: 'high'
		},
		{
			id: 'glq-ighlaq',
			lemma: 'إِغْلَاق',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'penutupan; hal menutup',
			link: 'Maṣdar أَغْلَقَ: Lane menulis أَغْلَقَ الْبَابَ dengan maṣdar إِغْلَاق, dan data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk IV. Lane juga mencatat arti kiasan إِغْلَاق sebagai pemaksaan, seolah pintu dikunci di hadapan orang itu.',
			sources: [L(1041), verb('أغلق-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'glq-mughlaq',
			lemma: 'مُغْلَق',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'tertutup; terkunci',
			link: 'Yang dikenai أَغْلَقَ. Ibnu Fāris menulis أَغْلَقْتُ الْبَابَ فَهُوَ مُغْلَقٌ, dan Lane mencatat مُغْلَق untuk pintu sebagai sepadan dengan غُلُق, yaitu terkunci, terpalang, atau tertutup.',
			kindEvidence: verb('أغلق-IV-1', true),
			sources: [L(1049), M390, verb('أغلق-IV-1', true)],
			confidence: 'high',
			note: 'Pola مُفْعَل ambigu (isim maf‘ūl, maṣdar mīmī, isim makān); jenis dipilih dari data kata kerja Wiktionary, yang mendaftarkannya sebagai partisip pasif أَغْلَقَ.'
		},
		{
			id: 'glq-mughliq',
			lemma: 'مُغْلِق',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang menutup; yang mengunci',
			link: 'Pelaku أَغْلَقَ menurut data kata kerja Wiktionary, yang mendaftarkannya sebagai partisip aktif bentuk IV.',
			sources: [verb('أغلق-IV-1', true)],
			confidence: 'medium',
			note: 'Hanya data kata kerja Wiktionary yang memuat bentuk ini; artinya disusun dari arti أَغْلَقَ.'
		},
		{
			id: 'glq-ghalaqa',
			lemma: 'غَلَقَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menutup (pintu); (menurut Lane) pergi jauh',
			link: 'Lane mencatat غَلَقَ sebagai sinonim أَغْلَقَ dengan maṣdar غَلْق, tetapi mencatat tiga penilaian dengan atribusi di dalam Lane: jarang (Msb), salah ucap (K), atau buruk dan ditolak (S). Lane dan data kata kerja Wiktionary juga mencatat arti “pergi jauh”, misalnya غَلَقَ فِي الأَرْضِ, pergi jauh ke dalam negeri.',
			sources: [L(1038), L(1041), verb('غلق-1'), w],
			confidence: 'medium',
			note: 'Arti “menutup” untuk bentuk dasar ini dinilai jarang atau tidak baku oleh sebagian ulama bahasa yang dikutip Lane; bentuk yang lazim untuk menutup adalah أَغْلَقَ.'
		},
		{
			id: 'glq-ghalq',
			lemma: 'غَلْق',
			kind: 'masdar',
			pattern: 'فَعْل',
			verbForm: 1,
			glossId: 'penutupan; hal menutup',
			link: 'Lane menyebut غَلْق sebagai maṣdar غَلَقَ yang sinonim dengan أَغْلَقَ, dan sebagai kata benda dari أَغْلَقَ (menurut S dan K). Wiktionary menulisnya sebagai maṣdar kata kerja dasar. Ibnu Fāris menyebut الغلق sebagai contoh pertama asalnya, tetapi salinan yang dipakai tidak berharakat sehingga tidak dapat dipastikan apakah yang dimaksud غَلْق atau غَلَق.',
			kindEvidence: L(1045),
			sources: [L(1045), verb('غلق-1'), w],
			confidence: 'high'
		},
		{
			id: 'glq-ghaliqa',
			lemma: 'غَلِقَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId:
				'menjadi hak penerima gadai (tentang barang gadai yang tidak ditebus pada waktunya); tersangkut atau terpaut; (tentang pintu) terkunci',
			link: 'Ibnu Fāris menyebut غَلِقَ الرَّهْنُ فِي يَدِ مُرْتَهِنِهِ, barang gadai tetap di tangan penerimanya bila tidak ditebus, lalu merumuskan bahwa segala sesuatu yang tidak terlepas telah غَلِقَ. Lane mencatat arti ini sebagai arti kiasan, serta غَلِقَ قَلْبُهُ فِي يَدِ فُلَانَةَ (hatinya tersangkut pada seorang perempuan) dan غَلِقَ untuk pintu yang terkunci.',
			sources: [L(1038), L(1043), verb('غلق-2'), M390, M391, w],
			confidence: 'high',
			note: 'Lane mencatat maṣdarnya غَلَق atau غُلُوق.'
		},
		{
			id: 'glq-ghaliq',
			lemma: 'غَلِق',
			kind: 'belum-ditentukan',
			pattern: 'فَعِل',
			glossId:
				'tertutup, terkunci; (kiasan, menurut Lane) tempat yang sempit; ucapan yang kabur atau kacau',
			link: 'Lane, dalam tambahannya sendiri (kurung siku), menyebutnya kata sifat partisip dari غَلِقَ yang arti pertamanya tertutup atau terkunci, lalu arti kiasan: barang gadai yang menjadi hak penerimanya, tawanan atau pelaku kejahatan yang tidak ditebus, tempat yang sempit, orang yang buruk wataknya atau mudah marah (menurut Abū Bakr), dan ucapan yang kabur. Wiktionary memberi arti “tertutup, terkunci; sulit dipahami”.',
			sources: [L(1048), w],
			confidence: 'medium',
			note: 'Pola فَعِل ambigu; Lane hanya menyebutnya partisip tanpa menetapkan jenisnya, sehingga jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'glq-ghallaqa',
			lemma: 'غَلَّقَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menutup (banyak pintu atau berkali-kali); menutup dengan rapat',
			link: 'Lane mencatat dengan atribusi Sb, S, dan TA bahwa تَشْدِيد pada غَلَّقْتُ الأَبْوَابَ menyatakan banyaknya benda yang ditutup, dan mengutip al-Iṣbahānī (menurut TA) bahwa غَلَّقْتُ berarti menutup banyak pintu, satu pintu beberapa kali, atau satu pintu dengan baik dan rapat. Data kata kerja Wiktionary memberi arti serupa: menutup dalam jumlah banyak atau dengan sungguh-sungguh.',
			sources: [L(1041), verb('غلق-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'glq-inghalaqa',
			lemma: 'اِنْغَلَقَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'tertutup; terkunci (tentang pintu)',
			link: 'Lane mencatat اِنْغَلَقَ untuk pintu yang terkunci, terpalang, atau tertutup, atau sulit dibuka, dan menyebutnya lawan اِنْفَتَحَ (terbuka). Data kata kerja Wiktionary mencatat arti “tertutup, tidak lagi terbuka”.',
			sources: [L(1043), verb('انغلق-VII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'glq-istaghlaqa',
			lemma: 'اِسْتَغْلَقَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId:
				'tertutup (tentang pintu); (kiasan, tentang ucapan) seakan tertutup bagi seseorang sehingga ia tidak dapat berbicara',
			link: 'Lane menyebut اِسْتَغْلَقَ sepadan dengan اِنْغَلَقَ untuk pintu, lalu mencatat arti kiasan اِسْتَغْلَقَ عَلَيْهِ الْكَلَامُ: ucapan seolah tertutup baginya sehingga ia tidak berbicara. Lane juga mencatat اِسْتَغْلَقَ الأَمْرُ sebagai sama dengan أَعْضَلَ (Lane merujuk ke entri أَعْضَلَ).',
			sources: [L(1043), L(1044), w],
			confidence: 'medium'
		},
		{
			id: 'glq-ghalaq-lock',
			lemma: 'غَلَق',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'kunci; alat pengunci pintu',
			link: 'Lane mencatat غَلَق sebagai benda yang membuat pintu terkunci sehingga hanya terbuka dengan anak kunci; bentuk jamaknya أَغْلَاق. Arti ini sejalan dengan contoh pertama Ibnu Fāris, أغلقت الباب فهو مغلق.',
			sources: [L(1047), M390],
			confidence: 'medium',
			note: 'Lane mencatat غَلَق juga sebagai maṣdar غَلِقَ (barang gadai yang tidak ditebus), dan halaman Wiktionary memuat غَلَق hanya sebagai maṣdar غَلِقَ; jenis kata ini belum ditentukan karena pola فَعَل ambigu.'
		},
		{
			id: 'glq-mighlaq',
			lemma: 'مِغْلَق',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'kunci; alat pengunci pintu; (menurut Lane) anak panah dalam permainan al-maisir',
			link: 'Lane mencatat مِغْلَق sebagai sepadan dengan غَلَق. Ia juga mencatat arti anak panah yang dipakai dalam al-maisir, atau menurut al-Laits anak panah ketujuh (keterangan yang menurut Lane dinilai keliru oleh Az); Ibnu Fāris menyebut المغلق sebagai anak panah ketujuh dalam permainan itu.',
			sources: [L(1056), L(1047), M391, w],
			confidence: 'high'
		},
		{
			id: 'glq-mighlaaq',
			lemma: 'مِغْلَاق',
			kind: 'isim-ala',
			pattern: 'مِفْعَال',
			glossId: 'kunci; alat pengunci; palang pintu',
			link: 'Lane mencatat مِغْلَاق sebagai sepadan dengan غَلَق (pengunci pintu), dengan bentuk jamak مَغَالِيق, dan sebagai sepadan dengan مِرْتَاج, alat penutup pintu yang dipasang di belakang daun pintu. Lane mengutip ungkapan kiasan فُلَانٌ مِفْتَاحٌ لِلْخَيْرِ مِغْلَاقٌ لِلشَّرِّ: orang itu pembuka bagi kebaikan dan pengunci bagi keburukan.',
			kindEvidence: L(1057),
			sources: [L(1057), L(1047), w],
			confidence: 'high',
			note: 'Pola مِفْعَال ambigu (mubālaghah atau alat); jenis alat dipilih karena Lane mengartikannya sebagai benda penutup pintu.'
		},
		{
			id: 'glq-ighliq',
			lemma: 'إِغْلِيق',
			kind: 'belum-ditentukan',
			glossId: 'anak kunci',
			link: 'Lane mencatat إِغْلِيق sebagai “kunci” (key), sepadan dengan إِقْلِيد yang lebih umum, dengan atribusi Tāj al-‘Arūs; Wiktionary mencatat arti yang sama. Kata ini terdaftar di bawah akar ini, dan sumber tidak menjelaskan hubungannya dengan makna menutup lebih jauh.',
			sources: [L(1054), w],
			confidence: 'medium',
			note: 'Pola إِفْعِيل tidak dikenal pengklasifikasi; jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'glq-maghluq',
			lemma: 'مَغْلُوق',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'tertutup; terkunci',
			link: 'Data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif غَلَقَ. Lane mencatatnya sebagai ragam dialek غُلُق untuk pintu, tetapi menilainya buruk dan ditolak (S); Lane juga mencatat arti kulit yang dirawat dengan tumbuhan غَلْقَة.',
			sources: [L(1049), L(1058), verb('غلق-1')],
			confidence: 'medium',
			note: 'Untuk pintu yang tertutup, kata yang lazim adalah مُغْلَق.'
		}
	]
};
