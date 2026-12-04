import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('dhkr', 'ذكر');
const L = (entry: number) => lane('u_0', entry);
const M = maqayisRef(2, 358, 'ذكر');

/** ذ ك ر: mengingat dan menyebut. Ibnu Fāris memisahkan satu asal lagi yang berkaitan dengan jantan. */
export const dhkr: RootFamily = {
	root: 'ذكر',
	slug: 'dhkr',
	core: {
		short:
			'Mengingat sesuatu, lawan melupakannya, lalu menyebutnya. Ibnu Fāris menyebut satu asal lagi: jantan.',
		id: 'Ibnu Fāris menyebut dua asal untuk akar ذ ك ر (الذال والكاف والراء أصلان). Asal yang ia sebut lebih dulu tidak ia rumuskan dengan satu kata; semua contohnya berkaitan dengan jantan (ذكر): المذكر untuk betina yang melahirkan anak jantan, المذكار untuk betina yang biasa melahirkan jantan, ذكور البقل untuk tumbuhan yang tebal dan keras, serta ذو ذكر أي صارم untuk pedang yang tajam. Asal yang lain adalah ذكرت الشيء، خلاف نسيته (mengingat sesuatu, lawan melupakannya), dan menurutnya الذكر باللسان (penyebutan dengan lisan) dibawa dari arti itu. Lane memuat keduanya: ذَكَرَ untuk mengingat dan menyebut, serta ذَكَرٌ untuk jantan, yang ia beri banyak arti kiasan seperti kuat, tajam, dan tegas. Wiktionary mencatat dua baris makna: berkaitan dengan ingatan dan berkaitan dengan kejantanan. Karena itu cabang di bawah diberi nomor asal (nomor 1 untuk mengingat, nomor 2 untuk jantan; urutan ini urutan halaman ini, bukan urutan Ibnu Fāris), dan “jantan” tidak dibaca sebagai turunan “mengingat”. Kata keagamaan seperti ذِكْر dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'ذَكَرْتُ الشَّيْءَ خِلَافُ نَسِيتُهُ',
		senses: ['mengingat dan menyebut', 'jantan, laki-laki, dan hal yang tegas atau tajam'],
		quotes: [
			maqayis(2, 358, 'ذكر', 'الذال والكاف والراء أصلان، عنهما يتفرع كلم الباب.'),
			maqayis(2, 358, 'ذكر', 'والأصل الآخر: ذكرت الشيء، خلاف نسيته. ثم حمل عليه الذكر باللسان.'),
			maqayis(2, 358, 'ذكر', 'وسيف مذكر: ذو ماء. وذو ذكر، أي صارم.'),
			laneQuote('u_0', 338, 'he remembered it'),
			laneQuote('u_0', 349, 'Male; masculine; of the male, or masculine, sex, or gender'),
			wiktQuote('dhkr', 'ذكر', 'related to remembrance.'),
			wiktQuote('dhkr', 'ذكر', 'related to maleness.')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'dhkr-dhakara',
			lemma: 'ذَكَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'mengingat (dalam hati); menyebut; menceritakan',
			link: 'Arti pokoknya mengingat sesuatu, lawan melupakannya, sesuai asal yang disebut Ibnu Fāris: ذكرت الشيء، خلاف نسيته. Menurutnya الذكر باللسان dibawa dari arti itu, dan Lane memang mencatat ذَكَرَهُ sebagai mengingat dan sebagai menyebut atau menceritakan.',
			senseIndex: 0,
			sources: [L(338), verb('ذكر-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'dhkr-dhakkara-remind',
			lemma: 'ذَكَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengingatkan; memberi peringatan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat orang lain menjadi demikian: membuat orang ingat. Lane mencatat ذَكَّرَهُ إِيَّاهُ sebagai mengingatkannya akan sesuatu, dan ذَكَّرَ sebagai menasihati.',
			senseIndex: 0,
			sources: [L(339), verb('ذكر-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'dhkr-dhakkara-masc',
			lemma: 'ذَكَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menjadikan (kata) berjenis maskulin',
			link: 'Dari asal “jantan”: Lane mencatat ذَكَّرَهُ sebagai menjadikan sebuah kata maskulin, lawan أَنَّثَهُ. Data kata kerja Wiktionary mencatatnya sebagai arti kedua untuk bentuk II, di samping arti mengingatkan.',
			senseIndex: 1,
			sources: [L(339), verb('ذكر-II-2', true), w],
			confidence: 'medium'
		},
		{
			id: 'dhkr-adhkara',
			lemma: 'أَذْكَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId:
				'melahirkan anak laki-laki (tentang perempuan atau betina); memperoleh anak laki-laki (tentang laki-laki)',
			link: 'Dari asal “jantan”. Lane mencatat أَذْكَرَتْ sebagai melahirkan anak jantan, dan Ibnu Fāris memberi contoh serupa pada المذكر, yaitu betina yang melahirkan jantan. Lane juga menyebut bahwa أَذْكَرَ pada arti lain sama dengan ذَكَّرَ, mengingatkan; arti itu tidak dimuat di sini.',
			senseIndex: 1,
			sources: [L(341), verb('أذكر-IV-2', true), M],
			confidence: 'medium'
		},
		{
			id: 'dhkr-dhakara-mutual',
			lemma: 'ذَاكَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId:
				'mengingat-ingat (sebuah cerita atau pembicaraan) bersama seseorang; berbincang atau berunding dengannya; (menurut data Wiktionary) menghafal, belajar',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap orang lain. Lane mencatat ذَاكَرَهُ sebagai mengingat bersama seseorang sebuah cerita atau pembicaraan; dalam kurung siku Lane menambahkan arti “berbincang dengannya”. Arti “berunding” juga ada di Wiktionary; arti “menghafal, belajar” hanya ada di data kata kerja Wiktionary.',
			senseIndex: 0,
			sources: [L(340), verb('ذاكر-III-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'dhkr-tadhakkara',
			lemma: 'تَذَكَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'mengingat; teringat; mengambil peringatan',
			link: 'Bentuk V (تَفَعَّلَ). Lane merujukkan تَذَكَّرَ ke arti ذَكَرَ dan mencatat تَذَكَّرَهُ sebagai mengingatnya, juga menjadi teringat. Data kata kerja Wiktionary menambahkan arti “mengambil peringatan”.',
			senseIndex: 0,
			sources: [L(338), L(342), verb('تذكر-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'dhkr-istadhkara',
			lemma: 'اِسْتَذْكَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'berusaha mengingat; mempelajari sesuatu agar teringat atau hafal',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan meminta atau mengusahakan. Lane mencatat اِسْتَذْكَرَ sebagai berusaha mengingat, dan sebagai mempelajari sesuatu agar mengingatnya.',
			senseIndex: 0,
			sources: [L(338), L(345), verb('استذكر-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'dhkr-dhikr',
			lemma: 'ذِكْر',
			kind: 'masdar',
			pattern: 'فِعْل',
			glossId:
				'ingatan; penyebutan; (kiasan) nama baik dan kemuliaan; dalam Lane juga pujian dan pengagungan Allah',
			link: 'Lane mencatat ذِكْر sebagai maṣdar ذَكَرَهُ (menurut A dan K), dan pada entrinya sendiri menyebut bahwa sebagian ulama memandangnya kata benda biasa. Arti pertama: ingatan, lalu penyebutan; arti kiasan: kemasyhuran dan kemuliaan, yang juga disebut Ibnu Fāris: الذكر: العلاء والشرف. Lane mencatat pula pujian dan pengagungan Allah. Penjelasan keagamaannya menunggu ustadz.',
			kindEvidence: L(338),
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(348), L(338), verb('ذكر-1'), maqayisRef(2, 359, 'ذكر'), w],
			confidence: 'high'
		},
		{
			id: 'dhkr-dhikra',
			lemma: 'ذِكْرَى',
			kind: 'masdar',
			pattern: 'فِعْلَى',
			glossId: 'ingatan; peringatan; hal mengingatkan',
			link: 'Lane menyebutnya salah satu maṣdar ذَكَرَهُ, berjenis feminin dan tidak menerima tanwin. Lane juga mencatat arti “hal mengingatkan” dan “nasihat” untuk kata ini, serta arti-arti lain yang ia jelaskan dengan contoh Al-Qur’an dan menunggu ustadz.',
			kindEvidence: L(338),
			awaitsUstadz: true,
			senseIndex: 0,
			sources: [L(358), L(338), w],
			confidence: 'medium'
		},
		{
			id: 'dhkr-tadhkirah',
			lemma: 'تَذْكِرَة',
			kind: 'masdar',
			pattern: 'تَفْعِلَة',
			verbForm: 2,
			glossId: 'pengingat; catatan agar sesuatu teringat; (masa kini) tiket atau surat resmi',
			link: 'Lane mencatatnya sebagai maṣdar ذَكَّرَ (bentuk II), lalu “sesuatu yang dipakai untuk mengingat hal yang diinginkan”, yaitu memorandum. Data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk II, dan Wiktionary memberi arti “pengingat; tiket”.',
			kindEvidence: L(364),
			senseIndex: 0,
			sources: [L(364), verb('ذكر-II-1', true), w],
			confidence: 'medium',
			note: 'Arti “tiket” bersumber Wiktionary; Lane menyebut pemakaian masa kini (“surat resmi seperti paspor atau izin”) dalam kurung siku, yaitu tambahan Lane sendiri.'
		},
		{
			id: 'dhkr-madhkur',
			lemma: 'مَذْكُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang disebut; yang diingat; (kiasan) orang yang disebut dengan baik',
			link: 'Isim maf‘ūl dari ذَكَرَ. Lane mencatatnya sebagai partisip pasif ذَكَرَ, lalu sebagai arti kiasan orang yang dipuji atau disebut dengan baik.',
			senseIndex: 0,
			sources: [L(370), verb('ذكر-1')],
			confidence: 'high'
		},
		{
			id: 'dhkr-mudhakarah',
			lemma: 'مُذَاكَرَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId:
				'hal mengingat-ingat sesuatu bersama orang lain; perbincangan, perundingan; (menurut data Wiktionary) kegiatan menghafal atau belajar',
			link: 'Maṣdar dari ذَاكَرَ. Lane mencatatnya sebagai maṣdar bentuk III (menurut KL), dan Wiktionary mencantumkannya sebagai kata turunan akar ini.',
			senseIndex: 0,
			sources: [L(340), verb('ذاكر-III-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'dhkr-dhakar',
			lemma: 'ذَكَر',
			kind: 'isim-jamid',
			pattern: 'فَعَل',
			glossId: 'jantan; laki-laki; berjenis maskulin; (kiasan, untuk orang) kuat dan tegas',
			link: 'Contoh Ibnu Fāris untuk asal ini, المذكر dan المذكار, semuanya berkaitan dengan jantan. Lane mencatat ذَكَرٌ sebagai lawan أُنْثَى, lalu banyak arti kiasan: kuat, tegas, besi yang paling keras dan baik mutunya, ucapan yang kokoh. Dalam kurung siku Lane menduga bahwa maknanya semula “yang disebut”; dugaan itu milik Lane dan tidak dipakai di sini untuk menyatukan dua asal. Jenisnya dipilih dari kandidat pola berdasarkan arti benda atau sifat itu.',
			kindEvidence: L(349),
			senseIndex: 1,
			sources: [L(349), M, w],
			confidence: 'high'
		},
		{
			id: 'dhkr-mudhakkar',
			lemma: 'مُذَكَّر',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: '(kata) yang berjenis maskulin; yang dijadikan maskulin',
			link: 'Isim maf‘ūl dari ذَكَّرَ dalam arti menjadikan maskulin. Lane mencatat مُذَكَّر, dalam kurung siku, sebagai kata maskulin, yaitu kata yang dijadikan maskulin. Data kata kerja Wiktionary mencatatnya sebagai partisip pasif bentuk II.',
			kindEvidence: verb('ذكر-II-2', true),
			senseIndex: 1,
			sources: [L(368), verb('ذكر-II-2', true), w],
			confidence: 'high'
		},
		{
			id: 'dhkr-adhkar',
			lemma: 'أَذْكَر',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih tajam; lebih tegas dan cekatan (kiasan)',
			link: 'Dari asal “jantan”. Lane menandai أَذْكَرُ sebagai arti kiasan: lebih tajam, lebih tegas dan cekatan dalam urusan. Ibnu Fāris juga memakai ذو ذكر أي صارم untuk pedang yang tajam. Jenisnya dipilih dari kandidat pola berdasarkan arti “lebih” itu.',
			kindEvidence: L(363),
			senseIndex: 1,
			sources: [L(363), M],
			confidence: 'medium'
		},
		{
			id: 'dhkr-tadhkir',
			lemma: 'تَذْكِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'hal mengingatkan; pemberian nasihat; (tata bahasa) penjadian maskulin',
			link: 'Maṣdar dari ذَكَّرَ. Lane mencatatnya sebagai maṣdar ذَكَّرَ untuk mengingatkan dan menasihati. Lane juga mencatatnya untuk ذَكَّرَهُ dalam arti menjadikan sebuah kata maskulin, lawan أَنَّثَهُ; arti itu termasuk asal “jantan”.',
			senseIndex: 0,
			sources: [L(339), verb('ذكر-II-1', true), verb('ذكر-II-2', true), w],
			confidence: 'high'
		},
		{
			id: 'dhkr-tadhakara',
			lemma: 'تَذَاكَرَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling mengingat-ingat sesuatu (cerita atau pembicaraan); berunding bersama',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Lane mencatat تذاكروا sebagai mereka mengingat-ingat sesuatu satu dengan yang lain, dan dalam kurung siku, “berunding bersama”. Data kata kerja Wiktionary mencatat arti yang sama.',
			senseIndex: 0,
			sources: [L(343), verb('تذاكر-VI-1', true), w],
			confidence: 'high'
		},
		{
			id: 'dhkr-dhakirah',
			lemma: 'ذَاكِرَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId: 'daya ingat; memori',
			link: 'Wiktionary mencantumkannya sebagai kata turunan akar ini dengan arti “memory”. Lane dan Maqāyīs tidak memuat kata ini; Lane memang mencatat ذِكْر sebagai daya mengingat, tetapi itu kata lain. Sumber yang dikutip tidak menetapkan jenis katanya.',
			register: 'msa',
			senseIndex: 0,
			sources: [w],
			confidence: 'medium'
		}
	]
};
