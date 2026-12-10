import type { RootFamily } from '#lib/domain/roots/types.js';
import {
	lane,
	laneQuote,
	maqayis,
	maqayisRef,
	verb,
	wikt,
	wiktLemma,
	wiktQuote
} from './sources.js';

const wVerbs = wikt('qwy', 'قوي', 'bagian ar-verb forms');
const wTerms = wikt('qwy', 'قوي', 'daftar kata turunan');
const wQuwwah = wiktLemma('qwy', 'قوة');
const wQawiy = wiktLemma('qwy', 'قوي');
/** Lane menulis قوى; hanya satu salinan artikel (uq1) yang tersimpan. */
const L = (entry: number) => lane('uq1', entry);
const M = (page: number) => maqayisRef(5, page, 'قوي');

/**
 * ق و ي: dua asal yang saling berbeda menurut Ibnu Fāris, kekuatan dan kebalikannya (kosong, tanpa
 * penghuni atau bekal). Akar lemah (و dan ي): wazan hanya ditulis bila yakin, tidak dibaca dari lema.
 */
export const qwy: RootFamily = {
	root: 'قوي',
	slug: 'qwy',
	core: {
		short:
			'Dua asal menurut Ibnu Fāris: kuat dan kekuatan; dan kebalikannya, kosong dan kekurangan (tanah tanpa penghuni, tanpa bekal).',
		id: 'Ibnu Fāris menyebut akar ق و ي dua asal yang saling berbeda (أصلان متباينان). Asal pertama menunjukkan شدة وخلاف ضعف (kekuatan dan lawan kelemahan): ia menyebut القوة dan القوي (lawan الضعيف), dan menyebut bahwa asalnya dari القوى, bentuk jamak قوة dalam arti untaian tali (قوى الحبل). Asal lain menunjukkan kebalikan ini dan قلة خير (sedikitnya kebaikan): contohnya القواء, tanah yang tidak berpenghuni, أقوى القوم yang berarti mereka berada di tanah kosong, dan المقوي, orang yang tidak membawa bekal. Lane (artikelnya berejaan قوى) memuat قَوِىَ “menjadi kuat”, قُوَّة sebagai kekuatan, dan juga أَقْوَتِ الدَّارُ, rumah yang menjadi kosong. Wiktionary mencatat tiga kelompok kata kerja dasar: kuat, kosong atau tidak berpenghuni, dan kelaparan atau tertahan (tentang hujan). Cabang di bawah diberi nomor asal: “Asal ke-1” untuk kuat, “Asal ke-2” untuk kosong. Kata keagamaan seperti قَوِيّ dan قُوَّة dalam ungkapan dzikir dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'شِدَّةٌ وَخِلَافُ ضَعْفٍ',
		senses: ['kuat, kekuatan', 'kosong; tanpa penghuni atau bekal'],
		quotes: [
			maqayis(5, 36, 'قوي', 'القاف والواو والياء أصلان متباينان، يدل أحدهما على شدة وخلاف ضعف'),
			maqayis(5, 37, 'قوي', 'والأصل الآخر: القواء: الأرض لا أهل بها'),
			laneQuote('uq1', 421, 'He became strong'),
			laneQuote('uq1', 424, 'The house became empty, vacant, or unoccupied'),
			wiktQuote('qwy', 'قوي', 'related to strength, power')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qwy-qawiya-strong',
			lemma: 'قَوِيَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'menjadi kuat; mampu menghadapi sesuatu (dengan عَلَى)',
			link: 'Kata kerja dasar asal pertama. Lane mencatat قَوِيَ sebagai menjadi kuat, tegar, atau kokoh, dan قَوِيَ عَلَيْهِ sebagai mempunyai kekuatan yang cukup untuknya atau mampu menanggungnya. Data kata kerja Wiktionary mencatat dua arti: kuat, dan mampu mengatasi sesuatu atau lebih unggul darinya.',
			senseIndex: 0,
			sources: [L(421), verb('قوي-1'), M(36), wVerbs],
			confidence: 'high'
		},
		{
			id: 'qwy-qawiya-empty',
			lemma: 'قَوِيَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'menjadi kosong, tanpa penghuni (tempat atau rumah)',
			link: 'Kata kerja dasar asal kedua. Lane mencatat أَقْوَتِ الدَّارُ sebagai rumah yang menjadi kosong, dan menyebut bahwa ia juga dikatakan قَوِيَت. Data kata kerja Wiktionary mencatat arti “tidak berpenghuni, kosong”. Ibnu Fāris memisahkannya sebagai asal lain, jadi arti ini tidak dibaca sebagai cabang dari “kuat”.',
			senseIndex: 1,
			sources: [L(424), verb('قوي-2'), M(37), wVerbs],
			confidence: 'high'
		},
		{
			id: 'qwy-qawwa',
			lemma: 'قَوَّى',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menguatkan; memperkuat',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu: data kata kerja Wiktionary dan baris ar-verb forms di Wiktionary mencatat arti menguatkan atau memperkuat. Lane hanya merujukkan قَوَّاهُ ke شَدَّهُ tanpa menguraikan artinya.',
			senseIndex: 0,
			sources: [verb('قوى-II-1', true), wVerbs, L(422)],
			confidence: 'medium'
		},
		{
			id: 'qwy-quwwah',
			lemma: 'قُوَّة',
			kind: 'masdar',
			glossId: 'kekuatan; tenaga',
			link: 'Maṣdar قَوِيَ pada kata kerja dasar yang berarti kuat, menurut data kata kerja Wiktionary dan entri قوة di Wiktionary. Lane mencatat قُوَّة sebagai kekuatan, lawan ضَعْف, pada badan dan akal. Ibnu Fāris menyebut القوة, dan القوي sebagai lawan الضعيف. Wiktionary juga mencantumkan ungkapan لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ di bawah entri قوة. Penjelasan keagamaannya menunggu ustadz.',
			kindEvidence: wQuwwah,
			awaitsUstadz: true,
			senseIndex: 0,
			note: 'Wazan tidak dicantumkan: Lane mencatat perbedaan pendapat tentang bentuk dasar قُوَّة (I‘Ak, Lth, dan ISd), sehingga wazannya tidak dipastikan di sini.',
			sources: [L(427), M(36), verb('قوي-1'), wQuwwah, wTerms],
			confidence: 'high'
		},
		{
			id: 'qwy-quwwah-strand',
			lemma: 'قُوَّة',
			kind: 'belum-ditentukan',
			glossId: 'satu untai tali (satu pintalan yang membentuk tali)',
			link: 'Lane mencatat قُوَّة sebagai satu untaian atau pintalan terpisah yang bersama pintalan lain membentuk tali. Ibnu Fāris menulis وأصل ذلك من القوى، وهي جمع قوة من قوى الحبل: asal hal itu (القوة dan القوي) adalah القوى, bentuk jamak قوة dari قوى الحبل, jadi untaian tali, di asal pertama.',
			senseIndex: 0,
			sources: [L(427), M(36), M(37)],
			confidence: 'high',
			note: 'Arti ini terpisah dari “kekuatan”; Lane mencatatnya sebagai arti lain pada entri yang sama.'
		},
		{
			id: 'qwy-qawiyy',
			lemma: 'قَوِيّ',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'kuat; perkasa; kokoh',
			link: 'Ibnu Fāris menyebut والقوي: خلاف الضعيف, lawan yang lemah. Wiktionary mencatat قَوِيّ sebagai adjektiva dengan arti kuat, perkasa, berdaya, sengit atau keras, kokoh, dan tegap. Penjelasan keagamaannya (Asmaul Husna) menunggu ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			note: 'Jenis belum ditentukan: pola فَعِيل ambigu, dan data kata kerja Wiktionary hanya mengisinya pada kolom partisip aktif, sedangkan entri lema mencatatnya sebagai adjektiva.',
			sources: [M(36), wQawiy, verb('قوي-1'), wTerms],
			confidence: 'medium'
		},
		{
			id: 'qwy-aqwa-comparative',
			lemma: 'أَقْوَى',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih kuat; paling kuat',
			link: 'Wiktionary mencatat أَقْوَى sebagai bentuk lebih (elatif) dari قَوِيّ dan mencantumkannya sebagai kata turunan akar ini. Wazan أَفْعَل pada umumnya menyatakan lebih atau paling (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti dari Wiktionary mengikuti arah itu.',
			kindEvidence: wQawiy,
			senseIndex: 0,
			sources: [wQawiy, wTerms],
			confidence: 'medium'
		},
		{
			id: 'qwy-aqwa-verb',
			lemma: 'أَقْوَى',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menjadi kosong atau tanpa penghuni; berada di tanah kosong',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat sesuatu demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), tetapi arti di sumber tidak mengikuti arah umum wazan itu: Lane mencatat أَقْوَتِ الدَّارُ sebagai rumah yang menjadi kosong, dan Ibnu Fāris menyebut وأقوى القوم: صاروا بالقواء والقي, mereka berada di tanah kosong. Data kata kerja Wiktionary mencatat bentuknya tanpa arti; arti diambil dari Lane dan Ibnu Fāris. Ibnu Fāris menyebut المقوي sebagai orang yang tidak membawa bekal; sumber tidak menyebutnya sebagai arti kata kerja ini.',
			senseIndex: 1,
			sources: [verb('أقوى-IV-1', true), L(424), M(37)],
			confidence: 'medium'
		},
		{
			id: 'qwy-taqawwa',
			lemma: 'تَقَوَّى',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menguatkan diri; berusaha menjadi kuat; menjadi lebih kuat',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Sebagian arti di sumber mengikuti arah itu: Lane mencatat تَقَوَّى sebagai menguatkan diri, memaksa diri menjadi kuat, atau berusaha memperoleh kekuatan, dan juga menjadi kuat (S, K). Data kata kerja Wiktionary menambahkan arti menguat dan memberanikan diri.',
			senseIndex: 0,
			sources: [L(425), L(421), verb('تقوى-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'qwy-iqtawa',
			lemma: 'اِقْتَوَى',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menjadi kuat; bertambah kuat',
			link: 'Lane mencatat اِقْتَوَى (menurut K) sebagai sama dengan قَوِىَ, menjadi kuat; menurut TA, bentuk ini berarti menjadi unggul dalam kekuatan. Data kata kerja Wiktionary mencatat arti menjadi kuat atau bertambah kuat.',
			senseIndex: 0,
			sources: [L(421), verb('اقتوى-VIII-1', true)],
			confidence: 'high'
		},
		{
			id: 'qwy-istaqwa',
			lemma: 'اِسْتَقْوَى',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menjadi kuat atau berdaya',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), tetapi arti di sumber tidak mengikuti arah umum wazan ini: data kata kerja Wiktionary hanya mencatat arti menjadi kuat atau berdaya. Kata ini tidak ada di Lane dan Ibnu Fāris.',
			senseIndex: 0,
			sources: [verb('استقوى-X-1', true)],
			confidence: 'medium'
		},
		{
			id: 'qwy-muqawwin',
			lemma: 'مُقَوٍّ',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang menguatkan',
			link: 'Pelaku قَوَّى. Data kata kerja Wiktionary mendaftarkannya sebagai partisip aktif bentuk II, dan Wiktionary mencantumkannya sebagai kata turunan akar ini tanpa arti tersendiri; artinya mengikuti arti kata kerjanya.',
			senseIndex: 0,
			sources: [verb('قوى-II-1', true), wTerms],
			confidence: 'low'
		},
		{
			id: 'qwy-muqawwan',
			lemma: 'مُقَوًّى',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dikuatkan; yang diperkuat',
			link: 'Yang dikenai perbuatan قَوَّى. Data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif bentuk II, dan Wiktionary mencantumkannya sebagai kata turunan akar ini tanpa arti tersendiri.',
			kindEvidence: verb('قوى-II-1', true),
			senseIndex: 0,
			sources: [verb('قوى-II-1', true), wTerms],
			confidence: 'low'
		},
		{
			id: 'qwy-qiyy',
			lemma: 'قِيّ',
			kind: 'masdar',
			glossId: 'keadaan kosong, tanpa penghuni (tanah yang sepi)',
			link: 'Ibnu Fāris menyebut القواء والقي dalam asal kedua: tanah yang tidak berpenghuni. Data kata kerja Wiktionary mendaftarkan قِيّ sebagai maṣdar kata kerja dasar yang berarti kosong atau tidak berpenghuni; harakat قِيّ mengikuti data itu, sedangkan teks Ibnu Fāris tanpa harakat.',
			kindEvidence: verb('قوي-2'),
			senseIndex: 1,
			sources: [verb('قوي-2'), M(37), wVerbs],
			confidence: 'medium'
		},
		{
			id: 'qwy-muqwin',
			lemma: 'مُقْوٍ',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang tidak membawa bekal',
			link: 'Pelaku أَقْوَى menurut data kata kerja Wiktionary, yang mendaftarkannya sebagai partisip aktif bentuk IV. Ibnu Fāris menyebut المقوي: الرجل الذي لا زاد معه, orang yang tidak membawa bekal, dan menerangkannya كأنه قد نزل بأرض قي, seakan-akan ia turun di tanah kosong; teksnya tanpa harakat, dan harakat مُقْوٍ mengikuti data kata kerja Wiktionary. Ibnu Fāris juga memakai kata المقوي di asal pertama untuk dua arti lain (orang yang kawan-kawan dan untanya kuat, dan orang yang menguatkan tali busurnya), jadi kata ini memuat lebih dari satu arti di sumber.',
			senseIndex: 1,
			sources: [verb('أقوى-IV-1', true), M(37)],
			confidence: 'medium'
		},
		{
			id: 'qwy-qawiya-starve',
			lemma: 'قَوِيَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'kelaparan; (tentang hujan) tertahan',
			link: 'Kata kerja dasar ketiga menurut Wiktionary. Ibnu Fāris menyebut بات فلان القواء وبات القفر، إذا بات على غير طعم, bermalam tanpa makanan, di asal kedua; Lane mencatat بِتُّ قَوِيًا tanpa menguraikan artinya (merujuk ke artikel lain). Hubungan arti “hujan tertahan” dengan asal ini tidak diterangkan sumber.',
			senseIndex: 1,
			sources: [verb('قوي-3'), wVerbs, wQawiy, M(37), L(428)],
			confidence: 'medium'
		}
	]
};
