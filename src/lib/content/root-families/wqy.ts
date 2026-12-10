import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('uw1', entry);
/** Ibnu Fāris menulis judul entri وقى; akar وقي. */
const M = maqayisRef(6, 131, 'وقي', 'وقى');
const wWiqayah = wiktLemma('wqy', 'وقاية');
const wTaqwa = wiktLemma('wqy', 'تقوى');
const wWaqa = wiktLemma('wqy', 'وقى');

/**
 * و ق ي: menjaga dan melindungi, yaitu menolak sesuatu dari sesuatu dengan perantaraan yang lain.
 * Akar lemah (و di awal, ي di akhir): pola ditulis eksplisit, tidak dibaca dari lema. Tidak ada
 * halaman Appendix Wiktionary; sumbernya Lane (ejaan وقى), Maqāyīs (judul وقى), data kata kerja
 * Wiktionary, dan entri lema Wiktionary (وقاية، تقوى، وقى).
 */
export const wqy: RootFamily = {
	root: 'وقي',
	slug: 'wqy',
	core: {
		short:
			'Menjaga dan melindungi: menolak sesuatu dari sesuatu dengan perantaraan yang lain; kata-katanya antara lain perlindungan, menjaga diri, dan kewaspadaan.',
		id: 'Ibnu Fāris menyebut akar و ق ي (judul entrinya وقى) satu kata (كلمة واحدة) yang menunjukkan دفع شيء عن شيء بغيره, yakni menolak sesuatu dari sesuatu dengan perantaraan yang lain. Contohnya ووقيته أقيه وقيا (aku menjaganya), dan والوقاية: ما يقي الشيء (yang melindungi sesuatu). Ia menerangkan اتق الله dengan توقه، أي اجعل بينك وبينه كالوقاية, yakni jadikan di antaramu dan Dia seperti pelindung; ini keterangan kebahasaan Ibnu Fāris, dan penjelasan keagamaannya menunggu ustadz. Lane (artikelnya berejaan وقى) mencatat وَقَاهُ ٱللّٰهُ السُّوْءَ, Allah menjaganya dari keburukan (Msb), dan اِتَّقَى sebagai menjaga diri dengan sangat sungguh-sungguh (Ksh, Bd). Wiktionary tidak punya halaman akar untuk و ق ي, tetapi entri وقى mencatat arti menjaga, memelihara, dan melindungi dari, dan entri وقاية mencatat arti perlindungan dan penjagaan. Akar ini lemah (huruf pertama و dan terakhir ي), sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Kata keagamaan seperti تَقْوَى dan اِتَّقَى dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'دَفْعُ شَيْءٍ عَنْ شَيْءٍ بِغَيْرِهِ',
		quotes: [
			maqayis(6, 131, 'وقي', 'الواو والقاف والياء: كلمة واحدة تدل على دفع شيء عن شيء بغيره', 'وقى'),
			maqayis(6, 131, 'وقي', 'والوقاية: ما يقي الشيء', 'وقى'),
			laneQuote('uw1', 307, 'God preserved him from evil')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary', 'wiktionary-roots'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wqy-waqa',
			lemma: 'وَقَى',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menjaga; memelihara; melindungi dari sesuatu; mencegah (bahaya)',
			link: 'Kata kerja dasar akar ini. Ibnu Fāris menyebut ووقيته أقيه وقيا. Lane mencatat وَقَاهُ ٱللّٰهُ السُّوْءَ, Allah menjaganya dari keburukan (Msb), dan وَقَاكَ اللّٰهُ كُلَّ مَحْذُور. Wiktionary mencatat tiga arti: menjaga atau memelihara, melindungi dari atau menghindarkan dari, dan mencegah bahaya; contohnya kalimat Al-Qur’an وَقِنَا عَذَابَ ٱلنَّارِ. Penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(307), verb('وقى-1'), M, wWaqa],
			confidence: 'high'
		},
		{
			id: 'wqy-waqy',
			lemma: 'وَقْي',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'hal menjaga atau melindungi',
			link: 'Maṣdar وَقَى menurut data kata kerja Wiktionary, yang mendaftarkan وَقْي dan وِقَايَة sebagai maṣdarnya. Ibnu Fāris memakai وقيا dalam ووقيته أقيه وقيا.',
			kindEvidence: verb('وقى-1'),
			sources: [verb('وقى-1'), M, wWaqa],
			confidence: 'high'
		},
		{
			id: 'wqy-wiqayah',
			lemma: 'وِقَايَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'perlindungan; penjagaan; pelindung',
			link: 'Maṣdar وَقَى menurut data kata kerja Wiktionary dan entri وقاية di Wiktionary (arti: perlindungan, penjagaan, pemeliharaan). Ibnu Fāris menyebut والوقاية: ما يقي الشيء, yaitu yang melindungi sesuatu. Lane mencatat وِقَايَة sebagai sangat atau berlebih dalam menjaga (Ksh, Bd) dan sebagai sesuatu yang menjaga atau mengawetkan.',
			kindEvidence: verb('وقى-1'),
			sources: [wWiqayah, verb('وقى-1'), L(312), M],
			confidence: 'high'
		},
		{
			id: 'wqy-ittaqa',
			lemma: 'اِتَّقَى',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menjaga diri dengan sungguh-sungguh; berhati-hati; bertakwa',
			link: 'Lane mencatat اِتَّقَى sebagai menjaga diri dengan sangat sungguh-sungguh (Ksh, Bd), atau menaruh sesuatu di antara dirinya dan pihak lain agar terjaga (Ham). Dalam istilah syariat, menurut Lane, artinya menjaga diri dengan sangat sungguh-sungguh dari dosa, baik berbuat maupun meninggalkan (Ksh), atau dari yang membahayakan di akhirat (Bd); Lane menambahkan bahwa ini sering dapat diterjemahkan “saleh” atau “cermat dalam kewajiban agamanya”. Data kata kerja Wiktionary mencatat dua arti: menjaga diri dan berhati-hati, serta bertakwa. Ibnu Fāris menerangkan اتق الله dengan توقه. Penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(309), verb('اتقى-VIII-1', true), M],
			confidence: 'high'
		},
		{
			id: 'wqy-ittiqaa',
			lemma: 'اِتِّقَاء',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'hal menjaga diri; kewaspadaan',
			link: 'Maṣdar اِتَّقَى menurut data kata kerja Wiktionary, yang mencatatnya di samping تُقَاة dan تُقْيَة. Lane dan Ibnu Fāris tidak menyebut bentuk ini.',
			sources: [verb('اتقى-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'wqy-taqwa',
			lemma: 'تَقْوَى',
			kind: 'belum-ditentukan',
			glossId: 'kewaspadaan dan kehati-hatian diri; takwa',
			link: 'Wiktionary menempatkan تَقْوَى di bawah akar و ق ي dan mencatat arti pertama: membuat diri waspada atau sadar, berhati-hati dengan sadar, dan berjaga-jaga. Arti kedua, dan arti keagamaannya (takwa), menunggu ustadz. Ibnu Fāris menerangkan اتق الله dengan توقه، أي اجعل بينك وبينه كالوقاية, yakni jadikan di antaramu dan Dia seperti pelindung.',
			awaitsUstadz: true,
			note: 'Wazan tidak dicantumkan: sumber tidak menyebut wazannya. Wiktionary menaruh تَقْوَى di bawah akar و ق ي dan memasang kotak akar ت ق و juga; Lane tidak memuat kata ini di artikel akar ini.',
			sources: [wTaqwa, M],
			confidence: 'medium'
		},
		{
			id: 'wqy-muttaqin',
			lemma: 'مُتَّقٍ',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang menjaga diri (arti diturunkan dari arti kata kerjanya)',
			link: 'Pelaku اِتَّقَى. Data kata kerja Wiktionary mendaftarkannya sebagai partisip aktif bentuk VIII, dan arti kata kerjanya mencakup bertakwa. Penjelasan keagamaannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [verb('اتقى-VIII-1', true), L(309)],
			confidence: 'medium'
		},
		{
			id: 'wqy-waqin',
			lemma: 'وَاقٍ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang melindungi; (arti di Lane) pelana yang tidak melukai punggung',
			link: 'Pelaku وَقَى: data kata kerja Wiktionary mendaftarkan وَاقٍ sebagai partisip aktif kata kerja dasar. Lane hanya mencatat satu arti untuk وَاقٍ: pelana yang tidak melukai punggung (S, K), dan tidak menjelaskan hubungannya dengan arti dasar.',
			sources: [verb('وقى-1'), L(313)],
			confidence: 'medium'
		},
		{
			id: 'wqy-tawaqqa',
			lemma: 'تَوَقَّى',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjaga diri dari sesuatu; waspada terhadapnya',
			link: 'Lane mencatat تَوَقَّاهُ sebagai menjaga diri darinya dan berhati-hati terhadapnya (S, K), dan menyebut قِ dan تَوَقَّ sebagai perintah “berhati-hatilah” (JK). Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di Lane dapat dibaca searah (berusaha menjaga diri), tetapi Lane tidak menyatakannya. Ibnu Fāris menerangkan اتق الله dengan توقه.',
			sources: [L(308), L(307), verb('توقى-V-1', true), M],
			confidence: 'high'
		},
		{
			id: 'wqy-istawqa',
			lemma: 'اِسْتَوْقَى',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta perlindungan; mencari penjagaan',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu: data kata kerja Wiktionary mencatat arti meminta atau mencari perawatan, perlindungan, pemeliharaan, dan penjagaan. Kata ini tidak ada di Lane dan Ibnu Fāris.',
			sources: [verb('استوقى-X-1', true)],
			confidence: 'medium'
		},
		{
			id: 'wqy-waqiyy',
			lemma: 'وَقِيّ',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'yang berhati-hati; yang menjaga diri dari dosa',
			link: 'Lane mencatat وَقِيّ sebagai berhati-hati dan menjaga diri dari dosa dan sebagainya, lalu merujuknya ke تَقِيّ. Jenisnya belum ditentukan karena pola فَعِيل ambigu dan sumber tidak menyebut jenisnya.',
			awaitsUstadz: true,
			sources: [L(310)],
			confidence: 'medium'
		},
		{
			id: 'wqy-waqiyyah',
			lemma: 'وَقِيَّة',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيلَة',
			glossId: 'harta yang dengannya seseorang menjaga dirinya',
			link: 'Lane mencatat وَقِيَّة, dengan jamak وَقِيَّات, sebagai harta yang digunakan seseorang untuk menjaga dirinya (TA). Arti ini searah dengan inti: sesuatu yang menjadi pelindung. Jenisnya belum ditentukan karena pola فَعِيلَة ambigu.',
			sources: [L(311)],
			confidence: 'medium'
		}
	]
};
