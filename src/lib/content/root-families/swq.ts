import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb } from './sources.js';

const L = (entry: number) => lane('us0', entry);
const M = maqayisRef(3, 117, 'سوق');

/**
 * س و ق: menggiring. Akar lemah (huruf tengah و): pola ditulis eksplisit, tidak dibaca dari lema.
 * Tidak ada halaman Appendix Wiktionary untuk akar ini; sumber utama Lane, Maqāyīs, dan data kata kerja Wiktionary.
 */
export const swq: RootFamily = {
	root: 'سوق',
	slug: 'swq',
	core: {
		short: 'Menggiring sesuatu agar berjalan ke depan; dari situ pasar, betis, dan yang digiring.',
		id: 'Ibnu Fāris menyebut akar س و ق sebagai satu asal, yaitu حَدْو الشَّيْء: menggiring atau menghalau sesuatu. Lane membuka artikelnya dengan سَاقَ المَاشِيَةَ, yaitu menggiring ternak. Menurut Ibnu Fāris, kata سُوق (pasar) berasal dari makna ini karena “apa pun digiring ke sana”, dan سَاق (betis) disebut demikian karena orang yang berjalan terbawa maju di atasnya. Lane mencatat pula سِيَاق sebagai mahar yang dikirim kepada perempuan, karena mahar orang Arab dahulu berupa unta yang digiring. Karena akar ini lemah, huruf و di tengah tampak sebagai و pada سَوْق tetapi menjadi alif pada سَاقَ; pola kata ditulis eksplisit dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'حَدْوُ الشَّيْءِ',
		quotes: [
			maqayis(3, 117, 'سوق', 'السين والواو والقاف أصل واحد، وهو حدو الشيء.'),
			laneQuote('us0', 2884, 'He drove the cattle [or the beast]')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'swq-saqa',
			lemma: 'سَاقَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menggiring; menghalau; mengemudikan',
			link: 'Kata kerja dasar akar ini: Lane mencatat arti menggiring ternak dan mendesaknya berjalan. Data Wiktionary menambahkan arti “mengemudikan”.',
			note: 'Huruf و di tengah menjadi alif (س-و-ق menjadi سَاقَ).',
			sources: [L(2884), verb('ساق-1'), M],
			confidence: 'high'
		},
		{
			id: 'swq-sawq',
			lemma: 'سَوْق',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'penggiringan; hal menggiring',
			link: 'Maṣdar dari سَاقَ. Ibnu Fāris menulis ساقه يسوقه سوقا, dan Lane mendaftarkannya sebagai maṣdar pertama.',
			kindEvidence: L(2884),
			sources: [L(2884), verb('ساق-1'), M],
			confidence: 'high'
		},
		{
			id: 'swq-siyaq',
			lemma: 'سِيَاق',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId:
				'penggiringan; mahar yang dikirim kepada perempuan; lanjutan atau alur pembicaraan (konteks)',
			link: 'Lane mencatat سِيَاق sebagai maṣdar سَاقَ, dan sebagai kata benda berarti mahar, karena mahar dahulu berupa unta yang digiring. Arti lanjutan atau alur pembicaraan (konteks) disebut Lane dalam tanda kurung siku, dengan tanda kiasan dugaan.',
			kindEvidence: L(2884),
			sources: [L(2884), L(2901), verb('ساق-1')],
			confidence: 'medium'
		},
		{
			id: 'swq-saiq',
			lemma: 'سَائِق',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'penggiring; yang menggiring',
			link: 'Pelaku perbuatan سَاقَ: Lane mencatatnya sebagai pelaku dalam سَاقَ المَاشِيَةَ, yaitu penggiring. Data kata kerja Wiktionary mendaftarkannya sebagai isim fā‘il سَاقَ (yang di sana juga berarti mengemudikan), tanpa arti tersendiri.',
			sources: [L(2905), verb('ساق-1')],
			confidence: 'high'
		},
		{
			id: 'swq-suq',
			lemma: 'سُوق',
			kind: 'belum-ditentukan',
			pattern: 'فُعْل',
			glossId: 'pasar; tempat perniagaan',
			link: 'Lane mencatat arti tempat berdagang dan menyebut “disebut demikian karena orang menggiring barang dagangannya ke sana”. Ibnu Fāris juga menyatakan السُّوق مشتقة dari makna menggiring.',
			note: 'Jenis kata tidak ditetapkan oleh sumber yang ada, sehingga dibiarkan belum ditentukan.',
			sources: [L(2895), M],
			confidence: 'high'
		},
		{
			id: 'swq-tasawwaqa',
			lemma: 'تَسَوَّقَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berjual beli di pasar; berbelanja',
			link: 'Bentuk V (تَفَعَّلَ) dari سُوق: Lane mencatat تسوّق القَوْمُ sebagai orang-orang berdagang, menjual dan membeli di pasar. Data Wiktionary memberi arti “berbelanja”.',
			note: 'Arti “berbelanja” hanya dari data kata kerja Wiktionary.',
			sources: [L(2888), verb('تسوق-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'swq-sawwaqa',
			lemma: 'سَوَّقَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memasarkan',
			link: 'Bentuk II (فَعَّلَ). Data kata kerja Wiktionary memberi arti “memasarkan”. Lane merujuk سوّق ke arti menggiring pada entri pertama, dan mencatat bahwa orang awam memakai سَوَّقُوا untuk berjual beli di pasar (lihat تَسَوَّقَ).',
			register: 'msa',
			sources: [verb('سوق-II-1', true), L(2885), L(2888)],
			confidence: 'medium'
		},
		{
			id: 'swq-taswiq',
			lemma: 'تَسْوِيق',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pemasaran',
			link: 'Maṣdar bentuk II dari سَوَّقَ. Data Wiktionary mencatatnya untuk arti “memasarkan”; Lane (mengutip KL) memberi arti “menggiring dengan baik”.',
			register: 'msa',
			sources: [verb('سوق-II-1', true), L(2884)],
			confidence: 'medium'
		},
		{
			id: 'swq-sawaqa',
			lemma: 'سَاوَقَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berlomba dalam menggiring; beriringan dengan',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap orang lain. Lane mencatat arti bersaing dengannya dalam menggiring, dan مُسَاوَقَة sejajar dengan مُتَابَعَة (susul-menyusul), “seolah-olah saling menggiring”. Wiktionary memberi arti “menyertai”.',
			sources: [L(2886), verb('ساوق-III-1', true)],
			confidence: 'medium'
		},
		{
			id: 'swq-saq',
			lemma: 'سَاق',
			kind: 'belum-ditentukan',
			glossId: 'betis (bagian kaki antara lutut dan mata kaki); batang pohon',
			link: 'Menurut Ibnu Fāris, سَاق disebut demikian karena orang yang berjalan terbawa maju di atasnya. Lane mencatat arti betis, dan secara kiasan batang pohon.',
			note: 'Ibnu Fāris menautkannya dengan menggiring; jenis kata tidak ditetapkan oleh sumber yang ada.',
			sources: [L(2893), M],
			confidence: 'medium'
		},
		{
			id: 'swq-saqah',
			lemma: 'سَاقَة',
			kind: 'belum-ditentukan',
			glossId: 'barisan belakang pasukan',
			link: 'Lane mencatatnya sebagai arti kiasan: barisan belakang pasukan, yaitu mereka yang menggiring pasukan dari belakang dan menjaganya. Lane juga menyebutnya sebagai jamak سَائِق.',
			sources: [L(2897)],
			confidence: 'medium'
		},
		{
			id: 'swq-saiyiqah',
			lemma: 'سَيِّقَة',
			kind: 'belum-ditentukan',
			glossId: 'ternak yang digiring (misalnya oleh musuh)',
			link: 'Ibnu Fāris mendefinisikan السَّيِّقَة sebagai “yang digiring dari hewan ternak”. Lane mencatatnya sebagai hewan yang digiring musuh.',
			sources: [L(2907), M],
			confidence: 'high'
		},
		{
			id: 'swq-tasawwuq',
			lemma: 'تَسَوُّق',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'hal berjual beli di pasar; hal berbelanja',
			link: 'Maṣdar bentuk V dari تَسَوَّقَ. Data kata kerja Wiktionary mencatatnya untuk arti “berbelanja”, sedangkan Lane mencatat kata kerjanya sebagai berjual beli di pasar.',
			note: 'Arti “berbelanja” hanya dari data kata kerja Wiktionary.',
			sources: [verb('تسوق-V-1', true), L(2888)],
			confidence: 'medium'
		},
		{
			id: 'swq-insaqa',
			lemma: 'اِنْسَاقَ',
			kind: 'fiil',
			pattern: 'اِنْفَعَلَ',
			verbForm: 7,
			glossId: 'tergiring; berjalan karena digiring',
			link: 'Bentuk VII (اِنْفَعَلَ) menyatakan akibat dari perbuatan: Lane mencatat انساقت المَاشِيَةُ sebagai ternak yang berjalan karena digiring, bentuk pasif semu dari سَاقَهَا. Ibnu Fāris memakai ينساق عليها untuk orang yang berjalan terbawa maju di atas betisnya. Wiktionary memberi arti “terbawa”.',
			sources: [L(2890), verb('انساق-VII-1', true), M],
			confidence: 'high'
		},
		{
			id: 'swq-tasawaqa',
			lemma: 'تَسَاوَقَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling menyusul; beriringan (unta, kambing)',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat تساوقت الإِبِلُ sebagai unta yang saling menyusul, dan تساوقت الغَنَمُ sebagai kambing atau domba yang beriringan, “seolah-olah saling menggiring”; keduanya ia tandai arti kiasan. Wiktionary memberi arti “sejalan”.',
			sources: [L(2889), verb('تساوق-VI-1', true)],
			confidence: 'high'
		},
		{
			id: 'swq-miswaqah',
			lemma: 'مِسْوَقَة',
			kind: 'isim-ala',
			pattern: 'مِفْعَلَة',
			glossId: 'tongkat untuk menggiring ternak',
			link: 'Alat untuk menggiring: Lane mencatatnya sebagai tongkat yang dipakai menggiring ternak.',
			note: 'Lane menaruhnya dalam tanda kurung siku dan menduga kata ini mungkin pasca-klasik.',
			sources: [L(2911)],
			confidence: 'low'
		}
	]
};
