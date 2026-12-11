import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const L = (entry: number) => lane('uv0', entry);
const M1 = maqayisRef(1, 393, 'ثوب');
const M2 = maqayisRef(1, 394, 'ثوب');
const M3 = maqayisRef(1, 395, 'ثوب');
const W = wikt('thwb', 'ثوب');
const NOTE_USTADZ =
	'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.';

/**
 * ث و ب: kembali. Dari situ tempat kembali, air yang kembali mengisi sumur, ganjaran sebagai sesuatu
 * yang dikembalikan, dan menurut Ibnu Fāris dan Lane mungkin juga pakaian (dikenakan berulang kali).
 * Akar lemah (huruf kedua و): wazan ditulis eksplisit.
 */
export const thwb: RootFamily = {
	root: 'ثوب',
	slug: 'thwb',
	core: {
		short:
			'Kembali: kembali ke tempat atau keadaan semula, dan dari situ tempat kembali, ganjaran, dan pakaian.',
		id: 'Ibnu Fāris menyebut akar ini sebagai qiyās yang sahih dari satu asal (قياس صحيح من أصل واحد), yaitu العود والرجوع, kembali dan pulang: ثاب يثوب إذا رجع, المثابة sebagai tempat tempat orang kembali, sumur yang airnya kembali mengisi, dan الثواب sebagai ganjaran, “perkara yang dikembalikan kepada pelakunya”. Tentang الثوب, pakaian yang dikenakan, ia menulis bahwa kata itu mungkin termasuk dalam qiyās ini karena dikenakan lalu dikenakan lagi dan dikembalikan kepadanya. Lane mencatat ثَابَ sebagai kembali, dan menduga ثَوْب disebut demikian karena pemakainya kembali kepadanya (atau ia kepada pemakainya) berulang kali. Halaman Appendix Wiktionary merangkum akar ini sebagai berkaitan dengan kembali. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْعَوْدُ وَالرُّجُوعُ',
		quotes: [
			maqayis(1, 393, 'ثوب', 'الثاء والواو والباء قياس صحيح من أصل واحد، وهو العود والرجوع'),
			maqayis(1, 393, 'ثوب', 'والمثابة: المكان يثوب إليه الناس'),
			laneQuote('uv0', 550, 'He, or it, (a thing, M,) returned'),
			wiktQuote('thwb', 'ثوب', 'related to return')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'thwb-thaba',
			lemma: 'ثَابَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'kembali; pulang; kembali ke keadaan semula',
			link: 'Kata kerja dasar akar ini. Lane mencatat ثَابَ (مضارع يَثُوبُ) sebagai “ia kembali”, termasuk kembali setelah pergi; secara kiasan juga kembali kepada ketaatan, kembali sehat atau gemuk setelah kurus, dan air sumur yang kembali. Ibnu Fāris menulis ثاب يثوب إذا رجع.',
			sources: [L(550), verb('ثاب-1'), M1, W],
			confidence: 'high'
		},
		{
			id: 'thwb-thawb-kembali',
			lemma: 'ثَوْب',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'kembalinya; perbuatan kembali',
			link: 'Maṣdar ثَابَ. Lane menulis inf. n. ثَوْبٌ (juga ثَوَبَانٌ dan ثُؤُوبٌ) untuk ثَابَ, dan data kata kerja Wiktionary mencatat ثَوْب dan ثَوَبَان sebagai maṣdar.',
			note: 'Kata ثَوْب yang sama juga berarti pakaian (lihat thwb-thawb-pakaian); arti “kembali” hanya berlaku sebagai maṣdar ثَابَ.',
			kindEvidence: L(550),
			sources: [L(550), verb('ثاب-1'), W],
			confidence: 'high'
		},
		{
			id: 'thwb-thawaban',
			lemma: 'ثَوَبَان',
			kind: 'masdar',
			pattern: 'فَعَلَان',
			glossId: 'kembalinya; berulang kembali',
			link: 'Maṣdar ثَابَ. Lane menyebut ثَوَبَانٌ sebagai salah satu inf. n. ثَابَ (rujukan Ṣiḥāḥ), dan data kata kerja Wiktionary memuatnya sebagai maṣdar. Lane memakai ثَوَبَان juga untuk tubuh yang kembali gemuk setelah kurus.',
			kindEvidence: L(550),
			sources: [L(550), verb('ثاب-1')],
			confidence: 'high'
		},
		{
			id: 'thwb-thaib',
			lemma: 'ثَائِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang kembali; (sumur) yang airnya kembali mengisi',
			link: 'Pelaku ثَابَ menurut data kata kerja Wiktionary. Lane memakainya dalam بِئْرٌ لَهَا ثَائِبٌ, “sumur yang airnya kembali mengisi setelah ditimba”, sebagai kiasan.',
			sources: [verb('ثاب-1'), L(567)],
			confidence: 'medium'
		},
		{
			id: 'thwb-thawwaba',
			lemma: 'ثَوَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'kembali; menyeru berulang kali',
			link: 'Lane menyebut ثوّب (inf. n. تَثْوِيبٌ) sebagai ragam ثَابَ, “ia kembali”, dengan contoh ثوّب بَعْدَ خَصَاصَةٍ, “ia kembali kaya setelah miskin”. Lane juga mencatat arti menyeru berulang kali. Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu terjadi atau mengulang (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti “menyeru berulang kali” sejalan dengan arah mengulang.',
			note: 'Lane mengaitkan تَثْوِيب dengan seruan dalam azan; hal keagamaan itu tidak dibahas di sini.',
			sources: [L(550), L(551), W],
			confidence: 'high'
		},
		{
			id: 'thwb-athaba',
			lemma: 'أَثَابَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberi ganjaran; membalas (kebaikan atau keburukan)',
			link: 'Lane mencatat اثابهُ ٱللّٰهُ sebagai “Allah membalasnya”, untuk kebaikan dan keburukan, dan اثاب sebagai mengembalikan keadaan tubuh. Data kata kerja Wiktionary memberi arti memberi ganjaran. Bentuk IV (أَفْعَلَ) pada umumnya menyatakan membuat atau menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti “mengembalikan (balasan)” sejalan.',
			awaitsUstadz: true,
			note: NOTE_USTADZ,
			sources: [L(553), verb('أثاب-IV-1', true), W],
			confidence: 'high'
		},
		{
			id: 'thwb-ithabah',
			lemma: 'إِثَابَة',
			kind: 'masdar',
			verbForm: 4,
			glossId: 'pemberian ganjaran; pembalasan',
			link: 'Maṣdar أَثَابَ. Lane menulis inf. n. إِثَابَةٌ untuk اثابهُ ٱللّٰهُ, dan data kata kerja Wiktionary memuatnya sebagai maṣdar bentuk IV.',
			awaitsUstadz: true,
			note: NOTE_USTADZ,
			kindEvidence: L(553),
			sources: [L(553), verb('أثاب-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'thwb-thawab',
			lemma: 'ثَوَاب',
			kind: 'belum-ditentukan',
			pattern: 'فَعَال',
			glossId: 'ganjaran; balasan',
			link: 'Ibnu Fāris menulis والثواب من الأجر والجزاء أمر يثاب إليه, “ganjaran dan balasan, perkara yang dikembalikan kepada pelakunya”. Lane mencatat ثَوَابٌ sebagai balasan atas ketaatan, atau balasan secara mutlak untuk kebaikan dan keburukan, dan juga sebagai madu atau lebah.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' Jenis tidak ditetapkan oleh sumber.',
			sources: [L(561), M2, W],
			confidence: 'high'
		},
		{
			id: 'thwb-mathubah',
			lemma: 'مَثُوبَة',
			kind: 'belum-ditentukan',
			glossId: 'ganjaran; balasan',
			link: 'Lane menyebut مَثُوبَةٌ sebagai salah satu sinonim ثَوَابٌ, dengan arti balasan atau ganjaran.',
			awaitsUstadz: true,
			note: NOTE_USTADZ + ' Pola مَفْعُلَة tidak dikenal pengklasifikasi; jenis tidak ditetapkan.',
			sources: [L(561), L(570)],
			confidence: 'medium'
		},
		{
			id: 'thwb-mathabah',
			lemma: 'مَثَابَة',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَلَة',
			glossId: 'tempat yang selalu didatangi kembali; tempat berkumpul',
			link: 'Ibnu Fāris menulis والمثابة: المكان يثوب إليه الناس, “tempat orang kembali kepadanya”. Lane mencatat مَثَابَةٌ sebagai tempat yang orang datangi kembali berulang kali, dan juga tempat berkumpul.',
			kindEvidence: L(569),
			sources: [L(569), M1, W],
			confidence: 'high'
		},
		{
			id: 'thwb-mathab',
			lemma: 'مَثَاب',
			kind: 'belum-ditentukan',
			pattern: 'مَفْعَل',
			glossId: 'tempat air kembali mengisi (di sumur); tempat kembali',
			link: 'Lane menyamakan مَثَابٌ dengan مَثَابَة, dan menyebutnya juga tempat air kembali mengisi sumur setelah ditimba. Ibnu Fāris menulis bahwa المثابة juga tempat penimba berdiri di mulut sumur. Halaman Appendix Wiktionary memberi arti “tempat menimba air”.',
			note: 'Arti “tempat penimba berdiri” bersumber Ibnu Fāris (untuk مثابة); jenis tidak ditetapkan.',
			sources: [L(568), M1, W],
			confidence: 'medium'
		},
		{
			id: 'thwb-thubah',
			lemma: 'ثُبَة',
			kind: 'belum-ditentukan',
			glossId: 'tempat air berkumpul di lembah atau tanah rendah',
			link: 'Lane mencatat ثُبَةٌ sebagai tempat air berkumpul di lembah atau tanah rendah, “disebut demikian karena air kembali ke sana”, dan juga bagian tengah palung air tempat air kembali bila sudah dikosongkan. Halaman Appendix Wiktionary mencantumkannya dengan arti yang sama.',
			note: 'Pola فُعَلَة tidak dikenal pengklasifikasi; jenis tidak ditetapkan.',
			sources: [L(559), W],
			confidence: 'medium'
		},
		{
			id: 'thwb-thawb-pakaian',
			lemma: 'ثَوْب',
			kind: 'isim-jamid',
			glossId: 'pakaian; sehelai kain',
			link: 'Lane mencatat ثَوْبٌ sebagai pakaian (sehelai kain yang dikenakan), jamaknya ثِيَابٌ dan أَثْوَابٌ, dan menduga disebut demikian karena pemakainya kembali kepadanya, atau ia kepada pemakainya, berulang kali. Ibnu Fāris menulis bahwa الثوب الملبوس mungkin dari qiyās yang sama, karena dikenakan lalu dikenakan lagi.',
			note: 'Hubungan makna ini berupa dugaan Lane dan Ibnu Fāris (محتمل, “mungkin”); keduanya tidak menyatakannya pasti. Wiktionary mengartikan ثَوْب sebagai “vestment”.',
			kindEvidence: L(557),
			sources: [L(557), M3, W],
			confidence: 'medium'
		},
		{
			id: 'thwb-thawwab',
			lemma: 'ثَوَّاب',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'penjual pakaian; (juga) yang banyak kembali kepada Allah',
			link: 'Lane mencatat ثَوَّابٌ sebagai penjual pakaian atau kain (rujukan Abū Zayd, Tahdhīb), dan sebagai sama dengan تَوَّاب, yang banyak kembali dari maksiat kepada ketaatan. Pola فَعَّال pada umumnya menyatakan yang banyak melakukan atau menjadikan perbuatan itu pekerjaannya (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); kedua arti di Lane sejalan.',
			awaitsUstadz: true,
			note: 'Penjelasan keagamaan menunggu tinjauan ustadz; yang dijelaskan hanya arti bahasa.',
			kindEvidence: L(566),
			sources: [L(566), W],
			confidence: 'high'
		},
		{
			id: 'thwb-istathaba',
			lemma: 'اِسْتَثَابَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'mengambil kembali (harta yang hilang); meminta kembali',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat استثاب مَالًا sebagai “ia mengambil kembali hartanya” dan menyamakannya dengan اِسْتَرْجَعَهُ, “ia meminta atau menuntut kembalinya”; artinya dekat dengan arah meminta.',
			sources: [L(556), W],
			confidence: 'high'
		}
	]
};
