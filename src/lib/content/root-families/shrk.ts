import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('shrk', 'شرك');
const L = (entry: number) => lane('u$0', entry);
const M = maqayisRef(3, 265, 'شرك');

/** ش ر ك: berbagi dan ikut serta. Ibnu Fāris memisahkan satu asal lagi: memanjang dan lurus (jerat, tali sandal, jalur jalan). */
export const shrk: RootFamily = {
	root: 'شرك',
	slug: 'shrk',
	core: {
		short:
			'Berbagi, sesuatu berada di antara dua pihak dan tidak dimiliki sendiri. Ibnu Fāris menyebut satu asal lagi: memanjang dan lurus.',
		id: 'Ibnu Fāris menyebut dua asal untuk akar ش ر ك. Asal pertama menunjukkan مقارنة وخلاف انفراد (kebersamaan, lawan dari menyendiri). Contohnya الشركة, yaitu sesuatu yang berada di antara dua pihak dan tidak dimiliki sendirian oleh salah satunya: شاركت فلانا في الشيء, dan أشركت فلانا, yaitu menjadikannya شريك. Asal kedua menunjukkan امتداد واستقامة (memanjang dan lurus), dengan contoh الشرك sebagai لقم الطريق, شراك النعل, dan شرك الصائد, yang menurutnya dinamai demikian karena memanjang. Lane juga mencatat شَرِكَهُ فِيهِ sebagai ikut berbagi bersama seseorang dalam sesuatu, dan terpisah dari itu شِرَاك sebagai tali sandal serta شَرَك sebagai jerat pemburu. Wiktionary hanya mencatat bahwa akar ini berkaitan dengan berbagi dan keikutsertaan. Karena itu cabang di bawah diberi nomor asal, dan jerat serta tali sandal tidak dibaca sebagai turunan “berbagi”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'مُقَارَنَةٌ وَخِلَافُ انْفِرَادٍ',
		senses: [
			'berbagi dan ikut serta, tidak sendirian',
			'memanjang dan lurus (jerat, tali sandal, jalur jalan)'
		],
		quotes: [
			maqayis(
				3,
				265,
				'شرك',
				'الشين والراء والكاف أصلان، أحدهما يدل على مقارنة وخلاف انفراد، والآخر يدل على امتداد واستقامة.'
			),
			maqayis(3, 265, 'شرك', 'ومنه شرك الصائد، سمي بذلك لامتداده.'),
			laneQuote('u$0', 784, 'he was, or became, a شَرِيك [or copartner &c.] to him in it'),
			wiktQuote('shrk', 'شرك', 'Related to sharing and participation.')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'shrk-shariqa',
			lemma: 'شَرِكَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'ikut berbagi dengan seseorang dalam sesuatu; menjadi sekutu atau mitra',
			link: 'Arti pokoknya ikut berbagi, sesuai asal pertama menurut Ibnu Fāris: sesuatu berada di antara dua pihak dan tidak dimiliki sendiri. Lane mencatat شَرِكَهُ فِيهِ sebagai menjadi شَرِيك (sekutu) dalam jual beli, warisan, atau suatu urusan.',
			senseIndex: 0,
			sources: [L(784), verb('شرك-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'shrk-shaaraka',
			lemma: 'شَارَكَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'ikut serta bersama seseorang; menjadi sekutu atau rekan',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan yang ditujukan kepada orang lain. Lane mencatat شَارَكْتُ فُلَانًا sebagai “aku menjadi شَرِيك orang itu”, dan Ibnu Fāris memakai شاركت فلانا في الشيء sebagai contoh asal pertama. Data kata kerja Wiktionary juga mencatat arti “bersimpati”, yang tidak dimuat di sini karena tidak ada di Lane atau Ibnu Fāris.',
			senseIndex: 0,
			sources: [L(786), verb('شارك-III-1', true), M, w],
			confidence: 'high'
		},
		{
			id: 'shrk-ashraka',
			lemma: 'أَشْرَكَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menjadikan seseorang sekutu atau pemilik bagian dalam suatu urusan; memberi bagian',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat orang lain menjadi demikian: menjadikan seseorang شَرِيك. Lane mencatat أَشْرَكْتُهُ فِي الأَمْرِ sebagai “aku menjadikannya شَرِيك bagiku dalam urusan itu”. Ibnu Fāris memberi contoh yang sama, termasuk أشركت فلانا إذا جعلته شريكا لك.',
			senseIndex: 0,
			sources: [L(787), verb('أشرك-IV-1', true), M, w],
			confidence: 'high'
		},
		{
			id: 'shrk-ashraka-billah',
			lemma: 'أَشْرَكَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menjadikan sesuatu sebagai sekutu bagi Allah (arti kata menurut Lane)',
			link: 'Lane mencatat bahwa أَشْرَكَ بِاللّٰهِ berarti menisbahkan kepada Allah seorang شَرِيك, dan dalam arti yang lebih luas tidak beriman (كَفَرَ). Ini penjelasan kebahasaan dari Lane; penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(787), verb('أشرك-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'shrk-ishtaraka',
			lemma: 'اِشْتَرَكَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'berserikat; ikut serta bersama-sama; bersama-sama memiliki bagian',
			link: 'Bentuk VIII (اِفْتَعَلَ) di sini menyatakan perbuatan saling atau bersama. Lane mencatat اشتركوا sebagai “mereka berbagi, ikut serta satu dengan yang lain, atau menjadi sekutu”. Lane juga mencatat arti istilah ilmu bahasa: الاِشْتِرَاك adalah keadaan satu kata dimaknai bersama oleh beberapa arti.',
			senseIndex: 0,
			sources: [L(789), verb('اشترك-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shrk-tashaaraka',
			lemma: 'تَشَارَكَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berbagi; bekerja sama dan ikut serta satu sama lain',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat تشاركوا sebagai “mereka berbagi satu dengan yang lain”, sebaris dengan اشتركوا.',
			senseIndex: 0,
			sources: [L(789), verb('تشارك-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shrk-shirk-share',
			lemma: 'شِرْك',
			kind: 'masdar',
			pattern: 'فِعْل',
			glossId: 'perserikatan; keikutsertaan; satu bagian dari milik bersama',
			link: 'Lane menyebutnya maṣdar شَرِكَهُ, atau kata benda dari kata itu, setara dengan شِرْكَة: berbagi atau berserikat. Lane juga mencatat arti “satu bagian”, misalnya بِيعَ شِرْكٌ مِنْ دَارِهِ (satu bagian dari rumahnya dijual).',
			kindEvidence: L(791),
			senseIndex: 0,
			sources: [L(791), L(784), verb('شرك-1'), w],
			confidence: 'high'
		},
		{
			id: 'shrk-shirk-god',
			lemma: 'شِرْك',
			kind: 'belum-ditentukan',
			pattern: 'فِعْل',
			glossId:
				'perbuatan menjadikan sesuatu sekutu bagi Allah; (arti lebih luas menurut Lane) ketidakberimanan',
			link: 'Lane mencatat bahwa شِرْك juga kata benda dari أَشْرَكَ بِاللّٰهِ: penisbahan seorang شَرِيك kepada Allah, dan dalam arti yang lebih luas كُفْر. Lane menyebutnya kata benda (subst.) dari أَشْرَكَ, bukan maṣdar; jenisnya belum ditentukan. Ini penjelasan kebahasaan dari Lane; penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(791), verb('شرك-1'), w],
			confidence: 'medium'
		},
		{
			id: 'shrk-sharikah',
			lemma: 'شَرِكَة',
			kind: 'masdar',
			pattern: 'فَعِلَة',
			glossId: 'perserikatan; kemitraan; perkongsian',
			link: 'Lane menyebutnya salah satu maṣdar شَرِكَهُ, di samping شِرْكَة dan شِرْك. Wiktionary mendaftarkannya sebagai kata turunan akar ini dan sebagai maṣdar bentuk I. Pemakaian untuk badan usaha atau perusahaan tidak tercatat di sumber yang dikutip.',
			kindEvidence: L(784),
			senseIndex: 0,
			sources: [L(784), L(798), verb('شرك-1'), w],
			confidence: 'medium',
			note: 'Arti modern “perusahaan” tidak ada di sumber yang dikutip (Lane, Maqāyīs, Wiktionary); cek di kamus modern sebelum dipakai di pelajaran.'
		},
		{
			id: 'shrk-sharik',
			lemma: 'شَرِيك',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'sekutu; rekan; mitra; yang ikut berbagi',
			link: 'Pelaku dari berbagi: Lane mencatatnya sebagai “act. part. n.” (kata benda partisip aktif), setara dengan مُشَارِك, yaitu orang yang ikut berbagi atau ikut serta bersama orang lain; jamaknya شُرَكَاء. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk I. Jenisnya dipilih dari kandidat pola berdasarkan keterangan itu.',
			kindEvidence: L(801),
			senseIndex: 0,
			sources: [L(801), verb('شرك-1'), w],
			confidence: 'medium'
		},
		{
			id: 'shrk-mushaarik',
			lemma: 'مُشَارِك',
			kind: 'isim-fail',
			pattern: 'مُفَاعِل',
			verbForm: 3,
			glossId: 'peserta; yang ikut serta; rekan',
			link: 'Isim fā‘il dari شَارَكَ. Lane mencatat مُشَارِك sebagai padanan شَرِيك: orang yang ikut berbagi atau ikut serta bersama orang lain.',
			senseIndex: 0,
			sources: [L(801), L(806), verb('شارك-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shrk-musharakah',
			lemma: 'مُشَارَكَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'keikutsertaan; partisipasi; perbuatan berbagi bersama',
			link: 'Maṣdar dari شَارَكَ. Lane mencatatnya sebagai maṣdar شَارَكْتُ (menurut TK), dan Wiktionary sebagai maṣdar bentuk III.',
			senseIndex: 0,
			sources: [L(786), verb('شارك-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shrk-mushrik',
			lemma: 'مُشْرِك',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId:
				'orang yang menisbahkan sekutu kepada Allah; (arti lebih luas menurut Lane) orang yang tidak beriman',
			link: 'Isim fā‘il dari أَشْرَكَ. Lane mencatatnya sebagai orang yang menisbahkan kepada Allah seorang شَرِيك atau beberapa شُرَكَاء, dan dalam arti yang lebih luas orang yang tidak beriman kepada Allah. Ini penjelasan kebahasaan dari Lane; penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(802), verb('أشرك-IV-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'shrk-mushtarak',
			lemma: 'مُشْتَرَك',
			kind: 'isim-maful',
			pattern: 'مُفْتَعَل',
			verbForm: 8,
			glossId:
				'yang dipakai atau dimiliki bersama; (tentang kata) yang dimaknai bersama oleh banyak arti',
			link: 'Lane mencatat مُشْتَرَك untuk jalan sebagai jalan yang orang-orangnya sama-sama berbagi di dalamnya (مُشْتَرَكٌ فِيهِ), dan untuk kata sebagai اِسْمٌ مُشْتَرَك, kata yang dimaknai bersama oleh banyak arti (homonim). Data kata kerja Wiktionary mencatatnya sebagai partisip pasif bentuk VIII.',
			kindEvidence: verb('اشترك-VIII-1', true),
			senseIndex: 0,
			sources: [L(807), verb('اشترك-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shrk-ishtirak',
			lemma: 'اِشْتِرَاك',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId:
				'keikutsertaan; perserikatan; (istilah ilmu bahasa) keadaan satu kata dimaknai bersama oleh banyak arti',
			link: 'Maṣdar dari اِشْتَرَكَ. Lane mencatat arti istilah ilmu bahasa الاِشْتِرَاك: keadaan satu kata dimaknai bersama oleh beberapa arti (homonimi).',
			senseIndex: 0,
			sources: [L(789), verb('اشترك-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'shrk-shiraak',
			lemma: 'شِرَاك',
			kind: 'isim-jamid',
			pattern: 'فِعَال',
			glossId: 'tali sandal di bagian atas, pada punggung kaki',
			link: 'Dari asal kedua. Ibnu Fāris menyebut وشراك النعل مشبه بهذا, yaitu tali sandal diserupakan dengan لقم الطريق yang memanjang. Lane mencatatnya sebagai tali sandal di atas punggung kaki dan, sebagai arti kiasan, jalur tumbuhan. Jenisnya dipilih dari kandidat pola berdasarkan arti benda itu.',
			kindEvidence: L(800),
			senseIndex: 1,
			sources: [L(800), M],
			confidence: 'medium'
		},
		{
			id: 'shrk-sharak',
			lemma: 'شَرَك',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'jerat atau perangkap pemburu',
			link: 'Dari asal kedua. Ibnu Fāris menyebut ومنه شرك الصائد, سمي بذلك لامتداده: jerat pemburu dinamai demikian karena memanjang. Lane mencatatnya sebagai jerat pemburu untuk menangkap hewan buruan atau burung, dan شَرَكُ الطَّرِيقِ sebagai bagian utama dan tengah jalan. Jenisnya dipilih dari kandidat pola berdasarkan arti benda itu.',
			kindEvidence: L(792),
			senseIndex: 1,
			sources: [L(792), M],
			confidence: 'medium'
		},
		{
			id: 'shrk-shirkah',
			lemma: 'شِرْكَة',
			kind: 'masdar',
			pattern: 'فِعْلَة',
			glossId: 'perserikatan; kemitraan',
			link: 'Lane menyebutnya maṣdar شَرِكَهُ dan bentuk yang lebih lazim daripada شَرِكَة. Data kata kerja Wiktionary juga mencatatnya sebagai maṣdar bentuk I. Lane juga mencatat arti sepotong daging dalam dialek Yaman, asalnya daging unta sembelihan yang dibagi bersama.',
			kindEvidence: L(784),
			senseIndex: 0,
			sources: [L(784), L(796), verb('شرك-1')],
			confidence: 'high'
		},
		{
			id: 'shrk-mushtarik',
			lemma: 'مُشْتَرِك',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang ikut serta; peserta',
			link: 'Isim fā‘il dari اِشْتَرَكَ. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk VIII dengan arti masuk ke dalam perserikatan dan ikut serta; Lane tidak memuatnya sebagai entri terpisah.',
			senseIndex: 0,
			sources: [verb('اشترك-VIII-1', true), w],
			confidence: 'medium'
		}
	]
};
