import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('drs', 'درس');
const L = (entry: number) => lane('ud0', entry);

/** د ر س: bekas yang kabur dan terhapus; dari situ jalan yang tak tampak, kain usang, dan membaca berulang-ulang (belajar). */
export const drs: RootFamily = {
	root: 'درس',
	slug: 'drs',
	core: {
		short: 'Bekas yang kabur dan terhapus; dari situ jalan yang diinjak, kain usang, dan belajar.',
		id: 'Ibnu Fāris menyebut akar د ر س sebagai satu asal yang menunjukkan خفاء (tersembunyi), خفض (merendah), dan عفاء (hilang bekasnya). Contohnya الدَّرْس, jalan yang tidak tampak, dan دَرَسَ الْمَنْزِلُ, rumah yang bekasnya hilang. Ia menyambungkan kain usang (الدَّرِيس) ke asal yang sama. Menurutnya, mengirik gandum dipahami sebagai gandum yang diletakkan di bawah kaki, seperti jalan yang terinjak. Untuk دَرَسْتُ الْقُرْآنَ ia menjelaskan bahwa pembaca menelusuri kembali apa yang pernah dibacanya, seperti orang menelusuri jalan. Lane membawa pola yang serupa: دَرَسَ berarti terhapus, kain menjadi usang, mengirik gandum, dan “membaca berulang-ulang”, yang ditandainya sebagai pemakaian kiasan. Wiktionary memberi tiga garis makna: terhapus, mengirik, dan belajar. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خَفَاءٌ وَخَفْضٌ وَعَفَاءٌ',
		quotes: [
			maqayis(2, 267, 'درس', 'الدال والراء والسين أصل واحد يدل على خفاء وخفض وعفاء.'),
			maqayis(2, 268, 'درس', 'ومن الباب درست القرآن وغيره.'),
			laneQuote('ud0', 535, 'became effaced, erased, rased, or obliterated'),
			wiktQuote('drs', 'درس', 'forms words related to obliteration')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'drs-darasa',
			lemma: 'دَرَسَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menjadi terhapus bekasnya; mengirik (gandum); membaca berulang-ulang; mempelajari',
			link: 'Menurut Lane, arti pertamanya adalah bekas atau rumah yang terhapus. Dari situ kain menjadi usang, gandum diinjak (dikirik), dan buku dibaca berulang-ulang. Ibnu Fāris menyambungkan belajar pada penelusuran ulang apa yang pernah dibaca, seperti menelusuri jalan.',
			sources: [L(535), verb('درس-1'), maqayisRef(2, 268, 'درس'), w],
			confidence: 'high'
		},
		{
			id: 'drs-darrasa',
			lemma: 'دَرَّسَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengajar; membuat orang membaca berulang-ulang',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat orang lain melakukan perbuatan. Lane mencatat arti membuat orang lain membaca atau mempelajari, yaitu mengajarnya, dan menandainya sebagai pemakaian kiasan.',
			sources: [L(536), verb('درس-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'drs-darasa-iii',
			lemma: 'دَارَسَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'belajar bersama seseorang; saling membaca dan mengkaji',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan yang saling dilakukan dengan orang lain. Lane mencatat arti membaca atau mempelajari bersama orang lain, masing-masing mengajar yang lain.',
			sources: [L(537), verb('دارس-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'drs-dars',
			lemma: 'دَرْس',
			kind: 'masdar',
			pattern: 'فَعْل',
			verbForm: 1,
			glossId: 'belajar; pelajaran',
			link: 'Lane mencatatnya sebagai maṣdar دَرَسَ dalam arti membaca berulang-ulang, dan menyebut dalam tanda kurung “kuliah, pelajaran” dengan jamak دُرُوس. Wiktionary mendaftarnya sebagai maṣdar kata kerja ini.',
			kindEvidence: L(535),
			sources: [L(535), L(542), verb('درس-1'), w],
			confidence: 'high'
		},
		{
			id: 'drs-dars-path',
			lemma: 'دَرْس',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'jalan yang tidak tampak',
			link: 'Ibnu Fāris memulai penjelasan akar ini dari الدَّرْس, jalan yang tidak tampak. Lane menambahkan bahwa jalan itu seolah-olah bekasnya sudah terhapus.',
			kindEvidence: L(542),
			note: 'Lema yang sama dengan maṣdar “belajar” di atas, tetapi arti dan penjelasan sumbernya berbeda.',
			sources: [L(542), maqayisRef(2, 267, 'درس')],
			confidence: 'medium'
		},
		{
			id: 'drs-dirasah',
			lemma: 'دِرَاسَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			verbForm: 1,
			glossId: 'belajar; kajian',
			link: 'Lane mencatatnya sebagai salah satu maṣdar دَرَسَ dalam arti membaca berulang-ulang dan mempelajari.',
			kindEvidence: L(535),
			sources: [L(535), verb('درس-1')],
			confidence: 'high'
		},
		{
			id: 'drs-durus',
			lemma: 'دُرُوس',
			kind: 'masdar',
			pattern: 'فُعُول',
			verbForm: 1,
			glossId: 'terhapusnya bekas; hilangnya jejak',
			link: 'Lane mencatat دُرُوس sebagai maṣdar دَرَسَ dalam arti bekas yang terhapus. Lane juga mencatat دُرُوس sebagai jamak دَرْس, “pelajaran-pelajaran”.',
			kindEvidence: L(535),
			note: 'Dalam pelajaran bahasa Arab, دُرُوس paling sering berarti “pelajaran-pelajaran” (jamak دَرْس).',
			sources: [L(535), L(542), verb('درس-2')],
			confidence: 'medium'
		},
		{
			id: 'drs-tadris',
			lemma: 'تَدْرِيس',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengajaran; mengajar',
			link: 'Maṣdar dari دَرَّسَ.',
			sources: [L(548), verb('درس-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'drs-mudarasah',
			lemma: 'مُدَارَسَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'belajar bersama; saling mengkaji',
			link: 'Maṣdar dari دَارَسَ. Lane menyebutnya untuk membaca atau mempelajari buku bersama orang lain.',
			sources: [L(537), verb('دارس-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'drs-daris',
			lemma: 'دَارِس',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId:
				'yang terhapus bekasnya (tentang rumah atau tempat tinggal); yang membaca atau mempelajari',
			link: 'Pelaku دَرَسَ. Dalam arti terhapus, Lane mencatat رَبْعٌ دَارِسٌ, rumah yang bekasnya makin terhapus. Dalam arti membaca, Ibnu Fāris memakai الدَّارِس untuk orang yang menelusuri kembali apa yang pernah dibacanya.',
			sources: [L(546), verb('درس-1'), maqayisRef(2, 268, 'درس')],
			confidence: 'high'
		},
		{
			id: 'drs-daris-thawb',
			lemma: 'دَرِيس',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'kain atau karpet yang tua dan usang',
			link: 'Ibnu Fāris menyambungkan kain usang (الدَّرِيس) ke asal yang sama dengan bekas yang terhapus. Lane mencatat دَرِيس sebagai salah satu nama kain tua dan usang, serta karpet yang usang, di samping دِرْس.',
			note: 'Pola فَعِيل ambigu dan sumber tidak menetapkan jenisnya, jadi jenis belum ditentukan.',
			sources: [L(543), L(545), maqayisRef(2, 267, 'درس')],
			confidence: 'medium'
		},
		{
			id: 'drs-tadarasa',
			lemma: 'تَدَارَسَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'membaca atau mempelajari bersama, saling mengajar',
			link: 'Bentuk VI (تَفَاعَلَ) umumnya menyatakan perbuatan yang saling dilakukan atau dilakukan bersama-sama. Lane mencatat تَدَارَسُوا الْكِتَابَ: mereka membaca atau mempelajari kitab bersama, saling mengajar.',
			sources: [L(540), w],
			confidence: 'medium'
		},
		{
			id: 'drs-madrus',
			lemma: 'مَدْرُوس',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dipelajari; yang terhapus bekasnya',
			link: 'Yang dikenai perbuatan دَرَسَ. Lane mencatat رَبْعٌ مَدْرُوسٌ, rumah yang bekasnya terhapus, dan طَرِيقٌ مَدْرُوسٌ, jalan yang banyak dilalui orang. Arti “yang dipelajari” berasal dari data kata kerja Wiktionary.',
			sources: [L(554), verb('درس-1')],
			confidence: 'medium'
		},
		{
			id: 'drs-mudarris',
			lemma: 'مُدَرِّس',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'pengajar; guru atau dosen pada madrasah',
			link: 'Pelaku دَرَّسَ. Lane mencatat arti orang yang banyak membaca berulang-ulang, dan dari situ pengajar pada sebuah مَدْرَسَة.',
			sources: [L(552), verb('درس-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'drs-madrasah',
			lemma: 'مَدْرَسَة',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَلَة',
			glossId: 'tempat membaca atau belajar; madrasah, perguruan',
			link: 'Lane mencatat arti tempat membaca atau belajar, tempat orang membaca dan mengkaji. Pola ini lazim untuk nama tempat.',
			kindEvidence: L(550),
			sources: [L(550), w],
			confidence: 'high'
		},
		{
			id: 'drs-dirs',
			lemma: 'دِرْس',
			kind: 'isim-jamid',
			pattern: 'فِعْل',
			glossId: 'bekas sesuatu yang terhapus; kain usang',
			link: 'Lane mencatat arti pertamanya sebagai sisa atau bekas sesuatu yang terhapus, lalu kain yang tua dan usang. Ibnu Fāris menyebut kain usang (الدَّرِيس) sebagai bagian dari asal yang sama.',
			kindEvidence: L(543),
			note: 'Lane menduga arti “kain usang” berasal dari kata sifat yang dipakai sebagai kata benda; jenis di sini mengikuti arti pertama (bekas sesuatu).',
			sources: [L(543), maqayisRef(2, 267, 'درس'), w],
			confidence: 'medium'
		}
	]
};
