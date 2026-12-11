import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('ud0', entry);
const M = maqayisRef(2, 274, 'درب');
const W = wikt('drb', 'درب');

/**
 * د ر ب: terbiasa dan melekat pada sesuatu; dari situ kebiasaan, latihan, dan kecakapan. Akar sehat:
 * wazan dibaca dari lema. Wiktionary menduga akar ini mungkin bukan akar sungguhan; Lane menyebut
 * دَرْب (lorong) bukan kata Arab.
 */
export const drb: RootFamily = {
	root: 'درب',
	slug: 'drb',
	core: {
		short: 'Terbiasa dan melekat pada sesuatu: kebiasaan, latihan, dan kecakapan.',
		id: 'Ibnu Fāris menyebut bahwa yang sahih dari akar ini ialah satu asal, yaitu menjadi terpikat pada sesuatu dan melekat padanya (أن يغرى بالشيء ويلزمه): درب بالشيء إذا لزمه ولصق به, dari bab ini penamaan العادة dan التجربة sebagai دربة, “kebiasaan” dan “percobaan”. Lane mencatat دَرِبَ بِهِ sebagai menjadi terbiasa dengannya atau terikat padanya, دُرْبَة sebagai kebiasaan dan keberanian, dan مُدَرَّب sebagai orang yang berpengalaman. Lane (mengutip Mṣb) menyebut دَرْب (lorong atau celah) bukan kata asal Arab. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan melatih dan menambahkan dugaan bahwa ini mungkin bukan akar sungguhan, melainkan arti “melatih” yang berkembang dari دَرْب. Dugaan itu tentang sejarah kata; Ibnu Fāris dan Lane memuat arti “terbiasa” sebagai arti pokok, dan itulah yang dipakai di sini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'أَنْ يُغْرَى بِالشَّيْءِ وَيَلْزَمَهُ',
		quotes: [
			maqayis(2, 274, 'درب', 'الدال والراء والباء الصحيح منه أصل واحد'),
			maqayis(2, 274, 'درب', 'يقال درب بالشيء، إذا لزمه، ولصق به'),
			laneQuote('ud0', 482, 'He accustomed, or habituated, him to it'),
			wiktQuote('drb', 'درب', 'related to training')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'drb-dariba',
			lemma: 'دَرِبَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'terbiasa dengan; melekat pada; mahir',
			link: 'Kata kerja dasar akar ini. Lane mencatat دَرِبَ بِهِ (مضارع يَدْرَبُ) sebagai “ia menjadi terbiasa dengannya, terikat atau terpikat padanya”. Ibnu Fāris menulis درب بالشيء إذا لزمه ولصق به. Data kata kerja Wiktionary memberi arti membiasakan diri, berlatih, dan terampil.',
			sources: [L(481), verb('درب-1'), M, W],
			confidence: 'high'
		},
		{
			id: 'drb-darab',
			lemma: 'دَرَب',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'keterbiasaan; kemahiran',
			link: 'Maṣdar دَرِبَ. Lane menulis inf. n. دَرَبٌ dan دُرْبَةٌ untuk دَرِبَ بِهِ, dan data kata kerja Wiktionary serta halaman Appendix (I-vn-head) memuatnya sebagai maṣdar.',
			kindEvidence: L(481),
			sources: [L(481), verb('درب-1'), W],
			confidence: 'high'
		},
		{
			id: 'drb-durbah',
			lemma: 'دُرْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'kebiasaan; keberanian terbiasa menghadapi sesuatu',
			link: 'Ibnu Fāris menulis ومن هذا الباب تسميتهم العادة والتجربة دربة, “dari bab ini penamaan kebiasaan dan pengalaman sebagai دربة”. Lane mencatat دُرْبَةٌ sebagai kebiasaan, pembiasaan, dan keberanian menghadapi perang atau suatu urusan, dengan contoh مَا زِلْتُ أَعْفُو عَنْ فُلَانٍ حَتَّى ٱتَّخَذَهَا دُرْبَةً.',
			note: 'Lane menyebut دُرْبَة juga sebagai kata benda sederhana, bukan maṣdar; jenis tidak ditetapkan.',
			sources: [L(488), M, verb('درب-1')],
			confidence: 'high'
		},
		{
			id: 'drb-darib',
			lemma: 'دَرِب',
			kind: 'belum-ditentukan',
			pattern: 'فَعِل',
			glossId: 'yang terbiasa; yang mahir',
			link: 'Lane menyebut دَرِبٌ (dalam kurung siku, partisip دَرِبَ) sebagai هُوَ دَرِبٌ بِهِ, “ia terbiasa dan mahir dalam hal itu”, dan دَارِبٌ sebagai terampil dalam keahlian tangannya.',
			note: 'Jenis tidak ditetapkan; Lane menyebutnya partisip dalam kurung siku.',
			sources: [L(487), L(492), verb('درب-1')],
			confidence: 'high'
		},
		{
			id: 'drb-darraba',
			lemma: 'دَرَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'melatih; membiasakan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi pada objek (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat درّبهُ بِهِ sebagai “ia membiasakannya atau melatihnya padanya”, dan دَرَّبَ untuk melatih burung pemburu. Data kata kerja Wiktionary memberi arti membiasakan dan melatih. Artinya sejalan dengan arah itu.',
			sources: [L(482), verb('درب-II-1', true), W],
			confidence: 'high'
		},
		{
			id: 'drb-tadrib',
			lemma: 'تَدْرِيب',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pelatihan; pembiasaan',
			link: 'Maṣdar دَرَّبَ. Lane menulis inf. n. تَدْرِيبٌ untuk درّبهُ, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk II.',
			sources: [L(482), verb('درب-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'drb-mudarrab',
			lemma: 'مُدَرَّب',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang berpengalaman; yang terlatih',
			link: 'Lane mencatat مُدَرَّبٌ sebagai orang yang telah diuji dan terbukti dalam urusan, berpengalaman atau ahli, sinonim مُجَرَّب. Data kata kerja Wiktionary mencatatnya sebagai isim maf‘ūl bentuk II.',
			kindEvidence: verb('درب-II-1', true),
			sources: [L(493), verb('درب-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'drb-mudarrib',
			lemma: 'مُدَرِّب',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'pelatih; yang melatih',
			link: 'Pelaku دَرَّبَ. Data kata kerja Wiktionary mencatat مُدَرِّب sebagai isim fā‘il bentuk II, dan halaman Appendix memberi arti “pelatih”. Lane mencatat مُدَرِّبٌ sebagai sinonim مُجَرِّب menurut Ṣiḥāḥ.',
			note: 'Arti “pelatih” adalah arti Wiktionary; Lane mencatat arti sinonim مُجَرِّب, yang mencoba atau menguji.',
			register: 'msa',
			sources: [verb('درب-II-1', true), L(494), W],
			confidence: 'medium'
		},
		{
			id: 'drb-tadarraba',
			lemma: 'تَدَرَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berlatih; membiasakan diri',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber sejalan. Lane mencatat تدرّب sebagai pasif-akibat دَرَّبَ, “menjadi terlatih”, dan sebagai ragam دَرِبَ بِهِ. Halaman Appendix Wiktionary menuliskan bentuk V dengan arti berlatih.',
			sources: [L(484), L(481), W],
			confidence: 'high'
		},
		{
			id: 'drb-adraba',
			lemma: 'أَدْرَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memasuki wilayah musuh (Romawi); menabuh genderang',
			link: 'Lane mencatat ادرب القَوْمُ sebagai “rombongan itu memasuki wilayah musuh di tanah Romawi” dan juga “ia menabuh genderang”. Halaman Appendix Wiktionary memberi arti memasuki negeri musuh. Arti ini tidak jelas mengikuti arah umum bentuk IV (membuat atau menjadikan) dan tidak dihubungkan sumber dengan arti “terbiasa”.',
			note: 'Lane mengaitkan arti pertama dengan دَرْب, nama celah gunung (Derbe) di batas wilayah Romawi.',
			sources: [L(483), W],
			confidence: 'high'
		},
		{
			id: 'drb-darb',
			lemma: 'دَرْب',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'celah sempit; lorong; gerbang jalan',
			link: 'Lane mencatat دَرْبٌ sebagai kata yang tidak berasal dari bahasa Arab (kutipan Mṣb), nama kota Derbe dekat Gerbang Kilikia, lalu tempat masuk atau celah sempit ke wilayah Romawi, dan gerbang atau jalan sempit. Ibnu Fāris menulis ودرب المدينة معروف, “درب kota itu dikenal”, dan menyatakan bila kata itu Arab sahih, ia mengikuti bab ini karena orang melatih diri melewatinya.',
			note: 'Lane menyebut دَرْب bukan kata Arab asli, sehingga hubungannya dengan akar ini tidak pasti; jenis tidak ditetapkan.',
			sources: [L(485), M, W],
			confidence: 'low'
		}
	]
};
