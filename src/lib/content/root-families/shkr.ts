import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('shkr', 'شكر');
const L = (entry: number) => lane('u$0', entry);

/** ش ك ر: berterima kasih. Ibnu Fāris memisahkan empat asal yang berjauhan. */
export const shkr: RootFamily = {
	root: 'شكر',
	slug: 'shkr',
	core: {
		short:
			'Memuji kebaikan seseorang, yaitu berterima kasih. Akar ini punya beberapa asal yang terpisah.',
		id: 'Ibnu Fāris menyatakan akar ش ك ر punya empat asal yang berjauhan maknanya (أصول أربعة متباينة بعيدة القياس). Asal pertama adalah الشكر, yaitu pujian kepada seseorang atas kebaikan yang ia berikan. Asal kedua adalah penuh dan melimpah, seperti ambing yang penuh. Asal ketiga adalah tunas pohon. Asal keempat tidak ditampilkan di sini. Karena asalnya berjauhan, kata-kata di bawah diberi nomor asal. Menurut Ibnu Fāris, “penuh” dan “tunas” tidak diturunkan dari “berterima kasih”; Lane menandai keduanya sebagai pemakaian kiasan. Wiktionary hanya menyebut akar ini sebagai “membentuk kata terkait rasa syukur”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الثَّنَاء عَلَى الْإِنْسَانِ بِمَعْرُوفٍ',
		senses: ['berterima kasih, memuji kebaikan', 'penuh dan melimpah', 'tunas pohon'],
		quotes: [
			maqayis(
				3,
				207,
				'شكر',
				'الشين والكاف والراء أصول أربعة متباينة بعيدة القياس. فالأول: الشكر: الثناء على الإنسان بمعروف يوليكه.'
			),
			laneQuote('u$0', 1424, 'an intensive epithet'),
			wiktQuote('shkr', 'شكر', 'forms words related to gratitude')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'shkr-shakara',
			lemma: 'شَكَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berterima kasih; memuji atas kebaikan',
			link: 'Memuji seseorang atas kebaikan yang ia berikan, sesuai asal pertama.',
			senseIndex: 0,
			sources: [L(1411), verb('شكر-1'), maqayisRef(3, 207, 'شكر'), w],
			confidence: 'high'
		},
		{
			id: 'shkr-shaakara',
			lemma: 'شَاكَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'menunjukkan rasa terima kasih kepada seseorang',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap orang lain. Lane: “I showed him that I was thankful”.',
			senseIndex: 0,
			sources: [L(1412), w],
			confidence: 'medium'
		},
		{
			id: 'shkr-tashakkara',
			lemma: 'تَشَكَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berterima kasih; tampak berterima kasih',
			link: 'Bentuk V (تَفَعَّلَ). Lane merujukkannya ke arti شَكَرَ dan menambahkan arti “menampakkan rasa terima kasih”.',
			senseIndex: 0,
			sources: [L(1414), w],
			confidence: 'medium'
		},
		{
			id: 'shkr-shukr',
			lemma: 'شُكْر',
			kind: 'masdar',
			pattern: 'فُعْل',
			glossId: 'terima kasih; rasa syukur',
			link: 'Kata benda dari شَكَرَ. Lane menyebutnya maṣdar yang dapat juga dipakai sebagai kata benda biasa.',
			kindEvidence: L(1417),
			senseIndex: 0,
			sources: [L(1417), verb('شكر-1'), w],
			confidence: 'high'
		},
		{
			id: 'shkr-shukran',
			lemma: 'شُكْرَان',
			kind: 'masdar',
			pattern: 'فُعْلَان',
			glossId: 'terima kasih; rasa syukur',
			link: 'Maṣdar lain dari شَكَرَ, sama artinya dengan شُكْر.',
			kindEvidence: L(1411),
			senseIndex: 0,
			sources: [L(1411), verb('شكر-1')],
			confidence: 'high'
		},
		{
			id: 'shkr-shakir',
			lemma: 'شَاكِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang berterima kasih; yang bersyukur',
			link: 'Pelaku perbuatan شَكَرَ.',
			senseIndex: 0,
			sources: [verb('شكر-1'), w],
			confidence: 'medium'
		},
		{
			id: 'shkr-mashkur',
			lemma: 'مَشْكُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang diberi terima kasih; yang disyukuri',
			link: 'Yang dikenai perbuatan شَكَرَ.',
			senseIndex: 0,
			sources: [verb('شكر-1')],
			confidence: 'medium'
		},
		{
			id: 'shkr-shakur',
			lemma: 'شَكُور',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'sangat bersyukur',
			link: 'Lane menyebutnya sifat intensif yang berarti banyak bersyukur, dan juga yang sungguh-sungguh bersyukur kepada Tuhannya dengan ketaatan. Lane juga mencatat pemakaiannya sebagai nama Allah; penjelasannya menunggu tinjauan ustadz.',
			kindEvidence: L(1424),
			senseIndex: 0,
			register: 'qurani',
			awaitsUstadz: true,
			sources: [L(1424)],
			confidence: 'high'
		},
		{
			id: 'shkr-ashkar',
			lemma: 'أَشْكَر',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih bersyukur; paling bersyukur',
			link: 'Bentuk perbandingan dari makna “bersyukur”.',
			kindEvidence: L(1431),
			senseIndex: 0,
			sources: [L(1431)],
			confidence: 'high'
		},
		{
			id: 'shkr-shukrah',
			lemma: 'شُكْرَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'kepenuhan ambing (unta)',
			link: 'Menurut Ibnu Fāris, kata ini termasuk asal kedua (penuh dan melimpah), terpisah dari “berterima kasih”. Lane mencatatnya sebagai kata benda dari أَشْكَرَ القَوْمُ. Lane menandainya sebagai pemakaian kiasan.',
			senseIndex: 1,
			sources: [L(1419), maqayisRef(3, 208, 'شكر')],
			confidence: 'medium'
		},
		{
			id: 'shkr-shakir-shoot',
			lemma: 'شَكِير',
			kind: 'isim-jamid',
			pattern: 'فَعِيل',
			glossId: 'tunas yang tumbuh di sekitar pangkal pohon',
			link: 'Menurut Ibnu Fāris, kata ini asal ketiga yang berdiri sendiri. Lane: “the shoots that grow around a tree”, ditandai sebagai pemakaian kiasan.',
			kindEvidence: L(1425),
			senseIndex: 2,
			sources: [L(1425), maqayisRef(3, 208, 'شكر')],
			confidence: 'medium'
		}
	]
};
