import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('u_S0', entry);
const M = (page: number) => maqayisRef(3, page, 'صلو', 'صلى');

/**
 * ص ل و: doa dan ibadah; Ibnu Fāris memuat satu asal lagi di bawah judul صلى, yaitu api dan panas.
 * Akar lemah (huruf ketiga و): pola ditulis eksplisit, tidak dibaca dari lema. Tidak ada halaman
 * Appendix Wiktionary: sumbernya Lane, Maqāyīs (judul صلى, yang memuat dua asal), data kata kerja
 * Wiktionary, dan entri lema Wiktionary.
 */
export const slw: RootFamily = {
	root: 'صلو',
	slug: 'slw',
	core: {
		short:
			'Doa dan ibadah. Ibnu Fāris menyebut satu asal lagi di bawah judul yang sama, yaitu api dan panas.',
		id: 'Ibnu Fāris menyebut dua asal (أصلان) untuk judul ص ل (حرف معتل), yang ia tulis صلى. Asal pertama adalah النار وما أشبهها من الحمى, api dan yang menyerupainya, yaitu panas: contohnya صليت العود بالنار, الصلى, dan اصطليت. Asal kedua adalah جنس من العبادة: الصلاة, yang ia jelaskan sebagai الدعاء (doa). Ia mengutip sabda “bila salah seorang kalian diundang makan ... dan ia sedang berpuasa maka hendaklah ia berdoa (فليصل)” dan menafsirkannya sebagai berdoa untuk mereka dengan kebaikan dan berkah. Ia juga menyebut الصلاة yang dibawa syariat, yaitu rukuk, sujud, dan batas-batas shalat, dan menyebut bahwa dari Allah الصلاة adalah rahmat. Lane memuat akar ص ل و dengan arti pertama memukul bagian punggung yang disebut صَلًا, lalu صَلَّى sebagai berdoa dan memohon, lalu kuda yang menyusul tepat di belakang yang terdepan karena kepalanya berada dekat صَلًا kuda terdepan itu. Wiktionary memisahkan dua akar pada entri صلى: ص ل و (berdoa, memohon) dan ص ل ي (memanggang, memanaskan, membakar). Maka cabang diberi nomor asal: api dan panas, doa dan ibadah, dan bagian punggung dan pangkal ekor (صَلًا). Akar ص ل و adalah akar lemah (و di akhir), sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Kata bacaan dan istilah ibadah dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الصَّلَاةُ وَهِيَ الدُّعَاءُ',
		senses: ['api dan panas', 'doa dan ibadah', 'bagian punggung dan pangkal ekor (menurut Lane)'],
		quotes: [
			maqayis(
				3,
				300,
				'صلو',
				'الصاد واللام والحرف المعتل أصلان: أحدهما النار وما أشبهها من الحمى',
				'صلى'
			),
			maqayis(3, 300, 'صلو', 'وأما الثاني: فالصلاة وهي الدعاء.', 'صلى'),
			laneQuote('u_S0', 1288, 'He prayed, supplicated, or petitioned')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary', 'wiktionary-roots'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'slw-salla',
			lemma: 'صَلَّى',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'berdoa; memohon; melakukan shalat; mendoakan (صَلَّى عَلَى)',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber (berdoa, memohon) tidak jelas mengikuti arah itu. Lane mencatat صَلَّى sebagai “ia berdoa, memohon”, dan khususnya melakukan shalat; صَلَّى عَلَى فُلَانٍ sebagai mendoakannya dan memujinya. Ibnu Fāris menulis bahwa الصلاة adalah الدعاء, dan menafsirkan فَلْيُصَلِّ pada hadis sebagai “hendaklah ia mendoakan mereka dengan kebaikan dan berkah”.',
			note: 'Wiktionary menyebut صَلَّى sebagai turunan dari صَلَاة, sedangkan Lane menyebut صَلَاة sebagai maṣdar semu صَلَّى. Sumber berbeda; urutan itu tidak diputuskan di sini. Arti ibadah dijelaskan secara bahasa saja.',
			senseIndex: 1,
			awaitsUstadz: true,
			sources: [L(1288), verb('صلى-II-1', true), wiktLemma('slw', 'صلى'), M(300)],
			confidence: 'high'
		},
		{
			id: 'slw-salah',
			lemma: 'صَلَاة',
			kind: 'masdar',
			pattern: 'فَعَلَة',
			glossId: 'doa; permohonan; dalam istilah syariat: ibadah shalat',
			link: 'Lane mencatat صَلَاة sebagai maṣdar semu صَلَّى, dengan arti pertama doa dan permohonan, lalu cara ibadah tertentu yang memuat rukuk dan sujud, karena ibadah itu memuat doa. Ibnu Fāris menulis الصلاة وهي الدعاء, lalu mencatat bahwa syariat memaknainya sebagai rukuk, sujud, dan batas-batas shalat, dan bahwa dari Allah artinya rahmat. Wiktionary memberi arti doa, shalat, permohonan, dan karunia atau pertolongan yang dilimpahkan.',
			note: 'Lane menyebut wazan asalnya صَلَوَة (فَعَلَة), atau menurut sebagian فَعْلَة. Arti keagamaannya dijelaskan secara bahasa saja.',
			kindEvidence: L(1291),
			senseIndex: 1,
			awaitsUstadz: true,
			sources: [L(1291), wiktLemma('slw', 'صلاة'), verb('صلى-II-1', true), M(300), M(301)],
			confidence: 'high'
		},
		{
			id: 'slw-salawat',
			lemma: 'صَلَوَات',
			kind: 'belum-ditentukan',
			glossId: 'jamak صَلَاة: doa dan shalat; rumah ibadah',
			link: 'Lane mencatat صَلَوَات sebagai salah satu صَلَوَات yang ditetapkan syariat, dan pada ayat dalam surah 22 sebagai rumah ibadah orang Yahudi. Wiktionary mencatat jamak صَلَوَات dengan arti doa, shalawat, karunia yang dilimpahkan, dan rumah ibadah.',
			note: 'Lane juga mencatat صَلَوَات sebagai jamak صَلًا (bagian punggung dan pangkal ekor). Di sini kata ini dibaca sebagai jamak صَلَاة. Ayat rumah ibadah itu Qur’an 22:40 menurut penomoran standar mushaf, sama dengan Wiktionary; Lane menulis “xxii. 41”, penomorannya sendiri. Penjelasan hanya arti bahasa.',
			senseIndex: 1,
			awaitsUstadz: true,
			sources: [L(1291), L(1290), wiktLemma('slw', 'صلاة')],
			confidence: 'medium'
		},
		{
			id: 'slw-musalla',
			lemma: 'مُصَلًّى',
			kind: 'isim-makan-zaman',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'tempat shalat atau berdoa; hamparan tempat shalat',
			link: 'مُفَعَّل di sini nama tempat. Lane mencatat مُصَلًّى sebagai tempat الصَّلَاة (Mgh, Msb, K), atau tempat doa mana pun (Mgh). Kata “khususnya” sebelum arti tempat shalat hari raya ada dalam kurung siku Lane, yaitu tambahan Lane sendiri; arti tempat shalat hari raya itu dan arti hamparan tempat shalat dicatat Lane dari MA tanpa kurung siku. Wiktionary mencatatnya sebagai isim makān dari صَلَّى.',
			kindEvidence: L(1293),
			senseIndex: 1,
			awaitsUstadz: true,
			sources: [L(1293), wiktLemma('slw', 'مصلى'), verb('صلى-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'slw-musalli',
			lemma: 'مُصَلٍّ',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'orang yang berdoa atau melakukan shalat',
			link: 'Pelaku صَلَّى. Lane mencatat مُصَلٍّ sebagai siapa pun yang berdoa, dan khususnya yang melakukan shalat yang ditetapkan syariat. Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il bentuk II. Keterangan “dalam cara apa pun” dan “khususnya shalat yang ditetapkan syariat” ada dalam kurung siku, yaitu tambahan Lane sendiri.',
			senseIndex: 1,
			awaitsUstadz: true,
			sources: [L(1294), verb('صلى-II-1', true), wiktLemma('slw', 'صلى')],
			confidence: 'high'
		},
		{
			id: 'slw-musalli-kuda',
			lemma: 'مُصَلٍّ',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: '(kuda) yang menyusul tepat di belakang yang terdepan dalam lomba',
			link: 'Lane mencatat المُصَلِّي untuk kuda: yang menyusul sesudah kuda terdepan, karena kepalanya dekat صَلًا kuda terdepan (bagian punggung dan pangkal ekor; lihat cabang صَلًا). Lane mencatat pula صَلَّى untuk kuda dengan arti menyusul di belakang yang terdepan.',
			note: 'Ini arti yang berbeda dari مُصَلٍّ di atas; keduanya tertulis dalam satu entri Lane.',
			senseIndex: 2,
			sources: [L(1294), L(1288)],
			confidence: 'medium'
		},
		{
			id: 'slw-sala',
			lemma: 'صَلًا',
			kind: 'belum-ditentukan',
			glossId: 'bagian tengah punggung; bagian kiri dan kanan pangkal ekor',
			link: 'Lane mencatat صَلًا sebagai bagian tengah punggung manusia dan hewan berkaki empat, atau bagian kiri dan kanan pangkal ekor, dengan dua sisinya disebut صَلَوَانِ. Lane juga mencatat kata kerja صَلَوْتُهُ, “aku memukul bagian punggung yang disebut صَلًا”. Bagian ini dipakai Lane untuk menerangkan المُصَلِّي pada kuda.',
			note: 'Jenis kata tidak ditetapkan sumber. Lane menyebut jamaknya صَلَوَات dan أَصْلَاء.',
			senseIndex: 2,
			sources: [L(1290), L(1287)],
			confidence: 'medium'
		},
		{
			id: 'slw-tashliyah',
			lemma: 'تَصْلِيَة',
			kind: 'masdar',
			glossId: 'penyusulan (kuda) tepat di belakang yang terdepan; pemanasan',
			link: 'Lane mencatat تَصْلِيَة sebagai maṣdar صَلَّى untuk kuda yang menyusul di belakang yang terdepan, dan mencatat perbedaan pendapat apakah تَصْلِيَة boleh dipakai untuk arti berdoa (S dan K melarang, MF dan TA membolehkan). Data kata kerja Wiktionary memuat تَصْلِيَة sebagai maṣdar صَلَّى dengan arti memanaskan.',
			note: 'Wazan tidak ditulis karena pola tidak dikenal pengklasifikasi; jenis dari catatan maṣdar di Lane. Dua arti ini milik dua asal yang berbeda.',
			kindEvidence: L(1288),
			sources: [L(1288), verb('صلى-II-2', true)],
			confidence: 'medium'
		},
		{
			id: 'slw-sala-fire',
			lemma: 'صَلَى',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memanggang; memanaskan; membakar',
			link: 'Ibnu Fāris menulis صليت العود بالنار, “aku memanaskan kayu dengan api”, sebagai contoh asal pertama, dan الصلى adalah صلى النار, panas api. Data kata kerja dan entri Wiktionary mencatat صَلَى sebagai memanggang, memanaskan, atau membakar.',
			note: 'Wiktionary menaruh arti ini pada akar ص ل ي yang terpisah. Ibnu Fāris memuatnya di bawah judul yang sama dengan الصلاة.',
			senseIndex: 0,
			sources: [verb('صلى-1'), wiktLemma('slw', 'صلى'), M(300)],
			confidence: 'high'
		},
		{
			id: 'slw-asla',
			lemma: 'أَصْلَى',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memanaskan; membakar',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan sesuatu demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Data kata kerja Wiktionary mencatat أَصْلَى sebagai memanaskan dan membakar, arti yang sama dengan bentuk I صَلَى, sehingga arah itu tidak dapat dibuktikan dari sumber ini.',
			note: 'Wiktionary menaruh arti ini pada akar ص ل ي. Hanya dari data kata kerja.',
			senseIndex: 0,
			sources: [verb('أصلى-IV-1', true)],
			confidence: 'low'
		},
		{
			id: 'slw-istala',
			lemma: 'اِصْطَلَى',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menghangatkan diri di dekat api',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan yang mengenai diri pelaku (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu. Ibnu Fāris menulis واصطليت بالنار, “aku menghangatkan diri dengan api”, dan data kata kerja Wiktionary mencatat arti menghangatkan diri.',
			note: 'Wiktionary menaruh arti ini pada akar ص ل ي. Ibnu Fāris memuatnya di bawah judul yang sama dengan الصلاة.',
			senseIndex: 0,
			sources: [verb('اصطلى-VIII-1', true), M(300)],
			confidence: 'medium'
		},
		{
			id: 'slw-sila',
			lemma: 'صِلَاء',
			kind: 'belum-ditentukan',
			glossId: 'sesuatu untuk menghangatkan diri atau menyalakan api',
			link: 'Ibnu Fāris menulis الصلاء sebagai ما يصطلى به وما يذكى به النار ويوقد, “apa yang dipakai untuk menghangatkan diri, dan apa yang dipakai untuk menyalakan api”, dan mengutip bait tentang kayu dan wewangian yang dijadikan صلاء.',
			note: 'Jenis kata tidak ditetapkan sumber; kata ini hanya ada di Maqāyīs.',
			senseIndex: 0,
			sources: [M(300)],
			confidence: 'medium'
		}
	]
};
