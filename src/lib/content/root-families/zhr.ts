import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('zhr', 'ظهر');
const L = (entry: number) => lane('u_Z0', entry);
const M = (page = 471) => maqayisRef(3, page, 'ظهر');

/** ظ ه ر: kekuatan dan tampil ke luar; punggung sebagai asalnya. Akar sehat: pola diperiksa terhadap lema. */
export const zhr: RootFamily = {
	root: 'ظهر',
	slug: 'zhr',
	core: {
		short: 'Kekuatan dan tampil ke luar; dari situ tampak, punggung, tengah hari, dan pertolongan.',
		id: 'Ibnu Fāris menyebut akar ظ ه ر sebagai satu asal yang sahih dan menunjukkan kekuatan dan tampil (قُوَّة وَبُرُوز). Menurutnya, ظَهَرَ الشَّيْءُ berarti terbuka dan tampil, dan waktu الظُّهْر dan الظَّهِيرَة dinamai demikian karena itulah waktu siang yang paling tampak dan paling terang. Ia menyebut asal semua ini adalah punggung manusia (ظَهْر), yang menggabungkan tampil dan kuat, dan dari situ ia menautkan pula penolong (ظَهِير): seakan-akan ia menyandarkan punggungnya ke punggungmu. Wiktionary menyebut akar ini terkait “tampak, menjelaskan” dan terkait “dukungan”. Lane menerangkan ظَهَرَ sebagai tampak di luar, lalu menjadi nyata. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'قُوَّةٌ وَبُرُوزٌ',
		quotes: [
			maqayis(3, 471, 'ظهر', 'الظاء والهاء والراء أصل صحيح واحد يدل على قوة وبروز.'),
			laneQuote(
				'u_Z0',
				236,
				'it appeared; became apparent, overt, open, perceptible or perceived, manifest'
			),
			wiktQuote('zhr', 'ظهر', 'Relating to visibility, making clear or understandable')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'zhr-zahara',
			lemma: 'ظَهَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'tampak; muncul; menjadi nyata',
			link: 'Kata kerja dasar akar ini. Lane mencatat arti berada di luar, lalu muncul dan menjadi nyata setelah tersembunyi. Ibnu Fāris menyebut ظَهَرَ الشَّيْءُ يَظْهَرُ ظُهُورًا فَهُوَ ظَاهِر, yaitu terbuka dan tampil.',
			sources: [L(236), verb('ظهر-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'zhr-zahhara',
			lemma: 'ظَهَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memberi lapisan luar pada kain',
			link: 'Bentuk II (فَعَّلَ). Lane mencatat arti memasang lapisan luar (ظِهَارَة) pada kain, lawan dari memasang lapisan dalam. Lapisan luar adalah bagian yang tampak.',
			note: 'Data kata kerja Wiktionary memberi arti lain, “mengesahkan (endorse)”; arti itu tidak dipakai di sini.',
			sources: [L(237), w],
			confidence: 'medium'
		},
		{
			id: 'zhr-zahara-iii',
			lemma: 'ظَاهَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'menolong; mendukung',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap orang lain. Lane mencatat arti menolong seseorang. Ibnu Fāris menautkan penolong (الظَّهِير) pada menyandarkan punggung ke punggung orang lain.',
			sources: [L(238), verb('ظاهر-III-1', true), M(), w],
			confidence: 'high'
		},
		{
			id: 'zhr-azhara',
			lemma: 'أَظْهَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menampakkan; memperlihatkan; menyingkapkan',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat sesuatu menjadi demikian. Lane mencatat arti membuatnya tampak, nyata, atau jelas; menunjukkan atau memperlihatkannya.',
			sources: [L(239), verb('أظهر-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'zhr-tazahara',
			lemma: 'تَظَاهَرَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId:
				'saling membantu; saling membelakangi dan bermusuhan; (modern) berpura-pura; berunjuk rasa',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat dua arti yang berlawanan: saling membantu, dan saling membelakangi atau bermusuhan, “seakan-akan masing-masing memunggungi yang lain”. Ibnu Fāris mengutip dari Ibnu Durayd arti saling membelakangi (تَدَابَرُوا) dan bahwa kata ini seolah termasuk kata bermakna berlawanan, lalu membenarkannya.',
			note: 'Arti modern “berpura-pura; berunjuk rasa” hanya dari data kata kerja Wiktionary (تظاهر-VI-1); Lane dan Ibnu Fāris tidak memuatnya.',
			sources: [L(241), verb('تظاهر-VI-1', true), M(472), w],
			confidence: 'medium'
		},
		{
			id: 'zhr-istazhara',
			lemma: 'اِسْتَظْهَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta pertolongan dengan sesuatu; berjaga-jaga; menghafal',
			link: 'Bentuk X (اِسْتَفْعَلَ) menyatakan meminta atau mencari. Lane mencatat arti meminta pertolongan dengan sesuatu, dan menaruh sesuatu di belakang punggung untuk perlindungan atau berjaga-jaga. Ibnu Fāris menjelaskan يَسْتَظْهِرُ بِهَا sebagai menguatkan diri dan meminta pertolongan.',
			note: 'Arti “menghafal” dicatat Lane di entri bentuk I sebagai kiasan (menghafal Al-Qur’an), dan juga ada di data kata kerja Wiktionary.',
			sources: [L(243), L(236), verb('استظهر-X-1', true), M(472), w],
			confidence: 'medium'
		},
		{
			id: 'zhr-zuhur',
			lemma: 'ظُهُور',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'kemunculan; tampaknya sesuatu',
			link: 'Maṣdar dari ظَهَرَ. Ibnu Fāris menyebut ظَهَرَ الشَّيْءُ يَظْهَرُ ظُهُورًا, dan Lane mencatat ظُهُور sebagai maṣdarnya.',
			kindEvidence: L(236),
			sources: [L(236), verb('ظهر-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'zhr-izhar',
			lemma: 'إِظْهَار',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'penampakan; perbuatan memperlihatkan',
			link: 'Maṣdar dari أَظْهَرَ menurut data kata kerja Wiktionary, yang memberi arti menunjukkan, memperlihatkan, dan menyingkapkan.',
			sources: [verb('أظهر-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'zhr-zahr',
			lemma: 'ظَهْر',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'punggung',
			link: 'Ibnu Fāris menyebut punggung manusia sebagai asal semua makna akar ini, karena punggung menggabungkan tampil dan kuat. Lane mencatat ظَهْر sebagai punggung, lawan dari perut (بَطْن).',
			kindEvidence: L(244),
			sources: [L(244), M(), w],
			confidence: 'high'
		},
		{
			id: 'zhr-zuhr',
			lemma: 'ظُهْر',
			kind: 'isim-jamid',
			pattern: 'فُعْل',
			glossId: 'tengah hari; waktu setelah matahari tergelincir',
			link: 'Ibnu Fāris menyebut waktu الظُّهْر dinamai demikian karena itulah waktu siang yang paling tampak (أَظْهَر) dan paling terang. Lane mencatat arti tengah hari, atau waktu setelah matahari tergelincir.',
			note: 'Penjelasan secara bahasa. Kata ini juga nama waktu shalat; penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			kindEvidence: L(245),
			sources: [L(245), M(), w],
			confidence: 'high'
		},
		{
			id: 'zhr-zahirah-noon',
			lemma: 'ظَهِيرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'tengah hari; terik tengah hari',
			link: 'Ibnu Fāris menyebut الظَّهِيرَة bersama الظُّهْر sebagai waktu siang yang paling tampak dan terang. Lane mencatat arti titik tengah hari, atau panas terik tengah hari.',
			note: 'Pola فَعِيلَة itu ambigu dan sumber tidak menetapkan jenisnya.',
			sources: [L(257), M(), w],
			confidence: 'high'
		},
		{
			id: 'zhr-zahir',
			lemma: 'ظَاهِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang tampak; yang di luar; yang nyata',
			link: 'Pelaku dari ظَهَرَ. Lane mencatat arti di luar atau tampak dan nyata, lawan dari bāṭin (بَاطِن). Wiktionary menaruh akar ب ط ن sebagai lawan akar ini.',
			note: 'Penjelasan secara bahasa. Kata ini juga salah satu Asmaul Husna; penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(259), verb('ظهر-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'zhr-zahirah',
			lemma: 'ظَاهِرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId: 'penampakan; gejala; fenomena',
			link: 'Wiktionary mencatat ظَاهِرَة sebagai penampakan atau gejala. Lane mencatat arti klasik lain untuk kata benda ini, misalnya kedatangan unta ke air setiap tengah hari (demikian pula Ibnu Fāris), dan lapisan luar kain.',
			note: 'Arti “gejala, fenomena” adalah pemakaian modern dari Wiktionary. Pola فَاعِلَة itu ambigu dan sumber tidak menetapkan jenisnya.',
			register: 'msa',
			sources: [w, L(260), M(472)],
			confidence: 'medium'
		},
		{
			id: 'zhr-mazhar',
			lemma: 'مَظْهَر',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'penampilan; bagian luar yang tampak; (Lane) tempat naik; derajat',
			link: 'Wiktionary memberi arti penampilan luar. Lane mencatat arti klasik مَصْعَد (tempat naik) dan دَرَجَة (derajat atau kedudukan).',
			kindEvidence: L(261),
			sources: [L(261), w],
			confidence: 'medium'
		},
		{
			id: 'zhr-zahir-helper',
			lemma: 'ظَهِير',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'penolong; pendukung',
			link: 'Ibnu Fāris menyebut الظَّهِير sebagai penolong (المُعِين), seakan-akan ia menyandarkan punggungnya ke punggungmu. Lane mencatat arti yang sama, yaitu penolong atau pembantu.',
			note: 'Pola فَعِيل itu ambigu dan sumber tidak menetapkan jenisnya.',
			sources: [L(255), M()],
			confidence: 'high'
		},
		{
			id: 'zhr-muzaharah',
			lemma: 'مُظَاهَرَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'pertolongan; dukungan',
			link: 'Maṣdar dari ظَاهَرَ. Lane mencatat مُظَاهَرَة sebagai maṣdarnya, yaitu menolong seseorang.',
			sources: [L(238), verb('ظاهر-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'zhr-zihara',
			lemma: 'ظِهَارَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعَالَة',
			glossId: 'lapisan luar kain; bagian atas yang tampak',
			link: 'Lane mencatat ظِهَارَة sebagai lapisan luar pakaian, bagian yang tampak di luar dan bukan yang menempel ke badan, lawan dari بِطَانَة (lapisan dalam).',
			note: 'Pola فِعَالَة itu ambigu dan sumber tidak menetapkan jenisnya.',
			sources: [L(256)],
			confidence: 'high'
		}
	]
};
