import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('un1', entry);
const M1 = maqayisRef(5, 431, 'نصف');
const M2 = maqayisRef(5, 432, 'نصف');
const W = wikt('nsf', 'نصف');

/**
 * ن ص ف: separuh, dan dari situ pembagian yang adil. Akar sehat: wazan dibaca dari lema. Artikel Lane
 * pendek (sembilan entri): cabang bertumpu juga pada Ibnu Fāris, Wiktionary, dan data kata kerja.
 */
export const nsf: RootFamily = {
	root: 'نصف',
	slug: 'nsf',
	core: {
		short: 'Separuh: setengah dari sesuatu, dan dari situ pertengahan serta pembagian yang adil.',
		id: 'Ibnu Fāris menyebut akar ini sebagai dua asal yang sahih (أصلان صحيحان). Asal pertama menunjuk pada شطر الشيء, separuh sesuatu: نصف الشيء ونصيفه شطره, إناء نصفان (bejana yang airnya sampai separuh), نصف النهار ينصف انتصف (tengah hari), النصف yang berarti pertengahan usia, dan ia menulis والنصف: الإنصاف أيضا, “النصف juga berarti الإنصاف (berlaku adil)”. Asal kedua ia sebut sebagai sejenis pelayanan dan pemakaian (جنس من الخدمة والاستعمال), tetapi uraian asal itu tidak ada dalam entri salinan digital yang dipakai, sehingga tidak ada cabang yang dikaitkan dengannya. Salinan itu juga memuat penanda judul yang memotong satu kata di tengah (والإ-نصاف في المعاملة, “keadilan dalam bermuamalah, seolah rela dengan separuh”); bacaan الإنصاف di sini adalah bacaan penulis. Lane mencatat أَنْصَفَهُ sebagai berlaku adil kepadanya, اِنْتَصَفَ sebagai menjadi separuh, dan نَصَف sebagai setengah baya. Halaman Appendix Wiktionary memberi dua baris makna: membagi sama rata, dan membagi adil atau memperlakukan secara adil. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'شَطْرُ الشَّيْءِ',
		quotes: [
			maqayis(5, 431, 'نصف', 'النون والصاد والفاء أصلان صحيحان'),
			maqayis(5, 432, 'نصف', 'فالأول نصف الشيء ونصيفه: شطره'),
			laneQuote('un1', 199, 'He did justice to him'),
			wiktQuote('nsf', 'نصف', 'Forms terms related to dividing equally'),
			wiktQuote('nsf', 'نصف', 'Forms terms related to dividing fairly or treating justly')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'nsf-nisf',
			lemma: 'نِصْف',
			kind: 'belum-ditentukan',
			pattern: 'فِعْل',
			glossId: 'separuh; setengah',
			link: 'Ibnu Fāris menulis نصف الشيء ونصيفه: شطره, “separuh sesuatu ialah bagiannya yang setengah”, dengan contoh إناء نصفان, bejana yang airnya sampai separuh. Lane memakai النِّصْف dalam طُبِخَ عَلَى النِّصْفِ, “dimasak sampai tinggal separuh”. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [M2, L(201), W],
			confidence: 'high'
		},
		{
			id: 'nsf-nasif',
			lemma: 'نَصِيف',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'separuh; (menurut Lane) kerudung perempuan',
			link: 'Ibnu Fāris menulis نصف الشيء ونصيفه: شطره, dan menyamakan نصيف dengan نصف seperti ثمن dan ثمين. Lane mencatat نَصِيفٌ sebagai kerudung perempuan.',
			note: 'Kedua arti ini dicatat sumber yang berbeda dan tidak dihubungkan. Jenis tidak ditetapkan.',
			sources: [M2, L(203)],
			confidence: 'medium'
		},
		{
			id: 'nsf-nasaf',
			lemma: 'نَصَف',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'setengah baya; di tengah-tengah',
			link: 'Lane mencatat نَصَفٌ untuk tempat yang berada di tengah antara dua tempat, dan untuk perempuan atau laki-laki setengah baya. Ibnu Fāris menulis والنصف: بين المسنة والحدثة, “setengah baya, antara yang tua dan yang muda”. Halaman Appendix Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			note: 'Jenis tidak ditetapkan oleh sumber.',
			sources: [L(202), M2, W],
			confidence: 'high'
		},
		{
			id: 'nsf-intasafa',
			lemma: 'اِنْتَصَفَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mencapai pertengahan; menjadi separuh; menuntut hak sepenuhnya',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat اِنْتَصَفَ sebagai menjadi separuh (sering untuk siang hari), dan اِنْتَصَفَ مِنْهُ sebagai menuntut haknya darinya sepenuhnya, sehingga keduanya sejajar. Ibnu Fāris menulis ونصف النهار ينصف: انتصف. Data kata kerja Wiktionary memberi arti mencapai pertengahan.',
			sources: [L(200), verb('انتصف-VIII-1', true), M2, W],
			confidence: 'high'
		},
		{
			id: 'nsf-intisaf',
			lemma: 'اِنْتِصَاف',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pencapaian pertengahan; penuntutan hak',
			link: 'Maṣdar اِنْتَصَفَ menurut data kata kerja Wiktionary (maṣdar bentuk VIII).',
			sources: [verb('انتصف-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'nsf-munassaf',
			lemma: 'مُنَصَّف',
			kind: 'belum-ditentukan',
			glossId: 'perasan atau minuman yang dimasak sampai tinggal separuh',
			link: 'Lane mencatat مُنَصَّفٌ sebagai perasan atau minuman yang dimasak sampai separuhnya hilang, dan menyebut طُبِخَ عَلَى النِّصْفِ untuk anggur yang dimasak sampai tinggal separuh.',
			note: 'Jenis tidak ditetapkan oleh sumber; Lane memberi arti sebagai kata benda.',
			sources: [L(205), L(201)],
			confidence: 'medium'
		},
		{
			id: 'nsf-ansafa',
			lemma: 'أَنْصَفَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'berlaku adil kepada; memberi seseorang haknya',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau memberi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat أَنَصَفَهُ sebagai “ia berlaku adil kepadanya, memberinya haknya dari orang lain”. Data kata kerja Wiktionary memberi arti membagi dua, membagi dengan adil, dan berlaku adil. Ibnu Fāris menulis والنصف: الإنصاف أيضا, mengaitkan keadilan dengan separuh.',
			sources: [L(199), verb('أنصف-IV-1', true), M2, W],
			confidence: 'high'
		},
		{
			id: 'nsf-insaf',
			lemma: 'إِنْصَاف',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'keadilan; pemberian hak',
			link: 'Maṣdar أَنْصَفَ. Lane menulis إِنْصَافٌ sebagai “pemberian apa yang menjadi hak”, atau pelaksanaan keadilan, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk IV. Ibnu Fāris menyebut الإنصاف dalam bermuamalah seolah rela dengan separuh (lihat catatan di makna inti tentang kata yang terpotong).',
			sources: [L(199), verb('أنصف-IV-1', true), M2, W],
			confidence: 'high'
		}
	]
};
