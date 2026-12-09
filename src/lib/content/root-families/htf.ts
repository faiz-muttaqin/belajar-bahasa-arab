import type { RootFamily } from '#lib/domain/roots/types.js';
import { maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('htf', 'هتف');
const M = maqayisRef(6, 32, 'هتف');

/**
 * ه ت ف: suara, berseru. Akar sehat: wazan dibaca dari lema oleh validator. Tidak ada artikel Lane
 * untuk akar ini: sumbernya halaman Appendix Wiktionary, data kata kerja Wiktionary, dan Maqāyīs.
 * Arti telepon hanya dicatat Wiktionary.
 */
export const htf: RootFamily = {
	root: 'هتف',
	slug: 'htf',
	core: {
		short:
			'Suara, yaitu berseru atau berteriak; terkait seruan dan sorak. Arti telepon dicatat Wiktionary, bukan Ibnu Fāris.',
		id: 'Ibnu Fāris menyebut ه ت ف hanya satu kata (كلمة واحدة), yaitu الهتف: الصوت (suara). Ia memberi contoh هتفت الحمامة (burung dara bersuara) dan قوس هتافة (busur yang berbunyi). Halaman Appendix Wiktionary merumuskan akar ini sebagai berkaitan dengan berseru atau berteriak, dan mendaftarkan kata kerja bentuk I (berseru, berteriak; juga menelepon seseorang), bentuk III (menelepon), dan bentuk VI (saling berseru memberi semangat). Data kata kerja Wiktionary mencatat هَتَفَ sebagai berseru, bersorak menyambut, dan mencemooh. Arti telepon (هَاتِف) hanya dicatat Wiktionary, tidak oleh Ibnu Fāris. Tidak ada artikel Lane untuk akar ini. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الهَتْفُ: الصَّوْت',
		quotes: [
			maqayis(6, 32, 'هتف', 'الهاء والتاء والفاء: كلمة واحدة، هي الهتف: الصوت'),
			wiktQuote('htf', 'هتف', 'relating to shouting or crying out')
		]
	},
	sources: ['wiktionary-roots', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'htf-hatafa',
			lemma: 'هَتَفَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berseru; berteriak; bersorak menyambut; (burung dara) bersuara',
			link: 'Kata kerja dasar. Ibnu Fāris menyebut هتفت الحمامة: صوتت تهتف (burung dara bersuara). Halaman Appendix Wiktionary mendaftarkannya sebagai berseru dan berteriak, dan data kata kerja Wiktionary mencatat pula bersorak menyambut dan mencemooh.',
			note: 'Halaman Appendix juga mencatat arti menelepon seseorang untuk bentuk I; arti ini hanya ada di Wiktionary dan tidak dimuat di sini.',
			sources: [verb('هتف-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'htf-hatf',
			lemma: 'هَتْف',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'seruan; teriakan; suara',
			link: 'Data kata kerja Wiktionary mencatat هَتْف sebagai maṣdar هَتَفَ. Ibnu Fāris menyebut الهتف: الصوت sebagai satu-satunya kata akar ini.',
			note: 'Halaman Appendix menulis maṣdar ini sebagai هَتَف (huruf tengah berfatḥah), sedangkan data kata kerja menulisnya هَتْف (bersukun).',
			kindEvidence: verb('هتف-1'),
			sources: [verb('هتف-1'), M],
			confidence: 'medium'
		},
		{
			id: 'htf-hutaf',
			lemma: 'هُتَاف',
			kind: 'masdar',
			pattern: 'فُعَال',
			glossId: 'seruan; teriakan; sorak',
			link: 'Halaman Appendix Wiktionary mencatat هُتَاف sebagai maṣdar bentuk I dan sebagai kata tersendiri dengan arti seruan, teriakan, dan panggilan (jamak هُتَافَات). Data kata kerja Wiktionary juga mencatatnya sebagai maṣdar هَتَفَ.',
			kindEvidence: verb('هتف-1'),
			sources: [w, verb('هتف-1')],
			confidence: 'medium'
		},
		{
			id: 'htf-hatfah',
			lemma: 'هَتْفَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'seruan; teriakan',
			link: 'Halaman Appendix Wiktionary mencatat هَتْفَة dengan arti seruan dan teriakan.',
			note: 'Pola فَعْلَة dapat berupa maṣdar atau kata benda, dan sumber tidak menyebut jenisnya, sehingga jenisnya tidak ditetapkan.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'htf-hatif',
			lemma: 'هَاتِف',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang berseru dengan suara keras; telepon',
			link: 'Isim fā‘il dari هَتَفَ: halaman Appendix Wiktionary memberi arti yang berseru dengan suara keras, dan data kata kerja Wiktionary mendaftarkannya sebagai isim fā‘il هَتَفَ. Halaman Appendix juga mendaftarkan هَاتِف dengan arti telepon (jamak هَوَاتِف).',
			register: 'msa',
			note: 'Arti telepon hanya dicatat Wiktionary; Ibnu Fāris tidak menyebut kata ini.',
			sources: [w, verb('هتف-1')],
			confidence: 'medium'
		},
		{
			id: 'htf-hawatif',
			lemma: 'هَوَاتِف',
			kind: 'belum-ditentukan',
			pattern: 'فَوَاعِل',
			glossId: 'telepon (jamak هَاتِف)',
			link: 'Halaman Appendix Wiktionary mencatat هَوَاتِف sebagai jamak هَاتِف (telepon).',
			register: 'msa',
			note: 'Jamak bukan salah satu jenis kata dalam daftar ini, sehingga jenisnya dibiarkan belum ditentukan.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'htf-hatifi',
			lemma: 'هَاتِفِيّ',
			kind: 'isim-mansub',
			pattern: 'فَاعِلِيّ',
			glossId: 'yang berkaitan dengan telepon',
			link: 'Halaman Appendix Wiktionary mencatat هَاتِفِيّ (ditulis dengan tanwin) sebagai kata turunan هَاتِف dengan arti berkaitan dengan telepon, dan هَاتِفِيًّا dengan arti melalui telepon.',
			register: 'msa',
			note: 'Arti ini bergantung pada arti telepon yang hanya dicatat Wiktionary.',
			sources: [w],
			confidence: 'low'
		},
		{
			id: 'htf-hatafa-iii',
			lemma: 'هَاتَفَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'menelepon',
			link: 'Halaman Appendix Wiktionary mencatat bentuk III dengan arti menelepon, dan data kata kerja Wiktionary mencatat arti yang sama.',
			register: 'msa',
			note: 'Arti menelepon hanya dicatat Wiktionary.',
			sources: [w, verb('هاتف-III-1', true)],
			confidence: 'medium'
		},
		{
			id: 'htf-muhatafah',
			lemma: 'مُهَاتَفَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'percakapan telepon; panggilan telepon',
			link: 'Data kata kerja Wiktionary mencatat مُهَاتَفَة sebagai maṣdar هَاتَفَ; halaman Appendix menyebut maṣdar bentuk III dengan arti panggilan telepon.',
			register: 'msa',
			note: 'Arti ini hanya dicatat Wiktionary.',
			sources: [verb('هاتف-III-1', true), w],
			confidence: 'low'
		},
		{
			id: 'htf-tahatafa',
			lemma: 'تَهَاتَفَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berseru memberi semangat; saling berbicara lewat telepon',
			link: 'Halaman Appendix Wiktionary menandai bentuk VI sebagai resiprokal: saling berseru memberi semangat. Data kata kerja Wiktionary mencatat arti saling berseru dan saling berbicara lewat telepon.',
			note: 'Kedua arti hanya bersumber Wiktionary; arti lewat telepon adalah pemakaian masa kini.',
			sources: [w, verb('تهاتف-VI-1', true)],
			confidence: 'medium'
		},
		{
			id: 'htf-tahatuf',
			lemma: 'تَهَاتُف',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'saling berseru; saling berbicara lewat telepon',
			link: 'Data kata kerja Wiktionary mencatat تَهَاتُف sebagai maṣdar تَهَاتَفَ; artinya mengikuti arti kata kerja itu.',
			sources: [verb('تهاتف-VI-1', true)],
			confidence: 'low'
		}
	]
};
