import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('qdr', 'قدر');
const L = (entry: number) => lane('uq0', entry);
const M62 = maqayisRef(5, 62, 'قدر');
const M63 = maqayisRef(5, 63, 'قدر');

/**
 * ق د ر: ukuran dan batas capai sesuatu menurut Ibnu Fāris; kemampuan dibacanya dari asal itu,
 * sedangkan periuk dicatatnya sebagai kata yang menyimpang (diberi nomor asal tersendiri).
 */
export const qdr: RootFamily = {
	root: 'قدر',
	slug: 'qdr',
	core: {
		short:
			'Ukuran atau batas capai sesuatu; kemampuan mengikuti asal itu menurut Ibnu Fāris, sedangkan periuk dicatatnya sebagai kata yang menyimpang.',
		id: 'Ibnu Fāris menyebut akar ق د ر sebagai asal yang sahih yang menunjukkan مبلغ الشيء وكنهه ونهايته: sampai di mana sesuatu mencapai, hakikatnya, dan ujungnya. Dari itu ia menyebut القدر sebagai مبلغ كل شيء (ukuran capaian sesuatu), dan قدرت الشيء أقدره من التقدير. Ia juga menghubungkan kemampuan dengan asal itu: orang yang ذو قدرة وذو مقدرة adalah orang berkecukupan (يسار), yang dengan kecukupan dan kekayaannya mencapai hal yang sesuai kehendaknya. Ia memisahkan beberapa kata yang menurutnya menyimpang dari kaidah itu (شذ عن هذا القياس), antara lain القدر, periuk, dan القدير, daging yang dimasak dalam periuk. Lane mencatat pada bentuk I tiga kelompok arti, قَدَرْتُ الشَّيْءَ (mengukur), قَدَرْتُ عَلَى الشَّيْءِ (mampu), dan قَدَرَ القِدْرَ (memasak isi periuk), dan memuat قِدْر (periuk) di artikel yang sama. Wiktionary memberi dua baris makna: berkaitan dengan menyiapkan, mengukur, membidik, dan menghitung; serta berkaitan dengan kekuatan, kemampuan, dan kecakapan. Karena itu cabang diberi nomor asal: Asal ke-1 untuk ukuran, kemampuan, dan penetapan; Asal ke-2 untuk periuk, kata yang oleh Ibnu Fāris dipisahkan dari kaidah itu, sehingga tidak dibaca sebagai turunan ukuran. Kata keagamaan (قَدَر، قَدِير، قَادِر، مُقْتَدِر) dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'مَبْلَغُ الشَّيْءِ وَكُنْهُهُ وَنِهَايَتُهُ',
		senses: [
			'ukuran, kemampuan, dan penetapan',
			'periuk dan masakannya (kata yang menyimpang menurut Ibnu Fāris)'
		],
		quotes: [
			maqayis(5, 62, 'قدر', 'القاف والدال والراء أصل صحيح يدل على مبلغ الشيء وكنهه ونهايته'),
			maqayis(5, 63, 'قدر', 'ويقولون: رجل ذو قدرة وذو مقدرة، أي يسار'),
			maqayis(5, 63, 'قدر', 'ومما شذ أيضا عن هذا القياس القدر، وهي معروفة'),
			laneQuote('uq0', 279, 'I measured the thing'),
			laneQuote('uq0', 291, 'Power; ability.'),
			wiktQuote('qdr', 'قدر', 'related to preparing, measuring, aiming, calculating'),
			wiktQuote('qdr', 'قدر', 'related to being powerful, having ability, or being capable')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qdr-qadara',
			lemma: 'قَدَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mampu; berkuasa atas sesuatu; mengukur; menetapkan',
			link: 'Ibnu Fāris menyebut قدرت الشيء sebagai mengukur sesuatu, dari التقدير, dan merumuskan asal akar sebagai ukuran capaian sesuatu. Lane mencatat tiga kelompok arti pada bentuk I: قَدَرْتُ الشَّيْءَ (mengukur, menetapkan ukuran atau jumlahnya), قَدَرْتُ عَلَى الشَّيْءِ (mampu melakukannya), dan قَدَرَ القِدْرَ (memasak isi periuk; arti ketiga ini tidak dihubungkan dengan makna inti, lihat قِدْر). Ibnu Fāris menyambungkan kemampuan dengan asal itu lewat رجل ذو قدرة وذو مقدرة, orang berkecukupan yang dengan kekayaannya mencapai apa yang ia kehendaki.',
			senseIndex: 0,
			sources: [L(279), verb('قدر-1'), M62, M63, w],
			confidence: 'high'
		},
		{
			id: 'qdr-qaddara',
			lemma: 'قَدَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menentukan; memperkirakan; menetapkan; membuat menurut ukuran',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti pertama di sumber mengikuti arah itu: Lane menerangkan قَدَّرَ الشَّيْءَ sebagai membuat sesuatu menurut ukuran atau menyesuaikannya, dan mengutip keterangan bahwa arti pokok التَّقْدِير adalah membuat sesuatu menurut ukuran sesuatu yang lain. Lane juga mencatat arti merenungkan dan menyiapkan sesuatu dengan pikiran, serta bermaksud; arti ini tidak menyatakan arah itu dengan jelas dan arahnya tidak dipaksakan. Wiktionary memberi arti menentukan, menetapkan, memperkirakan, dan meramalkan.',
			senseIndex: 0,
			sources: [L(280), L(279), verb('قدر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdr-aqdara',
			lemma: 'أَقْدَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memampukan; membuat (seseorang) mampu',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan menyebabkan sesuatu demikian, di sini membuat mampu (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu: Lane mencatat اقدرهُ sebagai memberdayakannya, membuatnya mampu, dan, dalam kurung siku Lane (tambahan Lane), menyebutnya lebih lazim daripada قَدَّرَهُ untuk arti ini. Data kata kerja Wiktionary memberi arti serupa.',
			senseIndex: 0,
			sources: [L(280), verb('أقدر-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdr-iqtadara',
			lemma: 'اِقْتَدَرَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mampu dan berkuasa atas sesuatu',
			link: 'Lane mencatat اقتدرتُ عليه sebagai mampu dan berkuasa atas sesuatu, dan mengutip IAth bahwa arti ini lebih kuat daripada قَدَرْتُ عَلَيْهِ. Lane juga mencatat اقتدرهُ sebagai menjadikannya berukuran sedang. Data kata kerja Wiktionary memberi arti menjadi mampu atau cakap. Lane juga mencatat اِقْتَدَرَ seperti اِطَّبَخَ, yaitu memasak di periuk untuk diri sendiri (arti dalam kurung siku Lane); arti ini terpisah dari makna inti, lihat قِدْر.',
			senseIndex: 0,
			sources: [L(279), L(285), verb('اقتدر-VIII-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qdr-istaqdara',
			lemma: 'اِسْتَقْدَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'memohon kepada Allah agar ditetapkan kebaikan; memohon agar diberi kemampuan',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu: Lane mencatat اِسْتَقْدَرَ اللّٰهَ خَيْرًا sebagai memohon kepada Allah agar menetapkan kebaikan baginya, dan kalimat أَسْتَقْدِرُكَ بِقُدْرَتِكَ, dari sebuah hadis, sebagai memohon agar diberi kemampuan. Data kata kerja Wiktionary mencatat memohon kekuatan atau kemampuan kepada Allah.',
			note: 'Kata ini muncul dalam bacaan doa; penjelasan keagamaannya menunggu tinjauan ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(286), verb('استقدر-X-1', true)],
			confidence: 'high'
		},
		{
			id: 'qdr-qudrah',
			lemma: 'قُدْرَة',
			kind: 'masdar',
			pattern: 'فُعْلَة',
			glossId: 'kemampuan; daya; kekuasaan; kecukupan',
			link: 'Maṣdar قَدَرَ menurut Lane dan data kata kerja Wiktionary (قَدَرْتُ عَلَى الشَّيْءِ). Lane memberi arti kekuatan dan kemampuan, lalu, dengan kata “dari sini”, arti kecukupan dan kekayaan: رَجُلٌ ذُو قُدْرَةٍ adalah orang yang berkecukupan atau kaya. Ibnu Fāris menyebut رجل ذو قدرة وذو مقدرة, yaitu orang berkecukupan (يسار).',
			kindEvidence: verb('قدر-1'),
			senseIndex: 0,
			sources: [L(291), L(279), verb('قدر-1'), M63, w],
			confidence: 'high'
		},
		{
			id: 'qdr-maqdurah',
			lemma: 'مَقْدُرَة',
			kind: 'masdar',
			pattern: 'مَفْعُلَة',
			glossId: 'kemampuan; kekuasaan; kecukupan',
			link: 'Lane mencatat مَقْدُرَة (juga مَقْدَرَة dan مَقْدِرَة) di antara bentuk maṣdar قَدَرْتُ عَلَى الشَّيْءِ, dan sebagai sinonim قُدْرَة dengan arti kemampuan dan kecukupan. Ibnu Fāris memakai مقدرة dalam رجل ذو قدرة وذو مقدرة. Wiktionary mendaftarkan ketiga bentuk harakat itu sebagai maṣdar.',
			note: 'Pola مَفْعُلَة tidak dikenal pengklasifikasi; jenisnya dipilih dari keterangan Lane bahwa bentuk ini maṣdar.',
			kindEvidence: L(279),
			senseIndex: 0,
			sources: [L(279), L(291), L(307), M63, w],
			confidence: 'high'
		},
		{
			id: 'qdr-qadr',
			lemma: 'قَدْر',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'ukuran; kadar; jumlah; nilai atau martabat',
			link: 'Ibnu Fāris menyebut القدر sebagai مبلغ كل شيء, ukuran capaian sesuatu, dan ini inti asal akar menurutnya. Lane mencatat قَدْر sebagai kadar, ukuran, besar, dan jumlah yang dicapai sesuatu, dan, dalam keterangan kurung siku Lane, nilai, kedudukan, dan tingkat martabat; menurut dua rujukan yang Lane kutip juga kebesaran dan kemuliaan. Lane juga menyebutnya maṣdar قَدَرْتُ الشَّيْءَ.',
			kindEvidence: L(279),
			senseIndex: 0,
			sources: [L(287), L(279), M62],
			confidence: 'high'
		},
		{
			id: 'qdr-qadar',
			lemma: 'قَدَر',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'ketetapan; ketentuan; takdir; juga: ukuran, sama dengan قَدْر',
			link: 'Lane mencatat dua kelompok arti: sebagai ukuran, sama dengan قَدْر, dan sebagai ketetapan atau ketentuan (قَضَاء، حُكْم), dengan keterangan bahwa pengertiannya dijelaskan berbeda oleh aliran-aliran. Ibnu Fāris merumuskan القدر sebagai مبلغ كل شيء dan memakai kata itu juga untuk ketetapan (قضاء) atas segala sesuatu menurut kadar dan batas akhirnya.',
			note: 'Jenis dibiarkan belum ditentukan: Lane menyebut قَدَر sebagai maṣdar atau kata benda biasa. Penjelasan keagamaannya menunggu tinjauan ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(287), L(290), L(279), M62, w],
			confidence: 'medium'
		},
		{
			id: 'qdr-taqdir',
			lemma: 'تَقْدِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penentuan; perkiraan; penetapan',
			link: 'Maṣdar قَدَّرَ. Maṣdar bentuk II (تَفْعِيل) pada umumnya menyatakan perbuatan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti pokok yang dikutip Lane di bawah, membuat sesuatu menurut ukuran, mengikuti arah itu. Lane menyebut تَقْدِير sebagai maṣdar قَدَّرَ dan mengutip keterangan bahwa arti pokoknya adalah membuat sesuatu menurut ukuran sesuatu yang lain. Dalam tata bahasa, Lane (dalam kurung siku) mencatat تَقْدِير sebagai makna yang diperkirakan atau tersirat dari suatu ungkapan.',
			senseIndex: 0,
			sources: [L(279), L(280), L(304), verb('قدر-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'qdr-miqdar',
			lemma: 'مِقْدَار',
			kind: 'isim-ala',
			pattern: 'مِفْعَال',
			glossId: 'ukuran; takaran; jumlah',
			link: 'مِفْعَال pada umumnya nama alat (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti pertama di Lane mengikuti arah itu: benda yang dipakai untuk mengukur sesuatu, atau pola yang dipakai untuk mengukur dan memotong. Lane juga mencatat مِقْدَار sebagai sinonim قَدْر (kadar, jumlah), dan Wiktionary memberi arti jumlah dan kuantitas.',
			kindEvidence: L(308),
			senseIndex: 0,
			sources: [L(308), L(287), w],
			confidence: 'high'
		},
		{
			id: 'qdr-qadir',
			lemma: 'قَادِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang mampu; yang berkuasa',
			link: 'Pelaku قَدَرَ: yang memiliki kemampuan atau kekuasaan. Lane mencatatnya demikian, dan menyebut bahwa bila dipakai untuk Allah, artinya sama dengan مُقَدِّر (yang menetapkan). Lane juga mencatatnya sebagai pelana yang ukurannya sedang. Penjelasan keagamaan menunggu tinjauan ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(303), L(287), verb('قدر-1'), w],
			confidence: 'high'
		},
		{
			id: 'qdr-qadiir',
			lemma: 'قَدِير',
			kind: 'mubalaghah',
			pattern: 'فَعِيل',
			glossId: 'sangat mampu; berkuasa',
			link: 'Lane menyamakan قَدِير dengan قَادِر (memiliki kemampuan), dan mengutip IAth bahwa قَدِير bermakna lebih kuat (intensif) dan مُقْتَدِر lebih kuat lagi. Jenis (mubālaghah) dipilih dari keterangan itu, karena pola فَعِيل bisa juga jenis lain. Wiktionary memberi arti memiliki kekuatan dan kemampuan. Penjelasan keagamaan menunggu tinjauan ustadz.',
			note: 'Lane dan Ibnu Fāris juga memakai قَدِير untuk daging yang dimasak dalam periuk; arti itu tidak dibahas di sini.',
			kindEvidence: L(303),
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(303), w],
			confidence: 'high'
		},
		{
			id: 'qdr-muqtadir',
			lemma: 'مُقْتَدِر',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang berkuasa penuh; yang mampu',
			link: 'Pelaku اِقْتَدَرَ. Lane mencatat مُقْتَدِر sebagai yang memiliki kemampuan, sama dengan قَادِر dan قَدِير, dan mengutip IAth bahwa maknanya lebih kuat daripada قَدِير. Lane juga mengutip keterangan bahwa kata ini kadang dipakai untuk manusia, yaitu orang yang menekuni suatu pekerjaan untuk memperoleh kemampuan. Penjelasan keagamaan menunggu tinjauan ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(303), L(311), verb('اقتدر-VIII-1', true)],
			confidence: 'high'
		},
		{
			id: 'qdr-aqdar',
			lemma: 'أَقْدَر',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih mampu; paling mampu',
			link: 'Wiktionary mendaftarkan أَقْدَر sebagai bentuk perbandingan: lebih atau paling mampu. Ibnu Fāris memakai الأقدر untuk dua arti lain: kuda yang kaki belakangnya jatuh di bekas kaki depannya, dan orang yang lehernya pendek, yang ia sebut seakan-akan lehernya telah diukur (قدرت).',
			kindEvidence: w,
			note: 'Arti “lebih mampu” hanya bersumber Wiktionary; dua arti lain bersumber Ibnu Fāris.',
			senseIndex: 0,
			sources: [w, M63],
			confidence: 'medium'
		},
		{
			id: 'qdr-qidr',
			lemma: 'قِدْر',
			kind: 'isim-jamid',
			pattern: 'فِعْل',
			glossId: 'periuk; belanga untuk memasak',
			link: 'Ibnu Fāris menyebutnya di antara kata yang menyimpang dari kaidah akar ini (ومما شذ أيضا عن هذا القياس القدر، وهي معروفة), dan menyebut القدير sebagai daging yang dimasak dalam periuk. Lane mencatat قِدْر sebagai periuk, bejana tempat memasak, yang sering berarti isinya. Karena itu arti ini tidak dihubungkan dengan makna inti.',
			kindEvidence: L(289),
			senseIndex: 1,
			sources: [L(289), M63],
			confidence: 'high'
		}
	]
};
