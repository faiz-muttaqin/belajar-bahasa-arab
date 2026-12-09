import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('ghyr', 'غير');
const L = (entry: number) => lane('ug0', entry);

/** غ ي ر: Ibnu Fāris memisahkan dua asal sahih, yaitu manfaat (bekal, cemburu) dan perbedaan (lain; kata mengubah ditaruh di sini sebagai asosiasi makna). */
export const ghyr: RootFamily = {
	root: 'غير',
	slug: 'ghyr',
	core: {
		short:
			'Dua asal menurut Ibnu Fāris: manfaat dan bekal (termasuk cemburu), dan perbedaan (lain). Kata mengubah ditaruh di asal kedua sebagai asosiasi makna.',
		id: 'Ibnu Fāris menulis bahwa غ ي ر punya dua asal yang sahih. Asal pertama menunjukkan صلاح وإصلاح ومنفعة (kebaikan, perbaikan, manfaat): contohnya الغيرة yang berarti الميرة, bekal yang memperbaiki keadaan keluarga, dan غارهم الله بالغيث, “Allah menurunkan hujan yang memperbaiki dan memberi manfaat kepada mereka”. Ia juga menaruh غيرة الرجل على أهله (cemburu seorang laki-laki terhadap keluarganya) di bab ini, karena menurutnya itu adalah صلاح dan منفعة. Asal kedua adalah ketika kita berkata هذا الشيء غير ذاك, “ini bukan itu”, yaitu sesuatu yang lain dan berbeda; pengecualian dengan غير termasuk asal ini. Lane menghimpun kedua asal dalam satu artikel; Wiktionary hanya mencatat makna “terkait perbedaan atau perubahan”. Cabang di bawah diberi nomor asal. Ibnu Fāris tidak membahas غَيَّرَ dan تَغَيَّرَ (mengubah, berubah) sebagai kata tersendiri; ia hanya memakai kata kerja itu ketika menjelaskan الغير (diyat): قود فغير إلى الدية, qisas yang diubah menjadi diyat, yang menurutnya bisa termasuk asal pertama atau asal kedua. Lane mencatat غَيَّرَ sebagai membuat sesuatu menjadi lain dari semula, sehingga kata itu ditaruh pada asal kedua sebagai asosiasi makna. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'صَلَاحٌ وَإِصْلَاحٌ وَمَنْفَعَةٌ؛ اِخْتِلَافُ شَيْئَيْنِ',
		senses: [
			'manfaat dan bekal, termasuk cemburu',
			'perbedaan: lain, berbeda (kata mengubah ditaruh di sini sebagai asosiasi makna)'
		],
		quotes: [
			maqayis(4, 403, 'غير', 'الغين والياء والراء أصلان صحيحان'),
			maqayis(4, 404, 'غير', 'والأصل الآخر: قولنا: هذا الشيء غير ذاك، أي هو سواه وخلافه.'),
			laneQuote('ug0', 1516, 'He made the thing other than it was'),
			laneQuote(
				'ug0',
				1524,
				"a man's dislike of another's participating in that which is his [the former's] right"
			),
			wiktQuote('ghyr', 'غير', 'relating to difference or change')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'ghyr-gara-benefit',
			lemma: 'غَارَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'membawakan bekal (mīrah) bagi keluarga; memberi manfaat',
			link: 'Asal pertama menurut Ibnu Fāris: غِرْتُ أَهْلِي, “aku membawakan bekal kepada keluargaku”, dan ما يغيرك كذا, “apa manfaatnya bagimu”. Lane mencatat arti yang sama, dengan maṣdar غِيَار dan غَيْر.',
			senseIndex: 0,
			sources: [L(1515), maqayisRef(4, 404, 'غير')],
			confidence: 'high'
		},
		{
			id: 'ghyr-gara-jealous',
			lemma: 'غَارَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'cemburu (terhadap istri atau keluarga)',
			link: 'Dengan mudhari‘ يَغَارُ, Lane mencatat غَارَ عَلَى أَهْلِهِ, ia cemburu terhadap keluarganya, dengan maṣdar غَيْرَة. Ibnu Fāris menaruhnya pada asal pertama, karena menurutnya cemburu itu صلاح dan منفعة. Data kata kerja Wiktionary mencatat pola فَعِلَ يَفْعَلُ dan arti cemburu, juga waspada atau melindungi.',
			senseIndex: 0,
			sources: [L(1515), maqayisRef(4, 404, 'غير'), verb('غار-1'), w],
			confidence: 'high'
		},
		{
			id: 'ghyr-ghayyara',
			lemma: 'غَيَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengubah; mengganti; membuat sesuatu menjadi lain dari semula',
			link: 'Lane mencatat arti: ia membuat sesuatu menjadi lain dari semula, atau membuatnya kehilangan sifat yang dimilikinya; Lane juga mencatat arti mengubahnya menjadi lebih buruk, misalnya berbau busuk. Ini sejalan dengan asal kedua, “lain dan berbeda”. Ibnu Fāris tidak membahas kata ini tersendiri, tetapi memakainya (فغير إلى الدية) dalam kaitan dengan asal kedua.',
			senseIndex: 1,
			sources: [L(1516), verb('غير-II-1', true), maqayisRef(4, 404, 'غير'), w],
			confidence: 'high'
		},
		{
			id: 'ghyr-taghyir',
			lemma: 'تَغْيِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perubahan; pengubahan',
			link: 'Maṣdar غَيَّرَ (Lane entri 1516, menurut Miṣbāḥ). Lane menyamakan تَغْيِير dengan غَيْر dan غِيَر dalam arti perbuatan mengubah, tetapi menyebut dua kata itu kata benda dari غَيَّرَهُ, bukan maṣdar.',
			senseIndex: 1,
			sources: [L(1516), L(1522), verb('غير-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'ghyr-taghayyara',
			lemma: 'تَغَيَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berubah; menjadi lain dari keadaan semula',
			link: 'Lane menyebutnya bentuk muṭāwa‘ah (penerima akibat) dari غَيَّرَ: sesuatu menjadi lain dari semula, kehilangan sifat yang dimilikinya, atau berubah dari keadaannya; juga berubah menjadi lebih buruk.',
			senseIndex: 1,
			sources: [L(1519), verb('تغير-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ghyr-mutaghayyir',
			lemma: 'مُتَغَيِّر',
			kind: 'isim-fail',
			pattern: 'مُتَفَعِّل',
			verbForm: 5,
			glossId: 'yang berubah',
			link: 'Isim fā‘il dari تَغَيَّرَ menurut data kata kerja Wiktionary, yang mencatat arti kata kerjanya “berubah, diubah”.',
			senseIndex: 1,
			sources: [verb('تغير-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'ghyr-taghayyur',
			lemma: 'تَغَيُّر',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'perubahan; hal berubah',
			link: 'Maṣdar تَغَيَّرَ menurut data kata kerja Wiktionary, yang mencatat arti kata kerjanya “berubah, diubah”.',
			senseIndex: 1,
			sources: [verb('تغير-V-1', true)],
			confidence: 'medium'
		},
		{
			id: 'ghyr-taghayara',
			lemma: 'تَغَايَرَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berbeda',
			link: 'Lane mencatat تَغَايَرَتِ الأَشْيَاءُ, benda-benda itu berbeda satu dari yang lain (menurut Ṣiḥāḥ). Entri bentuk III Lane merujuk ke entri ini (dalam kurung siku).',
			senseIndex: 1,
			sources: [L(1520), w],
			confidence: 'medium'
		},
		{
			id: 'ghyr-ghayara',
			lemma: 'غَايَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berbeda; menukar (barang dagangan)',
			link: 'Lane, dalam kurung siku sebagai keterangannya sendiri, mencatat غَايَرَا, keduanya berbeda satu dari yang lain. Lane juga mencatat غَايَرَهُ sebagai bertukar dengannya dalam jual beli. Wiktionary mencatat “menjadi berbeda, tidak sama”.',
			senseIndex: 1,
			sources: [L(1517), verb('غاير-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'ghyr-mughayarah',
			lemma: 'مُغَايَرَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'perbedaan; pertukaran',
			link: 'Maṣdar غَايَرَ. Lane mencatat contoh بَيْنَهُمَا مُغَايَرَةٌ, “di antara keduanya ada perbedaan” (menurut Miṣbāḥ), dan maṣdar yang sama untuk arti bertukar dalam jual beli.',
			senseIndex: 1,
			sources: [L(1517), verb('غاير-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'ghyr-aghara',
			lemma: 'أَغَارَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membuat istrinya cemburu (dengan menikah lagi)',
			link: 'Lane mencatat اغار أَهْلَهُ: ia menikah lagi di samping istrinya sehingga istrinya cemburu (menurut al-Aṣma‘ī, Abū ‘Ubayd, Miṣbāḥ, dan Qāmūs). Lane menambahkan bahwa kata ini termasuk artikel ini dan artikel غور.',
			note: 'Data kata kerja Wiktionary mendaftarkan أَغَارَ juga dengan arti menyerang atau menyerbu; arti itu tidak dibahas di artikel Lane ini dan tidak dimasukkan ke cabang ini. Asal akar arti itu belum diperiksa dari sumber tersimpan.',
			senseIndex: 0,
			sources: [L(1518), verb('أغار-IV-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'ghyr-ghayrah',
			lemma: 'غَيْرَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			verbForm: 1,
			glossId: 'cemburu; rasa tidak suka bila haknya dibagi dengan orang lain',
			link: 'Maṣdar غَارَ عَلَى أَهْلِهِ menurut Lane. Lane mencatat beberapa penjelasan: tidak suka bila orang lain ikut memiliki haknya, atau menjaga kehormatan agar tidak ada prasangka, atau marah pada perilaku istri. Ibnu Fāris menjelaskan غيرة الرجل على أهله sebagai bagian asal pertama: baginya cemburu itu صلاح dan منفعة.',
			kindEvidence: L(1515),
			senseIndex: 0,
			sources: [L(1524), L(1515), maqayisRef(4, 404, 'غير'), w],
			confidence: 'high'
		},
		{
			id: 'ghyr-ghirah',
			lemma: 'غِيرَة',
			kind: 'belum-ditentukan',
			glossId: 'bekal makanan (mīrah) yang diusahakan seseorang',
			link: 'Dengan harakat ini Lane membedakannya dari غَيْرَة (cemburu): غِيرَة adalah bekal biji-bijian atau gandum yang diusahakan seseorang untuk dirinya, sinonim مِيرَة. Ibnu Fāris menulis الغيرة، وهي الميرة بها صلاح العيال, yaitu bekal yang memperbaiki keadaan keluarga. Lane juga mencatat arti diyat, yang tidak diuraikan di sini.',
			note: 'Ejaan tanpa harakat sama dengan غَيْرَة (cemburu); bedakan lewat harakat dan arti.',
			senseIndex: 0,
			sources: [L(1525), maqayisRef(4, 404, 'غير')],
			confidence: 'high'
		},
		{
			id: 'ghyr-ghayr',
			lemma: 'غَيْر',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'lain; selain; bukan',
			link: 'Asal kedua menurut Ibnu Fāris: هذا الشيء غير ذاك, yaitu هو سواه وخلافه, “itu lain dan berbeda darinya”. Ia menyebut bahwa الاستثناء بغير (pengecualian dengan غير), misalnya عشرة غير واحد, termasuk dalam bab ini. Lane mencatat غَيْر sebagai kata benda yang sinonim dengan سِوَى, dipakai untuk menyifati kata benda, dan dari segi makna selalu diidāfahkan, walaupun kata sesudahnya kadang dibuang (لَيْسَ غَيْرُ).',
			kindEvidence: L(1522),
			senseIndex: 1,
			sources: [L(1522), maqayisRef(4, 404, 'غير'), w],
			confidence: 'high'
		},
		{
			id: 'ghyr-ghayr-change',
			lemma: 'غَيْر',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'perubahan; (dalam غِيَرُ الدَّهْرِ) peristiwa zaman yang mengubah keadaan',
			link: 'Lane mencatat غَيْر dan غِيَر dalam arti perbuatan mengubah, sama dengan تَغْيِير, dan menyebutnya kata benda dari غَيَّرَهُ, bukan maṣdar. Dari itu Lane mencatat غِيَرُ الدَّهْرِ, peristiwa zaman yang mengubah keadaan.',
			senseIndex: 1,
			sources: [L(1522)],
			confidence: 'medium'
		},
		{
			id: 'ghyr-ghiyar-bekal',
			lemma: 'غِيَار',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId: 'hal membawakan bekal untuk keluarga',
			link: 'Lane mencatat غِيَار sebagai maṣdar غَارَ أَهْلَهُ, yaitu membawakan bekal kepada keluarga (menurut Ṣiḥāḥ dan Miṣbāḥ). Ibnu Fāris menyebutnya hanya untuk arti ini: غرت أهلي غيرة وغيارا (salinan tidak berharakat).',
			kindEvidence: L(1515),
			senseIndex: 0,
			sources: [L(1515), maqayisRef(4, 404, 'غير'), w],
			confidence: 'high'
		},
		{
			id: 'ghyr-ghiyar-tukar',
			lemma: 'غِيَار',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId: 'pertukaran (barang dagangan)',
			link: 'Lane mencatat غِيَار sebagai maṣdar غَاير السِّلْعَةَ, yaitu menukar barang dagangan. Ibnu Fāris tidak menyebut arti ini; penempatannya pada asal kedua, “berbeda atau lain”, adalah asosiasi makna dan bukan penggolongan Ibnu Fāris.',
			kindEvidence: L(1517),
			senseIndex: 1,
			sources: [L(1517), verb('غاير-III-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'ghyr-ghayur',
			lemma: 'غَيُور',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'sangat pencemburu',
			link: 'Lane mencatatnya bersama غَيْرَان dan غَيَّار sebagai sifat dari غَارَ عَلَى أَهْلِهِ, yaitu dari الغَيْرَة, dan menambahkan dalam kurung siku bahwa semuanya bermakna intensif. Untuk perempuan, Lane mencatat غَيُور dan غَيْرَى.',
			kindEvidence: L(1528),
			senseIndex: 0,
			sources: [L(1528), w],
			confidence: 'high'
		},
		{
			id: 'ghyr-ghayran',
			lemma: 'غَيْرَان',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعْلَان',
			glossId: 'pencemburu; sangat cemburu',
			link: 'Lane mencatatnya sebagai sifat (epithet) dari الغَيْرَة, sejajar dengan غَيُور, dengan bentuk perempuan غَيْرَى (menurut Ṣiḥāḥ, Miṣbāḥ, dan Qāmūs). Wiktionary mencatatnya sebagai partisip aktif غَارَ yang berarti cemburu. Kurung siku Lane yang menyebut semuanya intensif adalah keterangan Lane sendiri.',
			kindEvidence: L(1528),
			note: 'Jenis dipilih dari kandidat pola فَعْلَان: Lane menyebutnya sifat dengan bentuk perempuan غَيْرَى dari kata kerja yang tak berobjek langsung.',
			senseIndex: 0,
			sources: [L(1528), L(1526), verb('غار-1'), w],
			confidence: 'medium'
		}
	]
};
