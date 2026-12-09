import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('ut0', entry);
const M = maqayisRef(1, 341, 'تجر');

/**
 * ت ج ر: berdagang (jual beli untuk memperoleh untung). Akar sehat: wazan dibaca dari lema oleh
 * validator. Tidak ada halaman Appendix Wiktionary; sumbernya Lane, Maqāyīs, data kata kerja
 * Wiktionary, dan entri lema Wiktionary (تجارة, تاجر, متجر, تجر). Ibnu Fāris hanya menyebut
 * التجارة معروفة tanpa menyatakan asal, jadi makna inti di sini mengikuti Lane.
 */
export const tjr: RootFamily = {
	root: 'تجر',
	slug: 'tjr',
	core: {
		short: 'Berdagang, yaitu jual beli untuk memperoleh untung; perdagangan, pedagang, dan toko.',
		id: 'Entri Ibnu Fāris untuk ت ج ر pendek: ia hanya menyebut التجارة معروفة (perdagangan itu sudah dikenal) dan bahwa orang berkata تاجر dan تجر, seperti صاحب dan صحب. Ia tidak menyebut asal atau makna inti. Makna inti di sini mengikuti Lane: تَجَرَ berarti berdagang, berjual beli, dan memakai harta untuk memperoleh untung (menurut A). Lane mencatat تِجَارَة sebagai perdagangan dan pula barang dagangan, dan تَاجِر sebagai orang yang berjual beli untuk memperoleh untung. Entri Wiktionary untuk تَجَرَ juga memberi arti berdagang. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'التِّجَارَةُ مَعْرُوفَة',
		quotes: [
			maqayis(
				1,
				341,
				'تجر',
				'التاء والجيم والراء، التجارة معروفة. ويقال تاجر وتجر، كما يقال صاحب وصحب'
			),
			laneQuote('ut0', 98, 'He practised traffic, merchandise, or commerce; trafficked; traded')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'tjr-tajara',
			lemma: 'تَجَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berdagang; berniaga; berjual beli untuk memperoleh untung',
			link: 'Kata kerja bentuk I. Lane mencatat تَجَرَ: ia berdagang, berjual beli, dan memakai harta untuk memperoleh untung (menurut A), dengan contoh تَجَرَ تِجَارَةً رَابِحَةً (ia berdagang dengan perdagangan yang menguntungkan). Wiktionary mencatat arti yang sama.',
			note: 'Wiktionary memandang تَاجِر sebagai kata serapan (dari bahasa Suryani) dan تَجَرَ sebagai bentukan balik darinya; urutan cabang di sini mengikuti pola kata, bukan sejarah kata.',
			sources: [L(98), verb('تجر-1'), wiktLemma('tjr', 'تجر')],
			confidence: 'high'
		},
		{
			id: 'tjr-ittajara',
			lemma: 'اِتَّجَرَ',
			kind: 'fiil',
			verbForm: 8,
			glossId: 'berdagang; berniaga',
			link: 'Lane mencatat اِتَّجَرَ sebagai bentuk lain untuk arti yang sama dengan تَجَرَ, dan menyebut wazannya اِفْتَعَلَ (menurut S). Data kata kerja Wiktionary mencatat arti berdagang dan menjalankan usaha.',
			kindEvidence: verb('اتجر-VIII-1', true),
			sources: [L(98), L(100), verb('اتجر-VIII-1', true)],
			confidence: 'high'
		},
		{
			id: 'tjr-tijarah',
			lemma: 'تِجَارَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'perdagangan; jual beli untuk mencari untung; barang dagangan',
			link: 'Lane mencatat تِجَارَة sebagai maṣdar تَجَرَ (menurut S, A, K), sedangkan Msb menyebutnya kata benda biasa dan Mgh menyebutnya seperti maṣdar. Arti yang dicatat: praktik berdagang, yaitu mencari untung dengan jual beli, dan juga barang dagangan (apa yang diperjualbelikan). Ibnu Fāris menyebut التجارة معروفة.',
			kindEvidence: verb('تجر-1'),
			sources: [L(103), L(98), M, wiktLemma('tjr', 'تجارة'), verb('تجر-1')],
			confidence: 'high'
		},
		{
			id: 'tjr-tajr',
			lemma: 'تَجْر',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'perdagangan (maṣdar تَجَرَ); (jamak tak beraturan) para pedagang',
			link: 'Lane mencatat تَجْر sebagai maṣdar تَجَرَ (menurut S, Msb, K), dan juga sebagai jamak atau kata benda kolektif تَاجِر, seperti صَحْب untuk صَاحِب. Ibnu Fāris menyebut تاجر وتجر, seperti يقال صاحب وصحب.',
			note: 'Kata ini punya dua fungsi menurut Lane, maṣdar dan kata benda kolektif, sehingga satu jenis tidak ditetapkan.',
			sources: [L(98), L(101), L(104), M],
			confidence: 'high'
		},
		{
			id: 'tjr-tajir',
			lemma: 'تَاجِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'pedagang; saudagar; orang yang berjual beli untuk memperoleh untung',
			link: 'Berpola isim fā‘il bentuk I. Lane mencatat تَاجِر sebagai pedagang, yaitu orang yang berjual beli (untuk memperoleh untung menurut Ksh), dan menyebut bahwa orang Arab juga memakainya untuk penjual khamar (menurut S dan K). Wiktionary mencatatnya sebagai isim fā‘il تَجَرَ dengan arti pedagang, sambil memberi etimologi serapan untuk kata ini.',
			sources: [L(104), M, verb('تجر-1'), wiktLemma('tjr', 'تاجر')],
			confidence: 'high'
		},
		{
			id: 'tjr-tujjar',
			lemma: 'تُجَّار',
			kind: 'belum-ditentukan',
			pattern: 'فُعَّال',
			glossId: 'para pedagang (jamak تَاجِر)',
			link: 'Lane mencatat تُجَّار, تِجَار, dan تَجْر sebagai jamak تَاجِر (menurut S, Msb, K). Wiktionary mencatat تُجَّار sebagai jamak تَاجِر.',
			note: 'Jamak bukan salah satu jenis kata dalam daftar ini, dan polanya فُعَّال dapat berupa lebih dari satu jenis, sehingga jenisnya dibiarkan belum ditentukan.',
			sources: [L(104), wiktLemma('tjr', 'تاجر')],
			confidence: 'high'
		},
		{
			id: 'tjr-matjar',
			lemma: 'مَتْجَر',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'toko; tempat berdagang',
			register: 'msa',
			link: 'Wiktionary mencatat مَتْجَر sebagai isim makān dari تَجَرَ dengan arti toko dan toko serba ada. Lane mencatat مَتْجَر juga di antara maṣdar تَجَرَ (menurut A), dan mencatat أَرْضٌ مُتْجَرَة, tanah tempat berdagang dilakukan, dengan jamak مَتَاجِر (menurut TA); bacaan مَتْجَرَة itu belum dicek ke cetakan Lane (lihat catatan cabang tersendiri).',
			note: 'Pola مَفْعَل dapat berupa isim makān atau maṣdar. Jenis isim makān dipilih mengikuti Wiktionary; Lane menyebutnya sebagai maṣdar. Arti toko hanya dicatat Wiktionary dan merupakan pemakaian masa kini.',
			kindEvidence: wiktLemma('tjr', 'متجر'),
			sources: [wiktLemma('tjr', 'متجر'), L(98), L(105)],
			confidence: 'medium'
		},
		{
			id: 'tjr-matjarah',
			lemma: 'مَتْجَرَة',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَلَة',
			glossId: '(tanah) tempat berdagang dilakukan',
			link: 'Lane menulis أَرْضٌ مُتْجَرَة (ejaan salinan digital), yang di sini dibaca مَتْجَرَة (lihat catatan): tanah tempat berdagang dilakukan dan tempat orang pergi untuk berdagang. Lane menyebut jamaknya مَتَاجِر (menurut TA).',
			note: 'Salinan digital Lane menulis مُتْجَرَة (ḍammah pada huruf pertama), yang kemungkinan salah ketik: jamak مَتَاجِر cocok dengan pola مَفْعَلَة, dan Lane sendiri menyebut bahwa مَتْجِرَة dalam TA salah. Bacaan مَتْجَرَة ini keputusan proyek dan belum dicek ke cetakan Lane. Jenis isim makān dipilih karena Lane mendefinisikannya sebagai tanah tempat berdagang dilakukan.',
			kindEvidence: L(105),
			sources: [L(105)],
			confidence: 'medium'
		},
		{
			id: 'tjr-tajara-iii',
			lemma: 'تَاجَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berdagang dengan seseorang; berdagang',
			link: 'Lane mencatat تَاجَرَهُ: ia berdagang dengannya, dan dalam tambahan Lane sendiri (kurung siku) juga bersaing dengannya dalam berdagang. Data kata kerja Wiktionary dan entri تاجر mencatat arti berdagang.',
			sources: [L(99), verb('تاجر-III-1', true), wiktLemma('tjr', 'تاجر')],
			confidence: 'high'
		},
		{
			id: 'tjr-mutajarah',
			lemma: 'مُتَاجَرَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'perbuatan berdagang dengan seseorang',
			link: 'Lane mencatat مُتَاجَرَة sebagai maṣdar تَاجَرَ (menurut A dan KL); data kata kerja Wiktionary mencatatnya sebagai maṣdar تَاجَرَ.',
			sources: [L(99), verb('تاجر-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'tjr-ittijar',
			lemma: 'اِتِّجَار',
			kind: 'masdar',
			verbForm: 8,
			glossId: 'perdagangan; kegiatan berdagang',
			link: 'Data kata kerja Wiktionary mencatat اِتِّجَار sebagai maṣdar اِتَّجَرَ; artinya mengikuti arti kata kerja itu.',
			kindEvidence: verb('اتجر-VIII-1', true),
			sources: [verb('اتجر-VIII-1', true)],
			confidence: 'medium'
		}
	]
};
