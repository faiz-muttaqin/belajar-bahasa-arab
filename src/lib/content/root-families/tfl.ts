import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('u_T0', entry);
const M = maqayisRef(3, 413, 'طفل');

/**
 * ط ف ل: anak kecil yang baru lahir (المولود الصغير); dari situ masa kanak-kanak, yang lembut,
 * induk yang bersama anaknya, dan awal gelap. Akar sehat: wazan dibaca dari lema oleh validator.
 * Tidak ada halaman Appendix Wiktionary; sumbernya Lane, Maqāyīs, data kata kerja Wiktionary, dan
 * entri lema Wiktionary (طفل, طفولة).
 */
export const tfl: RootFamily = {
	root: 'طفل',
	slug: 'tfl',
	core: {
		short:
			'Anak kecil yang baru lahir, dan induk yang bersama anaknya; dari situ masa kanak-kanak dan yang lembut; awal gelap disebut Ibnu Fāris dari bab ini atau dekat dengannya.',
		id: 'Ibnu Fāris menyebut akar ط ف ل asal yang sahih dan beraturan (أصل صحيح مطرد) yang kemudian diqiyāskan, dan menyatakan bahwa asalnya adalah المولود الصغير (anak kecil yang baru lahir): هو طفل dan الأنثى طفلة. Ia lalu menyebut المطفل (gazel betina yang bersama anaknya, dan masih dekat dengan masa melahirkan) dan طفلنا إبلنا تطفيلا (kami memperlakukan unta dengan lembut dalam perjalanan karena anak-anaknya bersama mereka), dan menutupnya dengan فهذا هو الأصل (inilah asalnya). Sebagai turunan darinya (ومما اشتق منه) ia menyebut طفلة untuk perempuan yang lembut (dibedakan dengan fatḥah pada huruf pertama, sedangkan huruf pertama طِفْلَة, anak perempuan, berkasrah), dan, menurutnya dari bab ini atau dekat dengannya (ومن الباب أو قريب منه), طفل الظلام: awal gelap, yang dinamai demikian karena sedikit dan tipisnya. Lane mencatat طِفْل sebagai anak atau yang muda dari sesuatu, bayi yang baru lahir, atau anak sampai ia membedakan (sebagian menyebut sampai baligh), serta arti kiasan, antara lain malam atau bagian awalnya. Entri Wiktionary untuk طِفْل memberi arti anak (di bawah umur). Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'المَوْلُودُ الصَّغِير',
		quotes: [
			maqayis(
				3,
				413,
				'طفل',
				'الطاء والفاء واللام أصل صحيح مطرد، ثم يقاس عليه، والأصل: المولود الصغير'
			),
			laneQuote('u_T0', 595, 'A young one, or youngling, or the young')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'tfl-tifl',
			lemma: 'طِفْل',
			kind: 'isim-jamid',
			pattern: 'فِعْل',
			glossId: 'anak kecil; bayi yang baru lahir; yang muda dari sesuatu',
			link: 'Ibnu Fāris menyebut asal akar ini adalah المولود الصغير: هو طفل. Lane mencatat طِفْل sebagai anak atau yang muda dari sesuatu, bayi yang baru lahir, atau anak sampai ia membedakan (sebagian menyebut sampai baligh), dengan jamak أَطْفَال. Wiktionary mencatat arti anak (di bawah umur), juga sebagai kata kolektif.',
			note: 'Jenisnya isim jamid karena Ibnu Fāris menyebutnya sebagai asal akar ini dan Wiktionary tidak menurunkannya dari kata kerja. Lane mencatat feminin طِفْلَة, dan bahwa طِفْل sendiri dipakai juga untuk perempuan, dua, dan jamak; serta sejumlah arti kiasan: bagian kecil dari sesuatu, percikan api, dan malam atau bagian awalnya.',
			kindEvidence: M,
			sources: [L(595), M, wiktLemma('tfl', 'طفل')],
			confidence: 'high'
		},
		{
			id: 'tfl-tiflah',
			lemma: 'طِفْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'anak perempuan',
			link: 'Ibnu Fāris menyebut والأنثى طفلة, dan Lane mencatat طِفْلَة sebagai feminin طِفْل.',
			note: 'Jangan tertukar dengan طَفْلَة (huruf pertama berfatḥah), perempuan yang lembut. Sumber hanya menyebutnya bentuk feminin طِفْل dan tidak menyebut jenis kata tersendiri, sehingga jenisnya tidak ditetapkan.',
			sources: [L(595), M],
			confidence: 'high'
		},
		{
			id: 'tfl-atfal',
			lemma: 'أَطْفَال',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَال',
			glossId: 'anak-anak (jamak طِفْل)',
			link: 'Lane mencatat أَطْفَال sebagai jamak طِفْل (menurut Zj, S, O, Msb, TA), dan Wiktionary mencatatnya sebagai jamak طِفْل. Lane juga memakai أَطْفَالُهَا (anak-anaknya) ketika menerangkan طَفَّلَ الإِبِلَ.',
			note: 'Jamak bukan salah satu jenis kata dalam daftar ini, sehingga jenisnya dibiarkan belum ditentukan.',
			sources: [L(595), L(591), wiktLemma('tfl', 'طفل')],
			confidence: 'high'
		},
		{
			id: 'tfl-tufulah',
			lemma: 'طُفُولَة',
			kind: 'masdar',
			pattern: 'فُعُولَة',
			glossId: 'masa kanak-kanak; keadaan sebagai anak',
			link: 'Lane mencatat طُفُولِيَّة dengan padanan طُفُولَة: keadaan seorang طِفْل (masa bayi awal, atau lebih luas masa kanak-kanak; keterangan ini tambahan Lane). Lane menyebut kata-kata ini maṣdar (kurung siku, tambahan Lane) yang menurut TA tidak mempunyai kata kerja. Lane juga mencatat طُفُولَة sebagai maṣdar طَفُلَ dalam arti menjadi lunak. Wiktionary mencatat arti masa kanak-kanak.',
			kindEvidence: L(590),
			sources: [L(605), L(590), wiktLemma('tfl', 'طفولة')],
			confidence: 'high'
		},
		{
			id: 'tfl-tafula',
			lemma: 'طَفُلَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'menjadi lunak atau lembut',
			link: 'Lane mencatat طَفُلَ: sesuatu menjadi lunak atau lembut, dan menyamakannya dengan رَخُصَ (menurut TA). Keterangan di kurung siku yang mengaitkannya dengan طِفْل adalah tambahan Lane. Maṣdarnya menurut Lane طَفَالَة dan طُفُولَة.',
			note: 'Lane menyebut beberapa arti lain untuk bentuk طَفَلَ dari akar yang sama (waktu setelah matahari terbit, matahari condong ke terbenam, dan lainnya), yang tidak dibahas di sini.',
			sources: [L(590)],
			confidence: 'medium'
		},
		{
			id: 'tfl-taflah',
			lemma: 'طَفْلَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'perempuan yang lembut dan halus',
			link: 'Ibnu Fāris menyebut bahwa orang menamai perempuan yang lembut (الناعمة) طفلة, seakan-akan ia diserupakan dengan طِفْلَة (anak perempuan) dalam kelembutannya, lalu keduanya dibedakan dengan fatḥah pada yang ini dan kasrah pada yang pertama. Lane mencatat طَفْل sebagai yang lunak atau lembut, dan bentuk dengan ة dipakai untuk perempuan.',
			note: 'Jangan tertukar dengan طِفْلَة (huruf pertama berkasrah), anak perempuan.',
			sources: [M, L(594)],
			confidence: 'high'
		},
		{
			id: 'tfl-tafl',
			lemma: 'طَفْل',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'lunak; lembut',
			link: 'Lane mencatat طَفْل (huruf pertama berfatḥah) sebagai yang lunak atau lembut, dipakai untuk apa saja, dengan feminin ber-ة untuk gadis atau perempuan. Lane memberi contoh بَنَانٌ طَفْلٌ (jari atau ujung jari yang lembut).',
			note: 'Berbeda dari طِفْل (anak kecil) pada harakat huruf pertama.',
			sources: [L(594)],
			confidence: 'medium'
		},
		{
			id: 'tfl-tufayl',
			lemma: 'طُفَيْل',
			kind: 'tashghir',
			pattern: 'فُعَيْل',
			glossId: 'anak kecil (bentuk pengecilan طِفْل); nama seorang laki-laki',
			link: 'Lane mencatat طُفَيْل sebagai bentuk pengecilan (taṣghīr) طِفْل, dan juga sebagai nama seorang laki-laki dari Kufah yang menyusup ke pesta tanpa diundang (menurut ISk, S, O, Msb, K).',
			sources: [L(600), L(606)],
			confidence: 'medium'
		},
		{
			id: 'tfl-tuffila',
			lemma: 'طَفَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId:
				'memperlakukan unta dengan lembut dalam perjalanan agar anak-anaknya dapat menyusul; (malam) mulai gelap',
			link: 'Ibnu Fāris menyebut طفلنا إبلنا تطفيلا: unta itu bersama anak-anaknya, maka kami berlaku lembut kepadanya dalam perjalanan; ia menutup deretan ini dengan فهذا هو الأصل (inilah asalnya). Lane mencatat طَفَّلَ الإِبِلَ: ia memperlakukan unta dengan lembut dalam perjalanan agar anak-anaknya (أَطْفَالُهَا) dapat menyusul, dan طَفَّلَ اللَّيْلُ: malam mulai gelap (menurut S dan O) atau mendekat (menurut K).',
			sources: [L(591), M],
			confidence: 'high'
		},
		{
			id: 'tfl-mutfil',
			lemma: 'مُطْفِل',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'betina yang bersama anaknya yang masih kecil',
			link: 'Ibnu Fāris menyebut المطفل: الظبية معها طفلها, yaitu gazel betina yang bersama anaknya dan masih dekat dengan masa melahirkan. Lane mencatat مُطْفِل untuk betina dari manusia dan hewan liar serta unta: yang memiliki anak kecil bersamanya, atau yang baru melahirkan.',
			sources: [L(611), M],
			confidence: 'high'
		},
		{
			id: 'tfl-atfala',
			lemma: 'أَطْفَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: '(perempuan atau betina) mempunyai anak kecil; melahirkan',
			link: 'Lane mencatat اطفلت untuk perempuan dan betina dari unta: ia mempunyai seorang طِفْل (anak kecil), atau (menurut Msb) ia melahirkan.',
			sources: [L(592)],
			confidence: 'medium'
		},
		{
			id: 'tfl-tatafwala',
			lemma: 'تَطَفَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'datang ke jamuan tanpa diundang; menyusup; mencampuri urusan orang',
			link: 'Lane mencatat تَطَفَّلَ: ia menjadi penyusup ke pesta tanpa diundang, atau (menurut satu keterangan) ia meniru Ṭufayl, dan Lane menyebut bahwa kata ini termasuk ucapan orang Irak (menurut Lth dan Msb). Data kata kerja Wiktionary mencatat arti menyusup, mencampuri urusan orang, dan hidup menumpang.',
			note: 'Lane menghubungkannya dengan nama Ṭufayl (lihat طُفَيْلِيّ), bukan dengan arti anak kecil.',
			sources: [L(593), verb('تطفل-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'tfl-tatafful',
			lemma: 'تَطَفُّل',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'penyusupan; sikap menumpang atau mencampuri tanpa diundang',
			link: 'Data kata kerja Wiktionary mencatat تَطَفُّل sebagai maṣdar تَطَفَّلَ; artinya mengikuti arti kata kerja itu.',
			sources: [verb('تطفل-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'tfl-mutatafwil',
			lemma: 'مُتَطَفِّل',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'penyusup; orang yang datang atau ikut campur tanpa diundang',
			link: 'Data kata kerja Wiktionary mencatat مُتَطَفِّل sebagai isim fā‘il تَطَفَّلَ; artinya mengikuti arti kata kerja itu.',
			sources: [verb('تطفل-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'tfl-tufayli',
			lemma: 'طُفَيْلِيّ',
			kind: 'isim-mansub',
			pattern: 'فُعَيْلِيّ',
			glossId: 'orang yang menyusup ke jamuan tanpa diundang',
			link: 'Lane mencatat طُفَيْلِيّ sebagai nisbah dari طُفَيْل, nama seorang laki-laki dari Kufah yang suka menyusup ke pesta tanpa diundang (menurut ISk, S, O, Msb, K). Lane menyatakan bahwa orang Arab dalam bahasa aslinya menyebut orang seperti itu وَارِش.',
			sources: [L(606)],
			confidence: 'medium'
		}
	]
};
