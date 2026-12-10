import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('zlm', 'ظلم');
const L = (entry: number) => lane('u_Z0', entry);
const M468 = maqayisRef(3, 468, 'ظلم');
const M469 = maqayisRef(3, 469, 'ظلم');

/**
 * ظ ل م: dua asal menurut Ibnu Fāris, kegelapan dan menaruh sesuatu bukan pada tempatnya
 * (berbuat zalim). Cabang diberi nomor asal; satu asal tidak dibaca sebagai turunan yang lain.
 */
export const zlm: RootFamily = {
	root: 'ظلم',
	slug: 'zlm',
	core: {
		short:
			'Dua asal menurut Ibnu Fāris: kegelapan, dan menaruh sesuatu bukan pada tempatnya, yaitu berbuat zalim.',
		id: 'Ibnu Fāris menyebut akar ظ ل م sebagai dua asal yang sahih (الظاء واللام والميم أصلان صحيحان). Yang pertama adalah خلاف الضياء والنور, lawan cahaya, yaitu kegelapan (الظلمة), jamaknya ظلمات; ia menyebut الظلام sebagai nama kegelapan, dan وقد أظلم المكان إظلاما, tempat menjadi gelap. Yang kedua adalah وضع الشيء غير موضعه تعديا, menaruh sesuatu bukan pada tempatnya dengan melampaui batas, dengan contoh ظلمه يظلمه ظلما dan peribahasa tentang orang yang mirip ayahnya, yang artinya ia tidak menaruh kemiripan itu bukan pada tempatnya. Lane memuat keduanya: ia mencatat bahwa menurut sebagian besar ahli kamus, الظُّلْم pada dasarnya berarti menaruh sesuatu bukan pada tempatnya, dan ظُلْمَة berarti kegelapan, lawan نُور. Wiktionary memberi dua baris makna: berkaitan dengan ketidakadilan dan berkaitan dengan kegelapan. Karena itu cabang di bawah diberi nomor asal menurut urutan Ibnu Fāris: Asal ke-1 untuk kegelapan, Asal ke-2 untuk menaruh sesuatu bukan pada tempatnya dan berbuat zalim. Kata dari satu asal tidak dibaca sebagai turunan asal yang lain, karena Ibnu Fāris memisahkannya. Lane memang mengutip sebuah rujukan, yang ia tandai dengan huruf A, bahwa الظُّلْم adalah ظُلْمَة sebagaimana العَدْل adalah نُور; keterangan itu dicatat di cabang ظُلْمَة, bukan dijadikan penghubung kedua asal. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خِلَافُ الضِّيَاءِ وَالنُّورِ، وَوَضْعُ الشَّيْءِ غَيْرَ مَوْضِعِهِ',
		senses: ['kegelapan', 'menaruh sesuatu bukan pada tempatnya; berbuat zalim, tidak adil'],
		quotes: [
			maqayis(
				3,
				468,
				'ظلم',
				'الظاء واللام والميم أصلان صحيحان، أحدهما خلاف الضياء والنور، والآخر وضع الشيء غير موضعه تعديا'
			),
			maqayis(3, 468, 'ظلم', 'فالأول الظلمة، والجمع ظلمات. والظلام: اسم الظلمة'),
			laneQuote('u_Z0', 155, 'the putting a thing in a place not its own'),
			laneQuote('u_Z0', 168, 'Darkness; contr. of نُورٌ'),
			wiktQuote('zlm', 'ظلم', 'Related to injustice'),
			wiktQuote('zlm', 'ظلم', 'Related to darkness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'zlm-zalama',
			lemma: 'ظَلَمَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berbuat zalim; menzalimi; menaruh sesuatu bukan pada tempatnya',
			link: 'Menurut Ibnu Fāris, asal kedua akar ini adalah ظلمه يظلمه ظلما, yaitu وضع الشيء غير موضعه (menaruh sesuatu bukan pada tempatnya); ia mencontohkannya dengan peribahasa tentang orang yang mirip ayahnya, yang artinya ia tidak menaruh kemiripan itu bukan pada tempatnya. Lane mencatat bahwa menurut sebagian besar ahli kamus, arti dasar الظُّلْم adalah menaruh sesuatu bukan pada tempatnya, dan memberi pula arti berbuat tidak adil, misalnya ظَلَمَهُ حَقَّهُ, yang ia terangkan sebagai merugikan atau merampas hak seseorang.',
			senseIndex: 1,
			sources: [L(155), verb('ظلم-1'), M468, w],
			confidence: 'high'
		},
		{
			id: 'zlm-zalima',
			lemma: 'ظَلِمَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'menjadi gelap (tentang malam)',
			link: 'Cabang asal pertama, kegelapan. Lane mencatat ظَلِمَ (dengan kasrah, seperti سَمِعَ) dan أَظْلَمَ untuk malam yang menjadi gelap. Data kata kerja Wiktionary mendaftarkannya sebagai kata kerja bentuk I berarti menjadi gelap, dengan maṣdar ظَلَم.',
			senseIndex: 0,
			sources: [L(158), verb('ظلم-2'), w],
			confidence: 'high'
		},
		{
			id: 'zlm-zallama',
			lemma: 'ظَلَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyatakan seseorang berbuat zalim; menisbatkan kezaliman kepada seseorang',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Dua arti pertama di sumber mengikuti arah itu: Lane mencatat ظَلَّمَهُ sebagai ia mengatakan bahwa orang itu zalim, atau menisbatkan kezaliman kepadanya, dan Wiktionary memberi arti serupa. Lane juga mencatat arti seorang hakim yang menuntutkan keadilan bagi seseorang dari orang yang menzaliminya dan menolongnya melawan orang itu; arti ini tidak mengikuti arah menyatakan dan arahnya tidak dipaksakan.',
			senseIndex: 1,
			sources: [L(156), w],
			confidence: 'high'
		},
		{
			id: 'zlm-azlama',
			lemma: 'أَظْلَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menjadi gelap; memasuki kegelapan; menggelapkan',
			link: 'Cabang asal pertama. Ibnu Fāris menulis وقد أظلم المكان إظلاما, tempat menjadi gelap. Lane mencatat أَظْلَمَ untuk malam yang menjadi gelap atau datang dengan kegelapannya, dan أَظْلَمُوا untuk orang yang memasuki kegelapan awal malam. Wiktionary mencatat menjadi gelap dan membuat gelap. Bentuk IV (أَفْعَلَ) pada umumnya menyatakan menjadikan sesuatu demikian atau memasuki suatu keadaan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber mengikuti arah itu.',
			senseIndex: 0,
			sources: [L(158), verb('أظلم-IV-1', true), M468, w],
			confidence: 'high'
		},
		{
			id: 'zlm-tazallama',
			lemma: 'تَظَلَّمَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengadukan kezaliman seseorang (kepada hakim); mengadu karena dizalimi',
			link: 'Lane mencatat تَظَلَّمَ مِنْهُ sebagai ia mengadukan kezaliman orang itu kepada hakim. Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber ini (mengadu karena dizalimi) tidak mengikuti arah umum itu dengan jelas, jadi arahnya tidak dipaksakan.',
			senseIndex: 1,
			sources: [L(159), verb('تظلم-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'zlm-tazalama',
			lemma: 'تَظَالَمَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling menzalimi; berlaku zalim satu sama lain',
			link: 'Lane mencatat تظالم القوم: orang-orang itu saling berlaku zalim, yang ia terangkan dengan ظَلَمَ بَعْضُهُمْ بَعْضًا. Wiktionary memberi arti serupa. Arti ini mengikuti arah umum bentuk VI (تَفَاعَلَ), yaitu perbuatan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris).',
			senseIndex: 1,
			sources: [L(160), w],
			confidence: 'high'
		},
		{
			id: 'zlm-zulm',
			lemma: 'ظُلْم',
			kind: 'masdar',
			pattern: 'فُعْل',
			glossId: 'kezaliman; ketidakadilan; perbuatan zalim',
			link: 'Data kata kerja Wiktionary mendaftarkan ظَلْم dan ظُلْم sebagai maṣdar ظَلَمَ. Lane menyebut ظُلْم sebagai kata benda biasa yang menggantikan maṣdar (maṣdar yang tepat menurutnya ظَلْم), dan secara umum berarti perbuatan zalim dan ketidakadilan. Ibnu Fāris menyebut ظلما dalam rumusan asal kedua: menaruh sesuatu bukan pada tempatnya dengan melampaui batas.',
			kindEvidence: verb('ظلم-1'),
			note: 'Lane juga memuat ظَلْم (dengan fatḥah) untuk kilau emas atau gigi, arti lain yang tidak dibahas di sini.',
			senseIndex: 1,
			sources: [L(155), L(164), verb('ظلم-1'), M468, w],
			confidence: 'high'
		},
		{
			id: 'zlm-mazlimah',
			lemma: 'مَظْلِمَة',
			kind: 'masdar',
			pattern: 'مَفْعِلَة',
			glossId: 'sesuatu yang dirampas dari seseorang secara zalim; hak yang diambil dengan zalim',
			link: 'Lane mencatat مَظْلِمَة (juga مَظْلَمَة) sebagai sesuatu yang dirampas dari seseorang, yaitu hak yang diambil secara zalim dan dituntut dari pelakunya; jamaknya مَظَالِم. Lane menyebutnya pula sebagai salah satu bentuk maṣdar ظَلَمَ atau kata benda biasa, dan data kata kerja Wiktionary mendaftarkannya di antara maṣdar. Ibnu Fāris menyebut الظلامة sebagai apa yang engkau tuntut dari مظلمتك pada pelaku zalim.',
			kindEvidence: verb('ظلم-1'),
			note: 'Arti yang dicatat adalah benda (hak yang dirampas dari seseorang), bukan perbuatan. Jenis maṣdar mengikuti data kata kerja Wiktionary; Lane menyebutnya maṣdar atau kata benda biasa (entri ظَلَمَ).',
			senseIndex: 1,
			sources: [L(185), L(155), verb('ظلم-1'), M469, w],
			confidence: 'high'
		},
		{
			id: 'zlm-izlam',
			lemma: 'إِظْلَام',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'menjadi gelapnya (sesuatu); masuknya kegelapan',
			link: 'Maṣdar أَظْلَمَ. Ibnu Fāris menulis وقد أظلم المكان إظلاما, dan data kata kerja Wiktionary mencatat إِظْلَام sebagai maṣdar أَظْلَمَ.',
			senseIndex: 0,
			sources: [M468, verb('أظلم-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'zlm-zulmah',
			lemma: 'ظُلْمَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'kegelapan',
			link: 'Ibnu Fāris menyebut الظلمة di asal pertama, jamaknya ظلمات. Lane mencatat ظُلْمَة sebagai kegelapan, lawan نُور, atau hilangnya cahaya. Lane juga mencatat pemakaian kiasan menurut al-Rāghib: untuk kebodohan, keyakinan banyak tuhan, dan pelanggaran, sebagaimana نُور dipakai untuk lawan-lawannya. Ia juga mengutip sebuah rujukan, bertanda A, yang mengatakan bahwa الظُّلْم adalah ظُلْمَة sebagaimana العَدْل adalah نُور.',
			note: 'Jenis dibiarkan belum ditentukan: pola فُعْلَة bisa maṣdar atau kata benda biasa, dan sumber tidak menetapkannya. Arti kiasan di atas dicatat menurut Lane; penjelasan keagamaannya menunggu tinjauan ustadz.',
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(168), M468, w],
			confidence: 'high'
		},
		{
			id: 'zlm-zulumat',
			lemma: 'ظُلُمَات',
			kind: 'belum-ditentukan',
			glossId: 'kegelapan-kegelapan (jamak ظُلْمَة)',
			link: 'Ibnu Fāris menulis والجمع ظلمات setelah menyebut الظلمة. Lane mencatat beberapa bentuk jamak ظُلْمَة, termasuk ظُلُمَات, dan memuat ظُلُمَاتُ البَحْرِ sebagai kiasan untuk kesulitan dan bencana di laut.',
			note: 'Jamak bukan salah satu jenis kata dalam daftar ini, jadi jenisnya dibiarkan belum ditentukan.',
			senseIndex: 0,
			sources: [L(168), M468],
			confidence: 'high'
		},
		{
			id: 'zlm-zalam',
			lemma: 'ظَلَام',
			kind: 'belum-ditentukan',
			pattern: 'فَعَال',
			glossId: 'kegelapan; awal malam',
			link: 'Ibnu Fāris menyebut الظلام sebagai nama kegelapan (اسم الظلمة). Lane mencatatnya sebagai kegelapan atau hilangnya cahaya, atau awal malam, dan menurut Sībawayh hanya dipakai sebagai keterangan waktu, misalnya أَتَيْتُهُ ظَلَامًا, saya mendatanginya pada malam hari.',
			note: 'Jenis dibiarkan belum ditentukan: pola فَعَال bisa maṣdar atau kata benda biasa, dan Ibnu Fāris hanya menyebutnya “nama” kegelapan. Lane juga mencatat ظِلَام (dengan kasrah) sebagai bentuk lain yang tidak dibahas di sini.',
			senseIndex: 0,
			sources: [L(172), L(168), M468, w],
			confidence: 'high'
		},
		{
			id: 'zlm-zalim',
			lemma: 'ظَالِم',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'orang yang berbuat zalim; yang menzalimi',
			link: 'Pelaku ظَلَمَ. Lane menyebutnya partisip aktif ظَلَمَ, yaitu yang bertindak tidak adil atau menzalimi; jamaknya ظَالِمُونَ dan ظَلَمَة. Ibnu Fāris memakainya dalam penjelasan الظلامة, apa yang dituntut dari pelaku zalim.',
			senseIndex: 1,
			sources: [L(182), verb('ظلم-1'), M469],
			confidence: 'high'
		},
		{
			id: 'zlm-mazlum',
			lemma: 'مَظْلُوم',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dizalimi; yang diperlakukan dengan zalim',
			link: 'Yang dikenai ظَلَمَ. Lane juga mencatat أَرْض مَظْلُومَة sebagai tanah yang digali di tempat yang tidak semestinya digali, dan Ibnu Fāris menyebut الأرض المظلومة sebagai tanah yang belum pernah digali lalu digali; ia menaruh arti ini di bawah asal kedua.',
			senseIndex: 1,
			sources: [L(188), verb('ظلم-1'), M469, w],
			confidence: 'high'
		},
		{
			id: 'zlm-muzlim',
			lemma: 'مُظْلِم',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'gelap; yang menjadi gelap',
			link: 'Pelaku أَظْلَمَ: yang menjadi gelap. Lane mencatat pemakaian kiasan, misalnya rambut yang sangat hitam, tumbuhan yang sangat hijau hingga kehitaman, hari yang penuh keburukan, dan urusan yang tidak diketahui cara memulainya.',
			senseIndex: 0,
			sources: [L(184), verb('أظلم-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'zlm-zallam',
			lemma: 'ظَلَّام',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'sangat zalim; sering berbuat zalim',
			link: 'فَعَّال pada umumnya sifat yang kuat atau berulang (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane menerangkan ظَلَّام sebagai orang yang berbuat zalim banyak atau sering, sama dengan كَثِيرُ الظُّلْمِ. Lane dan Ibnu Fāris sama-sama memuat ظَلَّامُونَ لِلْجُزُرِ dari sebuah bait, yang Lane artikan sebagai orang yang sering menyembelih unta tanpa sakit.',
			senseIndex: 1,
			sources: [L(179), M469, w],
			confidence: 'high'
		},
		{
			id: 'zlm-zalum',
			lemma: 'ظَلُوم',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'sangat zalim; suka berbuat zalim',
			link: 'فَعُول pada umumnya sifat yang kuat atau berulang (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane merujuk ظَلُوم ke ظَلَّام, dan menambahkan dalam kurung siku bahwa walau beberapa kamus menyebutnya bersama ظَالِم seakan-akan sama artinya, ia adalah sifat yang bermakna sangat. Jenis dipilih dari keterangan itu, karena pola فَعُول bisa juga maṣdar atau jenis lain.',
			kindEvidence: L(179),
			senseIndex: 1,
			sources: [L(179), L(175), w],
			confidence: 'high'
		},
		{
			id: 'zlm-zulamah',
			lemma: 'ظُلَامَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَالَة',
			glossId:
				'sesuatu yang dirampas dari seseorang secara zalim; hak yang dituntut dari pelaku zalim',
			link: 'Lane mencatat ظُلَامَة sebagai sinonim مَظْلِمَة: sesuatu yang dirampas dari seseorang. Ibnu Fāris menyebut الظلامة sebagai apa yang engkau tuntut dari مظلمتك pada pelaku zalim.',
			note: 'Jenis dibiarkan belum ditentukan: pola فُعَالَة bisa maṣdar atau kata benda biasa, dan sumber tidak menetapkannya.',
			senseIndex: 1,
			sources: [L(185), L(177), M469, w],
			confidence: 'high'
		},
		{
			id: 'zlm-izzalama',
			lemma: 'اِظَّلَمَ',
			kind: 'fiil',
			verbForm: 8,
			glossId: 'menanggung kezaliman; mau dizalimi',
			link: 'Lane mencatat اِظَّلَمَ (juga اِظْطَلَمَ dan اِطَّلَمَ) sebagai menanggung kezaliman meski sulit, atau menanggungnya dengan rela padahal mampu melawan. Ibnu Fāris menulis ظلمت فلانا فاظلم وانظلم, إذا احتمل الظلم. Data kata kerja Wiktionary memberi arti menderita kezaliman.',
			note: 'Wazan tidak dicantumkan: pada اِظَّلَمَ huruf ت pola bentuk VIII melebur ke huruf ظ akar, sehingga wazan tidak tampak langsung pada lema. Lane menyebut pola اِفْتَعَلَ (bentuk VIII), dan jenis fi‘il dipilih dari keterangan itu.',
			kindEvidence: L(162),
			senseIndex: 1,
			sources: [L(162), verb('اظلم-VIII-1', true), M469, w],
			confidence: 'high'
		},
		{
			id: 'zlm-azlam',
			lemma: 'أَظْلَم',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih zalim; paling zalim',
			link: 'Bentuk perbandingan. Lane mencatat أَظْلَمُ sebagai lebih atau paling zalim dalam perbuatan, dengan ucapan orang Arab badui أَظْلَمِي وَأَظْلَمُكَ dan ungkapan لَهُوَ أَظْلَمُ مِنْ حَيَّةٍ, lebih zalim daripada ular, yang menurut Lane (dari Fr dan T) karena ular mendatangi lubang yang tidak ia gali lalu menempatinya.',
			kindEvidence: L(183),
			senseIndex: 1,
			sources: [L(183)],
			confidence: 'medium'
		}
	]
};
