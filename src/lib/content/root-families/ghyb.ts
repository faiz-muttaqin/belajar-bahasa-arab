import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('ghyb', 'غيب');
const L = (entry: number) => lane('ug0', entry);

/**
 * غ ي ب: tersembunyi dari pandangan. Akar lemah (huruf tengah ي): pola ditulis eksplisit,
 * tidak dibaca dari lema.
 */
export const ghyb: RootFamily = {
	root: 'غيب',
	slug: 'ghyb',
	core: {
		short:
			'Tersembunyi dari pandangan; dari situ tidak hadir, yang gaib, dan tempat yang menyembunyikan.',
		id: 'Ibnu Fāris menyebut akar غ ي ب sebagai asal yang sahih yang menunjukkan sesuatu tertutup dari pandangan mata, lalu maknanya diqiyaskan. Wiktionary menyebutnya terkait “ketidakhadiran”, dan Lane menerangkan غَابَ sebagai tidak hadir, jauh, atau tersembunyi. Dari makna inti ini bercabang tidak hadir (غَابَ), yang tidak tampak (الغَيْب), terbenamnya matahari (مَغِيب), tempat cekung atau semak yang menutupi isinya (غَابَة, غَيَابَة), dan membicarakan orang di belakangnya (اِغْتَابَ, غِيبَة). Akar ini lemah: huruf tengah ي tampak pada غَيْب tetapi menjadi alif pada غَابَ, sehingga pola kata ditulis eksplisit dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَسَتُّرُ الشَّيْءِ عَنِ الْعُيُونِ',
		quotes: [
			maqayis(4, 403, 'غيب', 'الغين والياء والباء أصل صحيح يدل على تستر الشيء عن العيون، ثم يقاس.'),
			laneQuote('ug0', 1478, 'He, or it, was, or became, absent'),
			wiktQuote('ghyb', 'غيب', 'related to absence')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'ghyb-gaba',
			lemma: 'غَابَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'tidak hadir; jauh; tersembunyi; terbenam (matahari, bulan)',
			link: 'Kata kerja dasar akar ini. Lane mencatat arti tidak hadir, jauh, atau tersembunyi, dan Ibnu Fāris menyebut غَابَتِ الشَّمْسُ (matahari terbenam) sebagai contoh sesuatu yang menghilang dari pandangan.',
			sources: [L(1478), verb('غاب-1'), maqayisRef(4, 403, 'غيب'), w],
			confidence: 'high'
		},
		{
			id: 'ghyb-ghayyaba',
			lemma: 'غَيَّبَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyembunyikan; membuat hilang dari pandangan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian. Lane mencatat arti membuat seseorang atau sesuatu tidak hadir atau menghilang, atau menyembunyikannya dari seseorang.',
			sources: [L(1479), w],
			confidence: 'high'
		},
		{
			id: 'ghyb-taghayyaba',
			lemma: 'تَغَيَّبَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'tidak hadir; absen (dari)',
			link: 'Bentuk V (تَفَعَّلَ) di sini dipakai untuk tidak hadir. Lane merujuk تَغَيَّبَ ke غَابَ, dan data Wiktionary memberi arti “tidak hadir (dari)”.',
			sources: [verb('تغيب-V-1', true), L(1482), w],
			confidence: 'high'
		},
		{
			id: 'ghyb-ightaba',
			lemma: 'اِغْتَابَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'menggunjing; membicarakan keburukan seseorang di belakangnya',
			link: 'Bentuk VIII (اِفْتَعَلَ) dari akar ini. Lane menandai arti “di belakangnya, saat ia tidak hadir” sebagai makna utamanya, sehingga pembicaraan itu terjadi ketika orangnya tidak ada.',
			awaitsUstadz: true,
			note: 'Penjelasan secara bahasa; kata ini juga istilah keagamaan dan kata kerjanya ada dalam ayat Al-Qur’an, sehingga menunggu ustadz.',
			sources: [verb('اغتاب-VIII-1', true), L(1484), w],
			confidence: 'high'
		},
		{
			id: 'ghyb-ightiyab',
			lemma: 'اِغْتِيَاب',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pergunjingan; perbuatan menggunjing',
			link: 'Maṣdar dari اِغْتَابَ menurut data kata kerja Wiktionary.',
			awaitsUstadz: true,
			note: 'Penjelasan secara bahasa; kata ini juga istilah keagamaan dan menunggu ustadz.',
			sources: [verb('اغتاب-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'ghyb-ghibah',
			lemma: 'غِيبَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'gunjingan; perkataan buruk tentang seseorang di belakangnya',
			link: 'Lane menyebutnya kata benda dari اِغْتَابَهُ, yaitu perkataan buruk tentang seseorang saat ia tidak hadir. Ibnu Fāris menyebut الغِيبَة dari asal yang sama karena ia hanya diucapkan ketika orangnya tidak ada.',
			awaitsUstadz: true,
			note: 'Penjelasan secara bahasa; kata ini juga istilah keagamaan dan menunggu ustadz. Lane menyebutnya kata benda dari اِغْتَابَ, bukan maṣdar dari غَابَ; jenisnya dibiarkan belum ditentukan.',
			sources: [L(1490), maqayisRef(4, 403, 'غيب')],
			confidence: 'medium'
		},
		{
			id: 'ghyb-ghaybah',
			lemma: 'غَيْبَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			glossId: 'ketidakhadiran; keadaan tidak ada',
			link: 'Lane mencatat غَيْبَة sebagai bentuk maṣdar غَابَ yang paling umum dipakai, dan memberi contoh أَطَلْتَ غَيْبَتَكَ (engkau memperlama ketidakhadiranmu).',
			kindEvidence: L(1478),
			sources: [L(1478), L(1489), verb('غاب-1'), maqayisRef(4, 403, 'غيب')],
			confidence: 'high'
		},
		{
			id: 'ghyb-ghaybubah',
			lemma: 'غَيْبُوبَة',
			kind: 'masdar',
			pattern: 'فَعْلُولَة',
			glossId: 'ketidakhadiran; terbenamnya (matahari)',
			link: 'Lane mendaftarkannya di antara bentuk maṣdar غَابَ, dan sebagai maṣdar untuk matahari yang terbenam (غَابَتِ الشَّمْسُ).',
			kindEvidence: L(1478),
			note: 'Lane mencatat perbedaan pendapat tentang wazannya: فَعْلُولَة menurut sebagian, atau فَيْعَلُولَة (asalnya غَيَّبُوبَة) menurut yang lain.',
			sources: [L(1478)],
			confidence: 'medium'
		},
		{
			id: 'ghyb-ghiyab',
			lemma: 'غِيَاب',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId: 'ketidakhadiran',
			link: 'Lane mendaftarkan غِيَاب (dan غَيَاب) di antara bentuk maṣdar غَابَ. Data Wiktionary juga mendaftarkannya sebagai maṣdar.',
			kindEvidence: L(1478),
			sources: [L(1478), verb('غاب-1')],
			confidence: 'high'
		},
		{
			id: 'ghyb-ghayb',
			lemma: 'غَيْب',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'yang tidak tampak; yang tersembunyi dari seseorang',
			link: 'Ibnu Fāris menyebut الغَيْب sebagai apa yang tertutup (مَا غَابَ). Lane mendaftarkan غَيْب sebagai maṣdar غَابَ dan menerangkan bahwa ia dipakai untuk apa pun yang tidak tampak atau tersembunyi dari seseorang, seolah maṣdar yang dipakai dengan arti pelaku.',
			note: 'Penjelasan secara bahasa. Kata ini juga muncul dalam konteks keagamaan; penjelasan itu menunggu ustadz.',
			awaitsUstadz: true,
			kindEvidence: L(1478),
			sources: [L(1486), L(1478), maqayisRef(4, 403, 'غيب'), verb('غاب-1'), w],
			confidence: 'high'
		},
		{
			id: 'ghyb-gha-ib',
			lemma: 'غَائِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang tidak hadir; yang jauh; yang tersembunyi',
			link: 'Pelaku dari غَابَ. Lane menyebutnya isim fā‘il dari bentuk I dengan arti tidak hadir, jauh, atau tersembunyi dari jangkauan pancaindra atau akal.',
			sources: [L(1495), verb('غاب-1'), w],
			confidence: 'high'
		},
		{
			id: 'ghyb-maghib',
			lemma: 'مَغِيب',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعِل',
			glossId: 'tempat dan waktu terbenam (matahari, bulan)',
			link: 'Lane menyebutnya maṣdar dan juga nama tempat dan waktu: tempat serta waktu terbenamnya matahari dan bulan. Ibnu Fāris memakai غَابَتِ الشَّمْسُ sebagai contoh sesuatu yang hilang dari pandangan.',
			kindEvidence: L(1496),
			sources: [L(1496), L(1478), maqayisRef(4, 403, 'غيب')],
			confidence: 'medium'
		},
		{
			id: 'ghyb-mughibah',
			lemma: 'مُغِيبَة',
			kind: 'isim-fail',
			pattern: 'مُفْعِلَة',
			verbForm: 4,
			glossId: 'perempuan yang suaminya sedang tidak ada di rumah',
			link: 'Ibnu Fāris menyebut أَغَابَتِ المَرْأَةُ فَهِيَ مُغِيبَةٌ, yaitu perempuan yang suaminya tidak hadir. Lane mencatat arti yang sama untuk bentuk IV أَغَابَتْ.',
			sources: [L(1497), L(1481), maqayisRef(4, 403, 'غيب')],
			confidence: 'medium'
		},
		{
			id: 'ghyb-aghabat',
			lemma: 'أَغَابَتْ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: '(perempuan) ditinggal pergi suaminya',
			link: 'Bentuk IV (أَفْعَلَ) di sini menyatakan perempuan yang suaminya atau salah satu anggota keluarganya tidak hadir. Lane mencatat arti itu, dan Ibnu Fāris menulis وأغابت المرأة فهي مغيبة.',
			note: 'Lane dan Ibnu Fāris mencatat bentuk ini dalam bentuk lampau perempuan karena kata kerjanya dipakai dengan subjek perempuan. Wazan ditulis dalam bentuk dasarnya, أَفْعَلَ; تْ di akhir lema adalah penanda pelaku perempuan.',
			sources: [L(1481), maqayisRef(4, 403, 'غيب')],
			confidence: 'medium'
		},
		{
			id: 'ghyb-ghabah',
			lemma: 'غَابَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَلَة',
			glossId: 'hutan kecil; semak belukar yang rapat; rumpun buluh',
			note: 'Menurut Lane (dari al-Miṣbāḥ) asalnya غَيَبَة berpola فَعَلَة, lalu ي menjadi alif. Sumber tidak menetapkan jenis katanya.',
			link: 'Ibnu Fāris menyebut الغَابَة sebagai الأَجَمَة (rumpun lebat) dan mengatakan ia dinamai demikian karena sesuatu tersembunyi di dalamnya. Lane mengutip penjelasan serupa: pepohonan rapat yang menutupi isinya.',
			sources: [L(1488), maqayisRef(4, 403, 'غيب'), w],
			confidence: 'high'
		},
		{
			id: 'ghyb-ghayabah',
			lemma: 'غَيَابَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَالَة',
			glossId: 'bagian yang menutupi sesuatu; dasar sumur atau lembah',
			link: 'Lane mencatat غَيَابَة sebagai bagian dari sesuatu yang menutupi atau menyembunyikan, dan dari situ dasar sumur (جُبّ) atau lembah. Ibnu Fāris menyebut غَيَابَة dengan ayat kisah Yusuf sebagai contoh tempat cekung yang tak terlihat.',
			note: 'Penjelasan secara bahasa; kata ini ada dalam ayat Al-Qur’an dan menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(1494), maqayisRef(4, 403, 'غيب')],
			confidence: 'medium'
		}
	]
};
