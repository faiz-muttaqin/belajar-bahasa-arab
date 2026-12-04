import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('qsr', 'قصر');
const L = (entry: number) => lane('uq0', entry);
const M = (page: number) => maqayisRef(5, page, 'قصر');

/**
 * ق ص ر: dua asal yang berdekatan menurut Ibnu Fāris, yaitu tidak sampai pada batasnya (pendek,
 * kurang) dan menahan atau mengurung. Cabang diberi nomor asal.
 */
export const qsr: RootFamily = {
	root: 'قصر',
	slug: 'qsr',
	core: {
		short: 'Tidak sampai pada batasnya, sehingga pendek atau kurang; juga menahan dan mengurung.',
		id: 'Ibnu Fāris menyebut dua asal yang sahih untuk akar ق ص ر dan menyatakan bahwa keduanya berdekatan. Asal pertama menunjukkan sesuatu yang tidak mencapai batas dan ujungnya: القَصْر, lawan الطُّول (panjang), lalu قَصَّرْتُ الثَّوْبَ (memendekkan kain), قَصَّرْتُ فِي الأَمْرِ تَقْصِيرًا (lalai dalam urusan), dan قَصَرْتُ عَنْهُ قُصُورًا (tidak mampu). Asal kedua adalah الحَبْس (menahan): sesuatu yang مَقْصُور berarti terkurung, dan ia memasukkan قَاصِرَةُ الطَّرْفِ (perempuan yang menahan pandangannya), قُصَارَاكَ (batas yang kamu tahan dirimu padanya), serta مَقْصُورَة (ruang tersendiri dalam rumah besar). Wiktionary hanya mencatat “terkait dengan menjadi pendek”. Lane menyusun kata kerja dasarnya dengan banyak arti, dari “pendek” sampai “mengurung”, sehingga cabang di bawah diberi nomor asal. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'أَلَّا يَبْلُغَ الشَّيْءُ مَدَاهُ',
		senses: ['tidak sampai pada batasnya; pendek; kurang', 'menahan; mengurung; membatasi'],
		quotes: [
			maqayis(5, 96, 'قصر', 'القاف والصاد والراء أصلان صحيحان، أحدهما يدل على ألا يبلغ الشيء مداه'),
			maqayis(5, 96, 'قصر', 'والآخر على الحبس'),
			laneQuote('uq0', 834, 'Short; and low, i. e. having little height'),
			wiktQuote('qsr', 'قصر', 'related to being short')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qsr-qasura',
			lemma: 'قَصُرَ',
			kind: 'fiil',
			pattern: 'فَعُلَ',
			verbForm: 1,
			glossId: 'pendek; menjadi pendek',
			link: 'Arti dari asal pertama. Lane mencatat “sesuatu menjadi pendek”, lawan طَالَ, dengan maṣdar قِصَر, قَصْر, dan قَصَارَة. Ibnu Fāris membuka entrinya dengan القَصْر sebagai lawan الطُّول.',
			senseIndex: 0,
			sources: [L(819), verb('قصر-1'), M(96), w],
			confidence: 'high'
		},
		{
			id: 'qsr-qasara-fall',
			lemma: 'قَصَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'tidak sampai (pada sasaran); tidak mampu (melakukan sesuatu)',
			link: 'Asal pertama, tidak mencapai batasnya. Lane mencatat قَصَرَ السَّهْمُ عَنِ الهَدَفِ, “anak panah tidak sampai pada sasaran”, lalu قَصَرَ عَنِ الأَمْرِ, “ia tidak mampu menyelesaikan urusan itu”, dengan maṣdar قُصُور. Ibnu Fāris menulis قَصَرْتُ عَنْهُ قُصُورًا dengan arti عَجَزْتُ, aku tidak mampu.',
			note: 'Kata قُصُور dalam sumber ini juga tercatat sebagai jamak قَصْر (istana); lihat cabang قَصْر.',
			senseIndex: 0,
			sources: [L(819), L(826), verb('قصر-2'), M(96), w],
			confidence: 'high'
		},
		{
			id: 'qsr-qasara-shorten',
			lemma: 'قَصَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memendekkan; mengurangi panjangnya',
			link: 'Asal pertama. Lane mencatat قَصَرَهُ sebagai “ia membuatnya pendek, mengambil dari panjangnya”, misalnya قَصَرَ الشَّعَرَ, “ia memendekkan rambut”, dengan maṣdar قَصْر. Lane juga mencatat قَصَرَ الصَّلَاةَ, dan Ibnu Fāris menaruh قَصْر الصَّلَاة pada asal pertama. Data Wiktionary memisahkannya dari arti lain kata kerja yang sama.',
			awaitsUstadz: true,
			note: 'Kata ini juga dipakai dalam istilah ibadah (قَصْر الصَّلَاة). Di sini hanya arti bahasanya yang dijelaskan; penjelasan keagamaan menunggu ustadz.',
			senseIndex: 0,
			sources: [L(819), verb('قصر-3'), M(96), w],
			confidence: 'high'
		},
		{
			id: 'qsr-qasara-confine',
			lemma: 'قَصَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menahan; mengurung; membatasi',
			link: 'Asal kedua. Ibnu Fāris menulis القَصْر: الحَبْس, يُقَالُ قَصَرْتُهُ إِذَا حَبَسْتُهُ, “aku menahannya”. Lane menyamakannya dengan حَبَسَهُ dan mencatat قَصَرْتُ الدَّارَ, “aku mengurung dan membentengi rumah dengan dinding”, serta قَصَرَ الجَارِيَةَ بِالحِجَابِ, “ia menjaga gadis itu dengan hijab (tabir atau penutup)”.',
			senseIndex: 1,
			sources: [L(819), verb('قصر-4'), M(96), M(97), w],
			confidence: 'high'
		},
		{
			id: 'qsr-qassara',
			lemma: 'قَصَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'memendekkan; lalai atau kurang dalam suatu urusan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian atau melakukannya dengan sungguh-sungguh. Lane mencatat “ia memendekkan” dan قَصَّرَ فِي الأَمْرِ, “ia kurang atau lalai dalam urusan itu”, dengan maṣdar تَقْصِير. Ibnu Fāris menulis قَصَّرْتُ الثَّوْبَ وَالحَبْلَ تَقْصِيرًا dan قَصَّرْتُ فِي الأَمْرِ تَقْصِيرًا, “aku lalai”.',
			senseIndex: 0,
			sources: [L(820), L(819), verb('قصر-II-1', true), M(96), w],
			confidence: 'high'
		},
		{
			id: 'qsr-aqsara',
			lemma: 'أَقْصَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId:
				'berhenti dari sesuatu padahal mampu; (tentang perempuan) melahirkan anak-anak yang pendek',
			link: 'Ibnu Fāris membedakannya dari قَصَرَ عَنْهُ (tidak mampu): أَقْصَرَ عَنْهُ berarti menghentikan sesuatu padahal mampu. Ia dan Lane juga mencatat أَقْصَرَتِ المَرْأَةُ, “perempuan itu melahirkan anak-anak yang pendek”.',
			senseIndex: 0,
			sources: [L(821), L(819), verb('أقصر-IV-1', true), M(96), w],
			confidence: 'medium'
		},
		{
			id: 'qsr-iqtasara',
			lemma: 'اِقْتَصَرَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'membatasi diri pada sesuatu; merasa cukup dengan sesuatu',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan terhadap diri sendiri: menahan diri. Lane mencatat “ia membatasi diri pada urusan itu, tidak melampauinya” dan “ia merasa puas dengannya”. Ibnu Fāris menjelaskan قُصَارَاكَ sebagai apa yang kamu batasi dan kamu tahan dirimu padanya.',
			senseIndex: 1,
			sources: [L(823), verb('اقتصر-VIII-1', true), M(97), w],
			confidence: 'high'
		},
		{
			id: 'qsr-qasr-masdar',
			lemma: 'قَصْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'perbuatan menahan atau membatasi',
			link: 'Maṣdar dari قَصَرَ. Lane mencatat قَصْر sebagai maṣdar قَصَرَهُ dalam arti “mengurung, membatasi, menahan”, dan juga dalam arti “memendekkan”, yang termasuk asal pertama. Ibnu Fāris menulis القَصْر: الحَبْس.',
			kindEvidence: L(819),
			senseIndex: 1,
			sources: [L(819), L(826), verb('قصر-4'), M(96), w],
			confidence: 'high'
		},
		{
			id: 'qsr-qasr-palace',
			lemma: 'قَصْر',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'istana; bangunan yang berdiri sendiri; rumah',
			link: 'Lane mencatat arti “istana, jenis bangunan yang terkenal” dan mengutip penjelasan penamaannya: dinamai demikian karena para istri seseorang dan semacamnya “dikurung” di dalamnya. Itu penjelasan yang dicatat Lane dari sumbernya, bukan klaim sejarah bahasa. Jamaknya قُصُور.',
			kindEvidence: L(826),
			senseIndex: 1,
			sources: [L(826)],
			confidence: 'medium'
		},
		{
			id: 'qsr-qasir',
			lemma: 'قَصِير',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِيل',
			glossId: 'pendek; rendah',
			link: 'Sifat sesuatu yang berada dalam keadaan pendek. Ibnu Fāris menulis القَصْر: خِلَافُ الطُّول. Lane mencatat “pendek, rendah, tidak tinggi”, lawan طَوِيل. Lane juga mencatat قَصِيرَة untuk perempuan yang dikurung di rumah, yaitu arti dari asal kedua. Data Wiktionary mencatatnya sebagai partisip aktif قَصُرَ.',
			kindEvidence: verb('قصر-1'),
			senseIndex: 0,
			sources: [L(834), verb('قصر-1'), M(96), w],
			confidence: 'high'
		},
		{
			id: 'qsr-maqsur',
			lemma: 'مَقْصُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dikurung atau dibatasi; yang dipendekkan',
			link: 'Yang dikenai perbuatan قَصَرَ. Ibnu Fāris menulis قَصَرْتُهُ إِذَا حَبَسْتُهُ وَهُوَ مَقْصُور, “yang terkurung”. Lane mencatat مَقْصُور sebagai “dipendekkan, dipersempit; dikurung, dibatasi”, misalnya مَقْصُورَةٌ عَلَى العِيَالِ, “unta betina yang disimpan khusus untuk keluarga”.',
			senseIndex: 1,
			sources: [L(851), L(834), verb('قصر-4'), M(97), w],
			confidence: 'high'
		},
		{
			id: 'qsr-maqsurah',
			lemma: 'مَقْصُورَة',
			kind: 'isim-maful',
			pattern: 'مَفْعُولَة',
			verbForm: 1,
			glossId: 'ruang atau bilik tersendiri yang dibentengi dalam rumah besar',
			link: 'Bentuk perempuan dari مَقْصُور: bagian yang dikurung. Ibnu Fāris menulis bahwa setiap bagian rumah besar yang dikelilingi dinding disebut مَقْصُورَة, jamaknya مَقَاصِر. Ibnu Fāris menambahkan bahwa ini boleh juga dibaca dari asal pertama. Lane mencatat arti itu dan arti “bagian masjid tempat imam”, yang dinamai demikian karena dibatasi oleh pagar atau sekat.',
			senseIndex: 1,
			sources: [L(851), M(97)],
			confidence: 'high'
		},
		{
			id: 'qsr-qasir-act',
			lemma: 'قَاصِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang menahan atau membatasi',
			link: 'Pelaku قَصَرَ. Lane mencatat إِمْرَأَةٌ قَاصِرَةُ الطَّرْفِ, “perempuan yang menahan pandangannya dari selain suaminya”, dan ظِلٌّ قَاصِرٌ, “bayangan yang menyusut”. Ibnu Fāris menjelaskan قَاصِرَةُ الطَّرْفِ sebagai perempuan yang seolah-olah menahan pandangannya. Lane juga mencatat قَاصِر dengan arti “pendek” seperti قَصِير, dan menyebutnya bukan sifat dari kata kerja. Wiktionary memberi arti “di bawah umur”, yang tidak ada di catatan Lane yang dikutip.',
			senseIndex: 1,
			sources: [L(841), L(834), M(97), w],
			confidence: 'medium'
		},
		{
			id: 'qsr-qusara',
			lemma: 'قُصَارَى',
			kind: 'belum-ditentukan',
			pattern: 'فُعَالَى',
			glossId: 'batas akhir kemampuan; usaha sekuat-kuatnya',
			link: 'Lane mencatat قُصَارَاكَ sebagai “batas kemampuanmu, dan batas yang kamu tahan dirimu padanya”. Ibnu Fāris menulis bahwa yang dimaksud adalah apa yang kamu batasi dan tahan dirimu padanya. Wiktionary mencatat arti “usaha maksimum”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 1,
			sources: [L(838), L(826), M(97), w],
			confidence: 'medium'
		},
		{
			id: 'qsr-taqsir',
			lemma: 'تَقْصِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'kelalaian; kekurangan dalam melakukan sesuatu; pemendekan',
			link: 'Maṣdar dari قَصَّرَ. Ibnu Fāris menulis قَصَّرْتُ فِي الأَمْرِ تَقْصِيرًا إِذَا تَوَانَيْتُ, “aku lalai”. Lane mencatat تَقْصِير sebagai maṣdar قَصَّرَ dan, dalam pemberian, “membuat hadiah menjadi sedikit”.',
			senseIndex: 0,
			sources: [L(819), verb('قصر-II-1', true), M(96), w],
			confidence: 'high'
		},
		{
			id: 'qsr-muqassir',
			lemma: 'مُقَصِّر',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang lalai atau kurang; yang memberi sedikit',
			link: 'Pelaku قَصَّرَ. Lane mencatatnya sebagai “kurang dalam kedermawanan”, yaitu orang yang membuat pemberian menjadi sedikit. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk II; kata kerjanya di sana berarti “lalai menjalankan tanggung jawab”.',
			senseIndex: 0,
			sources: [L(850), verb('قصر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qsr-qisar',
			lemma: 'قِصَر',
			kind: 'masdar',
			pattern: 'فِعَل',
			glossId: 'kependekan',
			link: 'Maṣdar dari قَصُرَ. Lane mencatat قِصَر di antara maṣdar kata kerja itu, dan Ibnu Fāris menulis هو قصير بين القصر, “ia pendek, nyata pendeknya” (salinan tanpa harakat: dapat dibaca القِصَر atau القَصْر, keduanya maṣdar قَصُرَ menurut Lane).',
			kindEvidence: L(819),
			senseIndex: 0,
			sources: [L(819), verb('قصر-1'), M(96), w],
			confidence: 'high'
		},
		{
			id: 'qsr-qusur',
			lemma: 'قُصُور',
			kind: 'masdar',
			pattern: 'فُعُول',
			glossId: 'ketidakmampuan mencapai; kekurangan',
			link: 'Maṣdar dari قَصَرَ dalam arti tidak sampai. Lane mencatat قُصُور sebagai maṣdarnya pada قَصَرَ السَّهْمُ عَنِ الهَدَفِ dan قَصَرَ عَنِ الأَمْرِ. Ibnu Fāris menulis وَقَصَرْتُ عَنْهُ قُصُورًا: عَجَزْتُ.',
			note: 'Kata yang sama juga tercatat sebagai jamak قَصْر (istana); lihat cabang قَصْر.',
			kindEvidence: L(819),
			senseIndex: 0,
			sources: [L(819), verb('قصر-2'), M(96), w],
			confidence: 'high'
		},
		{
			id: 'qsr-aqsar',
			lemma: 'أَقْصَر',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih pendek; paling pendek',
			link: 'Bentuk lebih dari قَصِير. Lane mencatatnya sebagai “lebih pendek dan paling pendek”, dengan bentuk perempuan قُصْرَى dan jamak أَقَاصِر.',
			note: 'Salinan digital Lane menulis kunci entri أَقْصُرُ; di entri yang sama tertulis أَقْصَر.',
			kindEvidence: L(843),
			senseIndex: 0,
			sources: [L(843)],
			confidence: 'medium'
		}
	]
};
