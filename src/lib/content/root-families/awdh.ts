import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('awdh', 'عوذ');
const L = (entry: number) => lane('u_E0', entry);
const M = (page: number) => maqayisRef(4, page, 'عوذ');

/**
 * ع و ذ: berlindung, yaitu mencari perlindungan kepada sesuatu. Akar lemah (huruf tengah و): pola
 * ditulis eksplisit, tidak dibaca dari lema.
 */
export const awdh: RootFamily = {
	root: 'عوذ',
	slug: 'awdh',
	core: {
		short:
			'Berlindung: mencari perlindungan kepada sesuatu. Menurut Ibnu Fāris, segala yang melekat pada sesuatu atau menyertainya dibawa ke makna itu.',
		id: 'Ibnu Fāris menyebut akar ع و ذ sebagai asal yang sahih (أصل صحيح) yang menunjukkan satu makna, yaitu الالتجاء إلى الشيء, mencari tempat bernaung kepada sesuatu. Menurutnya, segala yang melekat pada sesuatu atau menyertainya dibawa ke makna itu. Ia mengutip Al-Khalīl: أَعُوذُ بِاللّٰهِ berarti “aku berlindung kepada-Nya”, dan مَعَاذَ ٱللّٰهِ searti dengan itu. Wiktionary mencatat “terkait perlindungan”. Lane membuka entri kata kerja dasar dengan arti mencari perlindungan atau berlindung kepada seseorang atau sesuatu, lalu mencatat arti kiasan, misalnya unta betina yang tetap bersama anaknya selama masih kecil dan daging yang melekat pada tulang. Akar ini akar lemah: huruf tengahnya و tampak pada عَوْذ tetapi menjadi alif pada عَاذَ, sehingga pola kata ditulis eksplisit di sini dan tidak dibaca otomatis dari hurufnya. Kata bacaan dan istilah ibadah (istiʿādzah, dua surah mu‘awwidzatayn) dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الِالْتِجَاءُ إِلَى الشَّيْءِ',
		quotes: [
			maqayis(
				4,
				183,
				'عوذ',
				'العين والواو والذال أصل صحيح يدل على معنى واحد، وهو الالتجاء إلى الشيء'
			),
			maqayis(4, 183, 'عوذ', 'ثم يحمل عليه كل شيء لصق بشيء أو لازمه.'),
			laneQuote('u_E0', 3419, 'He sought protection, or preservation, by him'),
			wiktQuote('awdh', 'عوذ', 'related to protection')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'awdh-adza',
			lemma: 'عَاذَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berlindung (kepada); meminta perlindungan',
			link: 'Kata kerja dasar akar ini. Lane mencatat عَاذَ بِهِ sebagai “ia mencari perlindungan kepadanya”, yaitu kepada Allah atau kepada seseorang. Ibnu Fāris menjelaskan akarnya sebagai الالتجاء إلى الشيء, dan dalam paragraf yang dibuka dengan ucapan al-Khalīl Maqāyīs memuat sabda kepada perempuan yang berlindung darinya: لقد عذت بمعاذ, “engkau telah berlindung kepada tempat berlindung (مَعَاذ)”.',
			sources: [L(3419), verb('عاذ-1'), M(184), w],
			confidence: 'high'
		},
		{
			id: 'awdh-aadza',
			lemma: 'أَعَاذَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'melindungi seseorang; memohonkan perlindungan baginya',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan sesuatu demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu. Lane mencatat اعاذه, dan أَعَذْتُهُ, bersama عَوَّذَهُ: “ia membuatnya berlindung (kepada seseorang)” atau “ia melindunginya dengan jimat atau bacaan”, dan untuk Allah: Dia memberinya perlindungan.',
			sources: [L(3420)],
			confidence: 'medium'
		},
		{
			id: 'awdh-istaadza',
			lemma: 'اِسْتَعَاذَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'memohon perlindungan (kepada); berlindung',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti “memohon perlindungan” sejalan dengan arah itu. Lane mencatat استعاذ sebagai padanan عَاذَ بِهِ, dan menafsirkan فَٱسْتَعِذْ بِٱللّٰهِ pada Qur’an 16:98 (penomoran ayat standar mushaf; Lane menulis “xvi. 100”, penomoran Lane sendiri) sebagai “maka ucapkanlah أَعُوذُ بِٱللّٰهِ”. Maqāyīs memuat: وكذا أستعيذ بالله, dalam paragraf yang dibuka dengan ucapan al-Khalīl; teksnya tidak memisahkan siapa yang berkata.',
			note: 'Arti dijelaskan secara bahasa; hukum dan tata cara membacanya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(3419), L(3424), verb('استعاذ-X-1', true), M(184)],
			confidence: 'high'
		},
		{
			id: 'awdh-istiadzah',
			lemma: 'اِسْتِعَاذَة',
			kind: 'masdar',
			pattern: 'اِسْتِفَالَة',
			verbForm: 10,
			glossId: 'permohonan perlindungan',
			link: 'Maṣdar اِسْتَعَاذَ menurut data kata kerja Wiktionary, dan Wiktionary juga mendaftarkannya sebagai kata benda akar ini. Bentuk X (اِسْتِفْعَال) pada umumnya menyatakan meminta (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), sejalan dengan arti “permohonan perlindungan”.',
			note: 'Pada akar lemah, huruf و hilang dan digantikan ة di akhir, sehingga pola tampak sebagai اِسْتِفَالَة. Istilah ibadahnya dijelaskan secara bahasa saja.',
			kindEvidence: verb('استعاذ-X-1', true),
			awaitsUstadz: true,
			sources: [verb('استعاذ-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'awdh-taawwadza',
			awaitsUstadz: true,
			lemma: 'تَعَوَّذَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berlindung (kepada)',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber (berlindung) tidak jelas mengikuti arah itu. Lane menyajikan تعوّذ sebagai padanan عَاذَ بِهِ dan menghubungkannya dengan ucapan dalam hadis: “ia mengucapkannya hanya untuk berlindung (تَعَوُّذًا) dari pembunuhan”.',
			sources: [L(3419), L(3422)],
			confidence: 'medium'
		},
		{
			id: 'awdh-taawwudz',
			awaitsUstadz: true,
			lemma: 'تَعَوُّذ',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'pencarian perlindungan',
			link: 'Maṣdar تَعَوَّذَ. Maṣdar bentuk V (تَفَعُّل) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber (berlindung) tidak jelas mengikuti arah itu. Lane memuat bentuk ini sebagai تَعَوُّذًا dalam hadis: “ia hanya mengucapkannya untuk berlindung dari pembunuhan”, tanpa mendaftarkannya sebagai entri tersendiri.',
			sources: [L(3419)],
			confidence: 'medium'
		},
		{
			id: 'awdh-awwadza',
			lemma: 'عَوَّذَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId:
				'membuat seseorang berlindung (kepada); melindungi seseorang dengan jimat atau bacaan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu. Lane mencatat عَوَّذْتُ غَيْرِى بِفُلَانٍ sebagai “aku membuat orang lain berlindung kepada si fulan”, dan عَوَّذَهُ sebagai “ia melindunginya dengan jimat atau bacaan”, misalnya dengan المُعَوِّذَتَيْنِ.',
			note: 'Penyebutan المُعَوِّذَتَيْنِ sebagai bacaan perlindungan hanya dikutip dari Lane; maknanya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(3420)],
			confidence: 'medium'
		},
		{
			id: 'awdh-taudzah',
			lemma: 'تَعْوِيذ',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'jimat atau azimat pelindung; pemberian perlindungan kepada seseorang dengan bacaan',
			link: 'Lane menulis تَعْوِيذ sebagai kata asalnya maṣdar عَوَّذَ (dalam kurung siku, tambahan Lane sendiri) dan menyamakannya dengan عُوذَة dan مَعَاذَة: jimat yang dikalungkan untuk melindungi pemakainya. Wiktionary mendaftarkan bentuk تَعْوِيذَة (dengan ة) di antara kata benda akar ini; bentuk itu tidak dijadikan cabang tersendiri.',
			note: 'Arti “jimat” dari kamus. Lane juga memuat keterangan tentang hukum menggantungkannya; keterangan itu tidak dikutip di sini.',
			awaitsUstadz: true,
			sources: [L(3431), L(3426)],
			confidence: 'medium'
		},
		{
			id: 'awdh-udzah',
			lemma: 'عُوذَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'jimat atau azimat pelindung yang bertulisan',
			link: 'Lane mencatat عُوذَة, تَعْوِيذ, dan مَعَاذَة sebagai sinonim, yaitu jimat yang digantungkan pada seseorang untuk melindungi dari mata jahat dan ketakutan. Ibnu Fāris mengutip Al-Khalīl: والعوذة والمعاذة adalah yang dengannya manusia berlindung dari ketakutan atau kegilaan.',
			note: 'Sumber tidak menetapkan jenis kata ini.',
			awaitsUstadz: true,
			sources: [L(3426), M(184)],
			confidence: 'high'
		},
		{
			id: 'awdh-maadz-masdar',
			lemma: 'مَعَاذ',
			kind: 'masdar',
			pattern: 'مَفْعَل',
			glossId: 'pencarian perlindungan (dipakai dalam مَعَاذَ ٱللّٰهِ)',
			link: 'Lane mencatat مَعَاذ sebagai salah satu maṣdar عَاذَ, bersama عَوْذ dan عِيَاذ. مَعَاذَ ٱللّٰهِ ditafsirkannya sebagai أَعُوذُ بِٱللّٰهِ مَعَاذًا, “aku berlindung kepada Allah”. Dalam paragraf yang dibuka dengan ucapan al-Khalīl, Maqāyīs memuat: معاذ الله، معناه أعوذ بالله.',
			note: 'Penjelasan ungkapan ini hanya arti bahasa.',
			kindEvidence: L(3419),
			awaitsUstadz: true,
			sources: [L(3419), L(3432), verb('عاذ-1'), M(184), w],
			confidence: 'high'
		},
		{
			id: 'awdh-maadzah',
			lemma: 'مَعَاذَة',
			kind: 'masdar',
			pattern: 'مَفْعَلَة',
			glossId: 'pencarian perlindungan; jimat pelindung (sama dengan عُوذَة)',
			link: 'Lane mencatat مَعَاذَة sebagai maṣdar عَاذَ, dan sebagai sinonim عُوذَة dan تَعْوِيذ. Ibnu Fāris menyebut والعوذة والمعاذة dalam kutipan Al-Khalīl.',
			note: 'Arti jimat dijelaskan secara bahasa saja; maknanya menunggu ustadz.',
			awaitsUstadz: true,
			kindEvidence: L(3434),
			sources: [L(3434), L(3419), M(184), w],
			confidence: 'medium'
		},
		{
			id: 'awdh-maadz-place',
			lemma: 'مَعَاذ',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat berlindung; tempat bernaung',
			link: 'مَفْعَل nama tempat. Lane mencatat مَعَاذ sebagai tempat yang dituju seseorang untuk perlindungan (juga waktu untuk itu), dan هُوّ مَعَاذِى, “ia tempat berlindungku”.',
			kindEvidence: L(3432),
			sources: [L(3432), verb('عاذ-1'), w],
			confidence: 'high'
		},
		{
			id: 'awdh-iyadz',
			awaitsUstadz: true,
			lemma: 'عِيَاذ',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId: 'permohonan perlindungan; tempat berlindung',
			link: 'Lane mencatat عِيَاذ sebagai maṣdar عَاذَ, dan juga sebagai tempat berlindung (مَعَاذ). Dalam paragraf yang dibuka dengan ucapan al-Khalīl, Maqāyīs memuat أَعُوذُ بِاللّٰهِ عَوْذًا أَوْ عِيَاذًا dan فلان عياذ لك, “si fulan tempat bernaung bagimu”.',
			kindEvidence: L(3419),
			sources: [L(3419), L(3432), verb('عاذ-1'), M(184), w],
			confidence: 'high'
		},
		{
			id: 'awdh-awdz',
			awaitsUstadz: true,
			lemma: 'عَوْذ',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pencarian perlindungan',
			link: 'Lane mencatat عَوْذ sebagai maṣdar عَاذَ, dan عَوْذٌ بِٱللّٰهِ مِنْكَ sebagai “aku berlindung kepada Allah dari engkau”. Dalam paragraf yang dibuka dengan ucapan al-Khalīl, Maqāyīs memuat عوذا أو عياذا.',
			kindEvidence: L(3419),
			sources: [L(3419), verb('عاذ-1'), M(184), w],
			confidence: 'high'
		},
		{
			id: 'awdh-aidz',
			lemma: 'عَائِذ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang berlindung; (betina) yang baru melahirkan',
			link: 'Pelaku عَاذَ. Lane mencatat عَائِذٌ بِٱللّٰهِ sebagai “aku berlindung kepada Allah”, dan juga betina (kijang, unta, kuda) yang baru melahirkan, “karena anaknya berlindung kepadanya”. Dalam paragraf yang dibuka dengan ucapan al-Khalīl, Maqāyīs memuat kata ini untuk setiap betina yang baru melahirkan; Ibnu Fāris sendiri mengaitkannya dengan anak yang terus menyertai induknya.',
			sources: [L(3430), verb('عاذ-1'), M(184)],
			confidence: 'high'
		},
		{
			id: 'awdh-muawwidzatan',
			lemma: 'مُعَوِّذَتَان',
			kind: 'belum-ditentukan',
			glossId:
				'nama dua surah Qur’an terakhir (Al-Falaq dan yang sesudahnya), yang masing-masing dibuka dengan قُلْ أَعُوذُ; bentuk jamak المُعَوِّذَات kadang dipakai bersama surah sebelumnya',
			link: 'Lane mencatat المُعَوِّذَتَانِ sebagai nama dua surah Qur’an terakhir (Al-Falaq dan yang sesudahnya), dinamai demikian karena masing-masing dimulai قُلْ أَعُوذُ, atau karena keduanya memelihara orang yang menyiarkannya dari setiap keburukan (Msb). المُعَوِّذَات, bentuk jamaknya, kadang dipakai untuk dua surah itu bersama surah sebelumnya (MF). Bentuk II (فَعَّلَ) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti “memelihara” tidak dinyatakan Lane mengikuti arah itu.',
			note: 'Nama surah dijelaskan secara bahasa saja; kutipan Lane tidak dibaca sebagai penjelasan keagamaan.',
			awaitsUstadz: true,
			sources: [L(3436)],
			confidence: 'medium'
		}
	]
};
