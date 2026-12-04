import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, wikt, wiktQuote } from './sources.js';

const w = wikt('urd', 'ءرض');
const L = (entry: number) => lane('u_A0', entry);

/**
 * ء ر ض (Lane menulisnya ا ر ض): bumi dan tanah; Ibnu Fāris menyebut tiga asal. Akar berhamzah:
 * pola ditulis eksplisit, tidak dibaca dari lema.
 */
export const urd: RootFamily = {
	root: 'ءرض',
	slug: 'urd',
	core: {
		short:
			'Bumi dan tanah, yang di bawah dan berhadapan dengan langit. Ada dua asal lain: pilek dan gemetar.',
		id: 'Ibnu Fāris menyebut tiga asal untuk akar ء ر ض. Asal utama, yang bercabang dan banyak bahasannya, adalah كل شيء يسفل ويقابل السماء, segala yang di bawah dan berhadapan dengan langit; contohnya الأرض yang kita pijak, dan أرض أريضة, tanah yang lunak dan baik. Dua asal lain tidak dapat diqiyaskan: الزكمة (pilek), dengan رجل مأروض (orang yang terkena pilek), dan الرعدة (gemetar), dengan بفلان أرض. Wiktionary mencatat dua makna, “bumi, tanah” dan “pilek”. Karena itu cabang diberi nomor asal, dan kata dari asal kedua dan ketiga tidak dibaca sebagai turunan “bumi”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'كُلُّ شَيْءٍ يَسْفُلُ وَيُقَابِلُ السَّمَاءَ',
		senses: ['bumi, tanah', 'pilek (zukam)', 'gemetar'],
		quotes: [
			maqayis(1, 79, 'ءرض', 'الهمزة والراء والضاد ثلاثة أصول، أصل يتفرع وتكثر مسائله'),
			maqayis(1, 80, 'ءرض', 'فكل شيء يسفل ويقابل السماء'),
			laneQuote('u_A0', 610, 'that whereon are mankind'),
			wiktQuote('urd', 'ءرض', 'related to earth, land')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'urd-ard',
			lemma: 'أَرْض',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'bumi; tanah; negeri',
			link: 'Ini kata utama dari asal pertama. Ibnu Fāris menulis والأرض: التي نحن عليها, “bumi, yang kita pijak”. Lane mencatat الأَرْضُ sebagai bumi yang menjadi tempat manusia, dan juga tanah, lantai, atau negeri. Wiktionary memberi arti tanah.',
			kindEvidence: L(610),
			senseIndex: 0,
			sources: [L(610), maqayisRef(1, 80, 'ءرض'), w],
			confidence: 'high'
		},
		{
			id: 'urd-aruda',
			lemma: 'أَرُضَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'menjadi subur; menjadi baik (tentang tanah)',
			link: 'Lane mencatat أَرُضَتِ الأَرْضُ sebagai “tanah itu menjadi subur dan baik” dan menyebut maṣdarnya أَرَاضَة. Ibnu Fāris menyebut أرض أريضة sebagai tanah yang lunak dan baik, yang bercabang dari asal pertama.',
			senseIndex: 0,
			sources: [L(605), maqayisRef(1, 80, 'ءرض')],
			confidence: 'medium'
		},
		{
			id: 'urd-araadah',
			lemma: 'أَرَاضَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			glossId: 'kesuburan (tanah)',
			link: 'Lane mencatat أَرَاضَةٌ sebagai maṣdar أَرُضَ, kesuburan tanah.',
			kindEvidence: L(605),
			senseIndex: 0,
			sources: [L(605)],
			confidence: 'medium'
		},
		{
			id: 'urd-ariid',
			lemma: 'أَرِيض',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'subur; baik; lunak (tentang tanah)',
			link: 'Lane mencatat أَرِيضٌ sebagai “part. n. dari أَرُضَ” dan أَرْضٌ أَرِيضَةٌ sebagai tanah yang subur, enak dipandang, atau lunak. Ibnu Fāris menyebut رجل أريض للخير, orang yang layak bagi kebaikan, yang diserupakan dengan tanah yang baik.',
			note: 'Lane menyebutnya part. n. dari أَرُضَ (kata kerja berpola فَعُلَ).',
			kindEvidence: L(618),
			senseIndex: 0,
			sources: [L(618), maqayisRef(1, 80, 'ءرض')],
			confidence: 'medium'
		},
		{
			id: 'urd-taarrada',
			lemma: 'تَأَرَّضَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menetap di tanah; berdiam; (tentang rumput) sudah dapat dipangkas',
			link: 'Bentuk V (تَفَعَّلَ). Ibnu Fāris menyebut تأرض فلان: إذا لزم الأرض, “ia melekat pada tanah”, dan تأرض النبت, tumbuhan sudah dapat dipangkas. Lane mencatat تارّض sebagai “ia melekat pada tanah dan tidak meninggalkannya” dan “ia berdiam di tempat itu”.',
			senseIndex: 0,
			sources: [L(608), maqayisRef(1, 80, 'ءرض'), maqayisRef(1, 81, 'ءرض')],
			confidence: 'medium'
		},
		{
			id: 'urd-aradah',
			lemma: 'أَرَضَة',
			kind: 'isim-jamid',
			pattern: 'فَعَلَة',
			glossId: 'rayap; serangga pemakan kayu',
			link: 'Lane mencatat أَرَضَةٌ sebagai serangga yang memakan kayu, dan satu jenisnya menembus ke dalam tanah serta membuat tempat tinggal dari tanah liat. Wiktionary mendaftarkannya sebagai kata benda akar ini dengan arti rayap. Sumber tidak menyatakan hubungan turunan dari makna “bumi”.',
			kindEvidence: L(614),
			senseIndex: 0,
			sources: [L(614), w],
			confidence: 'medium'
		},
		{
			id: 'urd-ard-rheum',
			lemma: 'أَرْض',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'pilek (zukam)',
			link: 'Ini kata pokok dari asal kedua. Ibnu Fāris menulis فالأرض الزكمة, “الأرض adalah pilek”. Lane mencatat أَرْضٌ juga sebagai “rheum”, padanan زُكَام. Halaman akar Wiktionary memuat “pilek” hanya sebagai makna akar.',
			note: 'Jenis kata belum ditentukan.',
			senseIndex: 1,
			sources: [L(610), maqayisRef(1, 80, 'ءرض')],
			confidence: 'high'
		},
		{
			id: 'urd-aarada',
			lemma: 'آرَضَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membuat seseorang terkena pilek (zukam)',
			link: 'Ini kata dari asal kedua. Lane mencatat آرَضَهُ sebagai “Allah membuatnya terkena زُكَام (pilek)”. Ibnu Fāris menyebut الأرض الزكمة, dan halaman akar Wiktionary memuat makna “pilek” sebagai makna kedua akar ini.',
			senseIndex: 1,
			sources: [L(607), maqayisRef(1, 80, 'ءرض')],
			confidence: 'medium'
		},
		{
			id: 'urd-maruud',
			lemma: 'مَأْرُوض',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang terkena pilek (zukam)',
			link: 'Ini kata dari asal kedua. Ibnu Fāris menulis رجل مأروض، أي: مزكوم. Lane mencatat مَأْرُوضٌ sebagai orang yang terkena زُكَام, dan juga kayu yang dimakan أَرَضَة. Lane mencatat kata kerjanya أُرِضَ (bentuk pasif), dan menyebut bahwa menurut kaidah, bila dari آرَضَ, seharusnya مُؤْرَض.',
			senseIndex: 1,
			sources: [L(621), maqayisRef(1, 80, 'ءرض')],
			confidence: 'high'
		},
		{
			id: 'urd-ard-tremble',
			lemma: 'أَرْض',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'gemetar; menggigil karena demam',
			link: 'Ini kata dari asal ketiga. Ibnu Fāris menulis يقال: بفلان أرض، أي: رعدة, “si fulan terkena gemetar”, dengan syair Dzū ar-Rummah sebagai contoh. Lane mencatat arti menggigil karena demam atau gemetar, dan menurut sebagian pusing.',
			note: 'Jenis kata belum ditentukan.',
			senseIndex: 2,
			sources: [L(610), maqayisRef(1, 80, 'ءرض')],
			confidence: 'medium'
		}
	]
};
