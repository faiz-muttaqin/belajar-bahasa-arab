import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('afw', 'عفو');
const L = (entry: number) => lane('u_E0', entry);
const M = (page: number) => maqayisRef(4, page, 'عفو');

/**
 * ع ف و: meninggalkan, membiarkan, lalu menghapus dan memaafkan; Ibnu Fāris memisahkan satu asal
 * lagi, yaitu mencari. Akar lemah (huruf akhir و): wazan ditulis eksplisit.
 */
export const afw: RootFamily = {
	root: 'عفو',
	slug: 'afw',
	core: {
		short:
			'Menurut Ibnu Fāris: meninggalkan dan membiarkan, termasuk menghapus dan memaafkan; ia menyebut satu asal lagi: mencari.',
		id: 'Ibnu Fāris menyebut dua asal untuk akar ع ف و (العين والفاء والحرف المعتل أصلان): yang pertama menunjukkan ترك الشيء, meninggalkan sesuatu, dan yang kedua طلبه, mencarinya. Ia menulis bahwa cabang-cabangnya banyak dan maknanya tidak berjauhan. Asal pertama memuat عفو الله عن خلقه (meninggalkan mereka tanpa menghukum), العافية (دفاع الله عن العبد, pembelaan Allah bagi hamba), الاستعفاء (meminta dibebaskan dari suatu urusan), العفو sebagai tempat yang tidak diinjak, dan عفا بمعنى درس (terhapus karena dibiarkan). Asal kedua adalah الطلب; dalam kutipan dari al-Khalīl ia menulis bahwa العفاة adalah para pencari kebaikan (طلاب المعروف), yang juga disebut المعتفون. Dalam bagian asal kedua ia menulis bahwa bila kebaikan (المعروف) yang dicari itu adalah العفو, kedua asal kembali ke satu makna, yaitu الترك. Lane memuat arti-arti itu dalam satu artikel: عَفَا sebagai terhapus dan lenyap, عَفَا ٱللّٰهُ عَنْكَ sebagai “semoga Allah menghapus (dosamu)” menurut sebagian orang, عَافَاهُ ٱللّٰهُ sebagai memberinya perlindungan dari penyakit dan ujian, serta عَافٍ sebagai tamu atau pencari kebaikan. Lane mencatat ketidaksepakatan tentang arti dasar عَفْو: MF menyebutnya التَّرْك, sedangkan kurung siku Lane sendiri menyimpulkan menghapus untuk dosa. Wiktionary hanya mencatat bahwa akar ini berkaitan dengan pengampunan. Karena itu cabang di bawah diberi nomor asal menurut urutan Ibnu Fāris. Kata keagamaan seperti عَفُوّ dan عَافِيَة dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَرْكُ الشَّيْءِ',
		senses: ['meninggalkan, membiarkan, dan menghapus, termasuk memaafkan', 'mencari kebaikan'],
		quotes: [
			maqayis(
				4,
				56,
				'عفو',
				'العين والفاء والحرف المعتل أصلان يدل أحدهما على ترك الشيء، والآخر على طلبه.'
			),
			maqayis(4, 61, 'عفو', 'فالأصلان يرجعان إلى معنى، وهو الترك'),
			laneQuote('u_E0', 2161, 'It was, or became, effaced, erased, rased, or obliterated'),
			laneQuote('u_E0', 2182, 'and any seeker, or demander, of a favour or bounty'),
			wiktQuote('afw', 'عفو', 'related to forgiveness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'afw-afa',
			lemma: 'عَفَا',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'terhapus; hilang bekasnya; memaafkan (dengan عَنْ)',
			link: 'Lane mencatat arti pertama عَفَا sebagai terhapus atau lenyap, misalnya عَفَا الأَثَرُ, “bekas jejak terhapus”. Ibnu Fāris menyebut sesuatu yang dibiarkan, tidak dirawat dan tidak ditempati sampai bekasnya samar sebagai عفا: درس, dan menukil Al-Khalīl bahwa orang yang pantas dihukum lalu dibiarkan berarti عفوت عنه; semuanya ia kembalikan pada الترك, “meninggalkan”. Lane mencatat عَفَوْتُ عَنْ ذَنْبِهِ sebagai “aku meninggalkannya dan tidak menghukumnya” (Ṣiḥāḥ), dan عَفَا ٱللّٰهُ عَنْكَ sebagai “semoga Allah menghapus (dosamu)” menurut sebagian orang. Data kata kerja Wiktionary mencatat arti menghapus kesalahan lampau dan memaafkan.',
			senseIndex: 0,
			sources: [L(2161), verb('عفا-1'), M(56), M(58), w],
			confidence: 'high'
		},
		{
			id: 'afw-afw',
			lemma: 'عَفْو',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'pemaafan; penghapusan (kesalahan); ampunan',
			link: 'Maṣdar bentuk I tidak punya satu pola yang menetapkan arah makna (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), jadi pola فَعْل tidak dipakai untuk menarik arti; arti pemaafan mengikuti sumber. Ibnu Fāris menulis العفو: عفو الله عن خلقه، وذلك تركه إياهم فلا يعاقبهم, “pemaafan Allah atas makhluk-Nya, yaitu Ia membiarkan mereka dan tidak menghukum mereka, sebagai karunia”. Lane mencatat عَفْو sebagai salah satu maṣdar عَفَا, dan العَفْو sebagai pemalingan dari pelaku kesalahan (الصَّفْح) serta melepaskan hukuman bagi yang pantas menerimanya (K). Kalimat dalam kurung siku Lane menyimpulkan bahwa arti dasarnya untuk dosa adalah menghapus; itu simpulan Lane sendiri. Wiktionary mencatat maṣdar عَفْو dengan arti pengampunan dan penghapusan dosa.',
			kindEvidence: L(2161),
			awaitsUstadz: true,
			note: 'Lane juga mengutip hadis سَلُوا ٱللّٰهَ العَفْوَ; penjelasan keagamaan menunggu tinjauan ustadz. Di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(2161), M(56), verb('عفا-1'), w],
			confidence: 'high'
		},
		{
			id: 'afw-afw-surplus',
			lemma: 'عَفْو',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'tanah yang belum diinjak; kelebihan harta; yang diberikan tanpa diminta',
			link: 'Ibnu Fāris menulis العفو: المكان الذي لم يوطأ, “tempat yang belum diinjak”, dan menjelaskan عفا dalam arti terhapus sebagai sesuatu yang dibiarkan; ia juga menukil أعطيته المال عفوا, “aku memberinya harta tanpa diminta”. Lane mencatat tanah yang tidak ada bekas jalan atau penghuninya, kelebihan harta yang tersisa dari yang dibelanjakan, dan pemberian tanpa diminta. Sumber yang dikutip tidak menetapkan jenis kata ini.',
			senseIndex: 0,
			sources: [L(2171), M(58), M(61)],
			confidence: 'high'
		},
		{
			id: 'afw-afuww',
			lemma: 'عَفُوّ',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'sangat pemaaf; yang banyak memaafkan',
			link: 'Pola فَعُول pada umumnya menyatakan sifat yang kuat atau berulang (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sini mengikuti arah itu. Lane (Ṣiḥāḥ) mencatat العَفُوُّ sebagai orang yang banyak memaafkan, dan (TA) bahwa kata ini salah satu nama Allah. Penjelasan keagamaannya menunggu ustadz.',
			kindEvidence: L(2178),
			awaitsUstadz: true,
			note: 'Kata ini salah satu Asmaul Husna dan dipakai dalam doa; di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(2178)],
			confidence: 'medium'
		},
		{
			id: 'afw-afiyah',
			lemma: 'عَافِيَة',
			kind: 'masdar',
			pattern: 'فَاعِلَة',
			glossId: 'keselamatan dan kesehatan; perlindungan dari penyakit dan ujian',
			link: 'Pola فَاعِلَة pada umumnya menunjukkan pelaku perempuan atau sifat (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti afiat di sumber bukan pelaku, jadi arti di sini tidak mengikuti arah umum wazan ini. Ibnu Fāris menulis ومن الباب العافية: دفاع الله تعالى عن العبد, “dari bab ini عافية, yaitu pembelaan Allah terhadap hamba”, di bawah asal pertama. Lane mencatat عَافِيَة sebagai kata benda dari عَافَاهُ ٱللّٰهُ yang dipakai sebagai pengganti maṣdar (Ṣiḥāḥ), atau juga maṣdar (Misbāh), berarti kesehatan dan keselamatan; Lane juga menyebut bahwa عَافِيَة adalah pembelaan Allah atas seseorang dari penyakit dan ujian (K).',
			kindEvidence: L(2163),
			awaitsUstadz: true,
			note: 'Kata ini dipakai dalam doa; di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(2183), L(2163), M(57), w],
			confidence: 'high'
		},
		{
			id: 'afw-afa-iii',
			lemma: 'عَافَى',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId:
				'memberi afiat (kesehatan dan keselamatan); melindungi dari yang buruk; menyembuhkan',
			link: 'Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sini sejalan: memberi afiat kepada seseorang. Namun Ibnu Fāris menulis وأعفاه الله بمعنى عافاه, jadi bentuk IV memuat arti yang sama, dan arah umum wazan tidak dipakai untuk membedakan keduanya. Ibnu Fāris menulis تقول عافاه الله من مكروهه, “Allah memberinya afiat dari hal yang tidak disukainya”. Lane mencatat عَافَاهُ ٱللّٰهُ مِنَ المَكْرُوهِ sebagai Allah memberinya perlindungan dari penyakit dan ujian (K), atau menghapus penyakit dan dosa darinya (Misbāh).',
			awaitsUstadz: true,
			note: 'Kata ini dipakai dalam doa; di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(2163), verb('عافى-III-1', true), M(57), w],
			confidence: 'high'
		},
		{
			id: 'afw-muafah',
			lemma: 'مُعَافَاة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'pemberian afiat; keadaan sehat dan selamat',
			link: 'Maṣdar bentuk III. Pola مُفَاعَلَة mengikuti arah bentuk III, perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti memberi afiat kepada seseorang sejalan dengan arah itu. Ibnu Fāris menulis وهو يعافيه معافاة, dan Lane mencatat مُعَافَاة sebagai maṣdar عَافَاهُ (K). Lane juga mencatat مُعَافَاة sebagai Allah melindungimu dari orang lain dan melindungi mereka darimu (K, TA), dan menurut sebagian orang sebagai saling memaafkan.',
			awaitsUstadz: true,
			note: 'Kata ini dipakai dalam doa; di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(2163), verb('عافى-III-1', true), M(57)],
			confidence: 'high'
		},
		{
			id: 'afw-afa-iv',
			lemma: 'أَعْفَى',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membebaskan seseorang dari suatu urusan; mengecualikan',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti membuat seseorang terbebas dari sesuatu sejalan dengan itu. Lane dan Ibnu Fāris juga menyamakan أَعْفَاهُ dengan عَافَاهُ (bentuk III), sehingga arah umum wazan tidak membedakan keduanya. Lane mencatat اعفاهُ مِنَ الأَمْرِ sebagai membebaskannya dari urusan itu, dengan contoh أَعْفِنِي مِنَ الخُرُوجِ مَعَكَ, “bebaskan aku dari ikut keluar bersamamu”. Ibnu Fāris menulis وأعفاه الله بمعنى عافاه.',
			senseIndex: 0,
			sources: [L(2164), verb('أعفى-IV-1', true), M(57), w],
			confidence: 'high'
		},
		{
			id: 'afw-istafa',
			lemma: 'اِسْتَعْفَى',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta dibebaskan dari suatu urusan yang memberatkan',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sini mengikuti arah itu. Ibnu Fāris menulis والاستعفاء: أن تطلب إلى من يكلفك أمرا أن يعفيك منه, “meminta kepada orang yang membebanimu suatu urusan agar membebaskanmu darinya”, dan Lane mencatat arti yang sama untuk الاستِعْفَاء (K).',
			note: 'Data kata kerja Wiktionary menambahkan arti meminta maaf, meminta penangguhan, dan mengundurkan diri; arti itu tidak ada di Lane.',
			senseIndex: 0,
			sources: [L(2168), verb('استعفى-X-1', true), M(57), w],
			confidence: 'high'
		},
		{
			id: 'afw-tafa',
			lemma: 'تَعَافَى',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling memaafkan atau saling melepaskan hukuman; pulih; sembuh',
			link: 'Bentuk VI (تَفَاعَلَ) pada umumnya menyatakan timbal balik (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat التَّعَافِي sebagai saling memaafkan, yaitu saling berpaling dari menghukum, dan تَعَافَوُا الحُدُودَ فِيمَا بَيْنَكُمْ sebagai “lepaskanlah hukuman had di antara kamu”; arti itu mengikuti arah timbal balik. Lane (KL) dan data kata kerja Wiktionary mencatat arti memperoleh kesehatan atau pulih, yang tidak mengikuti arah timbal balik.',
			senseIndex: 0,
			sources: [L(2166), verb('تعافى-VI-1', true)],
			confidence: 'medium'
		},
		{
			id: 'afw-afin',
			lemma: 'عَافٍ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang terhapus; yang hilang bekasnya',
			link: 'Isim fā‘il dari عَفَا. Lane mencatat عَافٍ sebagai yang terhapus atau lenyap bekasnya; keterangan dalam kurung siku Lane menyebutnya partisip aktif kata kerja dasar. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif عَفَا. Lane memuat arti lain عَافٍ yang masuk asal kedua; lihat مُعْتَفٍ.',
			senseIndex: 0,
			sources: [L(2182), verb('عفا-1')],
			confidence: 'high'
		},
		{
			id: 'afw-mutafin',
			lemma: 'مُعْتَفٍ',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'pencari kebaikan, pemberian, atau rezeki; tamu',
			link: 'Asal kedua. Ibnu Fāris menukil al-Khalīl: إن العفاة طلاب المعروف، وهم المعتفون أيضا, “al-ʿufāh adalah para pencari kebaikan, dan mereka juga disebut al-muʿtafūn”. Lane mencatat عَافٍ sebagai tamu dan setiap pencari kebaikan atau rezeki, dan menyebutnya sama dengan مُعْتَفٍ.',
			senseIndex: 1,
			sources: [L(2187), L(2182), M(61)],
			confidence: 'high'
		},
		{
			id: 'afw-iftafa',
			lemma: 'اِعْتَفَى',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mendatangi seseorang untuk meminta kebaikan atau pemberiannya',
			link: 'Asal kedua. Sesudah nukilan al-Khalīl, Ibnu Fāris menulis يقال: اعتفيت فلانا، إذا طلبت معروفه وفضله, “aku meminta kebaikan dan karunia fulan”; teksnya tidak memisahkan apakah kalimat ini masih bagian dari kutipan al-Khalīl. Lane mencatat عَفَوْتُهُ dan اِعْتَفَيْتُهُ sebagai mendatanginya untuk meminta kebaikannya (Ṣiḥāḥ).',
			senseIndex: 1,
			sources: [L(2161), M(61)],
			confidence: 'high'
		},
		{
			id: 'afw-afa-un',
			lemma: 'عَفَاء',
			kind: 'masdar',
			pattern: 'فَعَال',
			glossId: 'hal terhapus atau lenyap; (dalam Lane juga) debu',
			link: 'Maṣdar bentuk I tidak punya satu pola yang menetapkan arah makna (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), jadi pola فَعَال tidak dipakai untuk menarik arti; arti mengikuti sumber. Lane mencatat عَفَآء sebagai salah satu maṣdar عَفَا (Ṣiḥāḥ, Misbāh, K). Pada entrinya sendiri, keterangan dalam kurung siku Lane menyebutnya dipakai sebagai kata benda untuk keadaan terhapus dan binasa, dan Lane (Ṣiḥāḥ, K) mencatatnya juga sebagai debu. Ibnu Fāris menulis ومن هذا الباب قولهم: عليه العفاء, lalu menukil bahwa sebagian orang menafsirkan العفاء sebagai tanah atau debu; bila benar, ia menilainya tanah yang dibiarkan dan tidak diinjak.',
			kindEvidence: L(2161),
			senseIndex: 0,
			sources: [L(2176), L(2161), M(58)],
			confidence: 'high'
		},
		{
			id: 'afw-mafuw',
			lemma: 'مَعْفُوّ',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dimaafkan; yang dihapus',
			link: 'Isim maf‘ūl dari عَفَا. Data kata kerja Wiktionary mencatat مَعْفُوّ sebagai partisip pasif عَفَا (menghapus kesalahan lampau, memaafkan).',
			senseIndex: 0,
			sources: [verb('عفا-1')],
			confidence: 'medium'
		},
		{
			id: 'afw-iafa',
			lemma: 'إِعْفَاء',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pembebasan (dari suatu urusan); pengecualian',
			link: 'Maṣdar bentuk IV. Pola إِفْعَال mengikuti arah bentuk IV, menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti membuat seseorang terbebas dari sesuatu sejalan dengan arah itu. Lane menyebut الإِعْفَآء (TA), dan اعفاهُ مِنَ الأَمْرِ sebagai membebaskannya dari urusan itu (K), dan keterangan dalam kurung siku Lane menyebutnya maṣdar bentuk IV أَعْفَى; data kata kerja Wiktionary mencatat إِعْفَاء sebagai maṣdar أَعْفَى (membebaskan dari).',
			senseIndex: 0,
			sources: [L(2183), L(2164), verb('أعفى-IV-1', true)],
			confidence: 'high'
		}
	]
};
