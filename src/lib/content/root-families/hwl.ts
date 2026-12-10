import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('hwl', 'حول');
const L = (entry: number) => lane('u_H0', entry);
const M = maqayisRef(2, 121, 'حول');

/**
 * ح و ل: bergerak dalam putaran dan berganti keadaan. Akar lemah (huruf tengah و): wazan ditulis
 * eksplisit. Ibnu Fāris menyebut satu asal; artikel Lane jauh lebih lebar, jadi cabang dikelompokkan
 * dalam kelompok arti yang disebut dalam teks `link`, bukan sebagai asal yang dipisahkan sumber.
 */
export const hwl: RootFamily = {
	root: 'حول',
	slug: 'hwl',
	core: {
		short:
			'Bergerak dalam putaran dan berganti keadaan; dalam entri yang sama Ibnu Fāris menyebut bergerak, berubah keadaan, tahun, dan daya upaya. Artikel Lane memuat banyak arti lain.',
		id: 'Ibnu Fāris menyebut akar ح و ل sebagai satu asal (الحاء والواو واللام أصل واحد), yaitu تحرك في دور, bergerak dalam putaran. Dalam entri yang sama ia menyebut الحول (tahun, karena ia berputar), حال الرجل في متن فرسه (melompat ke punggung kudanya), حال الشخص يحول إذا تحرك (sosok bergerak) dan كذلك كل متحول عن حالة (begitu pula segala yang beralih dari suatu keadaan), serta الحيلة والحويل والمحاولة, yang ia nilai berasal dari satu jalur karena orang berputar di sekitar sesuatu untuk menjangkaunya. Artikel Lane untuk akar ini sangat panjang (54 entri) dan memuat lebih banyak arti daripada entri Ibnu Fāris: berubah dan berpindah, tahun, keadaan, daya upaya (حيلة), berada di antara dua hal sebagai penghalang, kekuatan (حَوْل dalam لا حول ولا قوة), sekeliling (حَوْل), dan juling. Wiktionary hanya menulis bahwa akar ini membentuk kata yang berkaitan dengan perubahan. Karena arti-arti itu sulit diikat satu kalimat, cabang di bawah dikelompokkan dalam enam kelompok arti: berubah, berpindah, dan berputar (termasuk tahun dan keadaan); daya upaya; menghalangi; kekuatan dan daya; sekeliling; juling. Setiap cabang diberi frasa “Kelompok arti: ...” dengan salah satu nama itu, dan cabang yang artinya masuk dua kelompok memuat dua frasa. Pengelompokan itu disusun penyusun halaman ini mengikuti sebaran arti dalam artikel Lane; itu bukan pembagian asal oleh Ibnu Fāris, yang menyebut satu asal. Arti menghalangi, kekuatan, sekeliling, dan juling tidak dibahas dalam entri Ibnu Fāris yang disalin di sini, dan hubungannya dengan gerak berputar tidak dinyatakan sumber kecuali bila disebut pada cabangnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'تَحَرُّكٌ فِي دَوْرٍ',
		quotes: [
			maqayis(2, 121, 'حول', 'الحاء والواو واللام أصل واحد، وهو تحرك في دور.'),
			maqayis(2, 121, 'حول', 'والحيلة والحويل والمحاولة من طريق واحد'),
			laneQuote('u_H0', 2918, 'It (a thing) became altered, transmuted, or changed'),
			wiktQuote('hwl', 'حول', 'forms words relating to change')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'hwl-hala',
			lemma: 'حَالَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berubah; beralih dari keadaannya; bergeser dari tempatnya',
			link: 'Lane mencatat arti pertama حَالَ sebagai sesuatu berubah atau beralih dari keadaannya, dan juga bergeser dari tempatnya. Ibnu Fāris menulis وحال الشخص يحول، إذا تحرك، وكذلك كل متحول عن حالة, “sosok itu bergerak, begitu pula segala yang beralih dari suatu keadaan”, dan membuka entrinya dengan asal “bergerak dalam putaran”. Huruf و di tengah tampak sebagai alif pada حَالَ. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2918), verb('حال-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'hwl-hala-intervene',
			lemma: 'حَالَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berada di antara dua hal sebagai penghalang; menghalangi',
			link: 'Lane mencatat حَالَ الشَّيْءُ بَيْنِي وَبَيْنَكَ sebagai sesuatu yang berada di antara sebagai pemisah atau penghalang, dengan contoh حَالَ النَّهْرُ بَيْنَنَا, “sungai menjadi penghalang di antara kita”. Ibnu Fāris tidak membahas arti ini dalam entri yang disalin; sumber yang dikutip tidak menjelaskan hubungannya dengan gerak berputar. Kelompok arti: menghalangi.',
			sources: [L(2918), verb('حال-2'), w],
			confidence: 'high'
		},
		{
			id: 'hwl-hawwala',
			lemma: 'حَوَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengubah; memindahkan; mengalihkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); di sini arti: membuat sesuatu berubah atau berpindah. Lane mencatat حَوَّلَهُ sebagai mengubahnya, dan sebagai memindahkannya dari satu tempat ke tempat lain; arti itu mengikuti arah umum wazan ini. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2919), verb('حول-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hwl-tahawwala',
			lemma: 'تَحَوَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'berubah; berpindah; bergeser',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber (berubah, berpindah) sejalan dengan arah menjadi lain, tidak dengan arah berusaha. Lane menyamakan تَحَوَّلَ dengan حَالَ (berubah), dan mencatat arti bergeser atau berpindah dari satu tempat ke tempat lain. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2922), L(2918), verb('تحول-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hwl-ahala',
			lemma: 'أَحَالَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mengalihkan (penagih atau tagihan) kepada orang lain; mengubah; memindahkan',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris): membuat sesuatu beralih. Lane mencatat أَحَالَ الغَرِيمَ sebagai mengalihkan penagih dari dirinya kepada orang lain untuk pembayaran, dan أَحَالَهُ sebagai mengubah atau memindahkannya (lihat bentuk II). Lane dan data kata kerja Wiktionary juga memuat arti lain bentuk ini, misalnya menyerang dengan cambuk, dan tahun yang genap atau berlalu (lihat حَوْل); arti itu tidak dimuat di sini. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2921), verb('أحال-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hwl-tahwil',
			lemma: 'تَحْوِيل',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pengubahan; pemindahan; pengalihan',
			link: 'Maṣdar bentuk II. Pola تَفْعِيل mengikuti arah bentuk II, membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti pengubahan atau pemindahan sejalan dengan arah itu. Lane mencatat تَحْوِيلٌ sebagai maṣdar حَوَّلَهُ (mengubah, memindahkan), dan data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk II. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2919), verb('حول-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'hwl-muhawwil',
			lemma: 'مُحَوِّل',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang mengubah; yang memindahkan',
			link: 'Isim fā‘il bentuk II dari حَوَّلَ: yang melakukan perubahan atau pemindahan. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk II. Kelompok arti: berubah, berpindah, dan berputar.',
			note: 'Lane memuat مُحَوِّلٌ untuk arti lain, yaitu unta betina yang tidak bunting; arti itu tidak dimuat di sini.',
			sources: [verb('حول-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'hwl-hawl-year',
			lemma: 'حَوْل',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'tahun; (sebagai maṣdar حَالَ) hal berubah',
			link: 'Ibnu Fāris menulis فالحول العام، وذلك أنه يحول، أي يدور, “tahun, karena ia berputar”. Lane mencatat ḥawl sebagai tahun, dinamai demikian karena pergantiannya dan peredaran matahari di tempat terbit dan terbenamnya (Ar-Rāghib), atau karena tanaman mencapai kekuatan penuh dalam masa itu (Al-Ḥarrālī). Lane (Misbāh) mencatatnya sebagai maṣdar yang dipakai sebagai kata benda biasa, dan pada entri حَالَ mencatat حَوْل sebagai maṣdar arti berubah. Maṣdar bentuk I tidak punya satu pola yang menetapkan arah makna (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), jadi pola فَعْل tidak dipakai untuk menarik arti; arti tahun mengikuti sumber. Kelompok arti: berubah, berpindah, dan berputar.',
			kindEvidence: L(2928),
			sources: [L(2928), L(2918), M, w],
			confidence: 'high'
		},
		{
			id: 'hwl-hawl-power',
			lemma: 'حَوْل',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'kekuatan; daya',
			link: 'Lane mencatat حَوْل sebagai kekuatan atau daya (قُوَّة), seperti حِيلَة, dan menyebut ungkapan dalam hadis لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ العَلِيِّ العَظِيمِ. Atas حَوْل di ungkapan itu Lane memuat tiga keterangan: menurut Ar-Rāghib, kekuatan pada jiwa, badan, dan perolehan; menurut Abū Haytham, gerak, sehingga maknanya “tidak ada gerak dan kemampuan kecuali dengan kehendak Allah”; dan menurut sebagian orang (Misbāh), peralihan dari maksiat. Ibnu Fāris tidak membahas arti ini dalam entri yang disalin. Kelompok arti: kekuatan dan daya.',
			awaitsUstadz: true,
			note: 'Ungkapan ini bacaan dzikir; penjelasan keagamaannya menunggu tinjauan ustadz. Di sini hanya arti bahasa menurut Lane.',
			sources: [L(2928), w],
			confidence: 'high'
		},
		{
			id: 'hwl-hawla-around',
			lemma: 'حَوْلَ',
			kind: 'belum-ditentukan',
			glossId: 'di sekeliling; di sekitar',
			link: 'Lane mencatat حَوْلُ الشَّيْءِ sebagai sisi samping tempat sesuatu dapat bergeser (Ar-Rāghib), atau lingkungannya (Misbāh), dengan contoh قَعَدُوا حَوْلَهُ, “mereka duduk di sekelilingnya”. Wiktionary mendaftarkan حَوْلَ sebagai preposisi. Ibnu Fāris tidak membahas arti ini dalam entri yang disalin. Kelompok arti: sekeliling.',
			awaitsUstadz: true,
			note: 'Lane juga mencatat حَوَالَيْنَا dalam sebuah hadis tentang doa; bacaan doa itu menunggu tinjauan ustadz.',
			sources: [L(2928), w],
			confidence: 'high'
		},
		{
			id: 'hwl-hailulah',
			lemma: 'حَيْلُولَة',
			kind: 'masdar',
			pattern: 'فَيْعُولَة',
			glossId: 'hal berada di antara sehingga menghalangi',
			link: 'Lane mencatat حَيْلُولَة sebagai maṣdar حَالَ dalam arti menjadi penghalang di antara dua hal (menurut Mughrib dan Misbāh); keterangan bentuk asalnya dalam kurung siku adalah tambahan Lane sendiri. Data kata kerja Wiktionary dan Wiktionary Appendix juga mencatatnya sebagai maṣdar. Kelompok arti: menghalangi.',
			kindEvidence: L(2918),
			sources: [L(2918), verb('حال-2'), w],
			confidence: 'high'
		},
		{
			id: 'hwl-hail',
			lemma: 'حَائِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang berubah; sesuatu yang menjadi penghalang di antara dua hal',
			link: 'Isim fā‘il dari حَالَ. Lane mencatat حَائِلٌ sebagai yang berubah, terutama warnanya, dan juga sebagai sesuatu yang berada sebagai pemisah atau penghalang di antara dua hal. Lane memuat pula arti unta betina atau betina lain yang tidak bunting dalam setahun; arti itu tidak dimuat di sini. Kelompok arti: berubah, berpindah, dan berputar. Kelompok arti: menghalangi.',
			sources: [L(2954), verb('حال-1'), verb('حال-2'), w],
			confidence: 'high'
		},
		{
			id: 'hwl-hilah',
			lemma: 'حِيلَة',
			kind: 'masdar',
			pattern: 'فِعْلَة',
			glossId: 'daya upaya; akal atau siasat untuk mencapai tujuan; cara menghindar',
			link: 'Ibnu Fāris menyebut الحيلة والحويل والمحاولة dari satu jalur: orang berputar di sekitar sesuatu untuk menjangkaunya. Lane mencatat حِيلَة sebagai kecakapan dan kecerdikan dalam mengatur urusan, yaitu membolak-balik pikiran untuk menemukan jalan ke tujuan (Misbāh), dan sebagai cara beralih dari yang tidak disukai kepada yang disukai (KT). Menurut Ar-Rāghib, kata ini kebanyakan dipakai untuk hal yang mengandung dosa dan kadang untuk hal yang mengandung hikmah. Lane mencatat حِيلَة sebagai maṣdar dalam keterangan حَالَ (menurut Hamāsah), dan pada entrinya sendiri sebagai kata yang “dikatakan maṣdar”. Maṣdar bentuk I tidak punya satu pola yang menetapkan arah makna (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), jadi pola فِعْلَة tidak dipakai untuk menarik arti; arti daya upaya mengikuti sumber. Kelompok arti: daya upaya.',
			kindEvidence: L(2918),
			sources: [L(2936), L(2918), L(2923), M, w],
			confidence: 'high'
		},
		{
			id: 'hwl-hawala',
			lemma: 'حَاوَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berusaha mendapatkan; mencoba; menginginkan',
			link: 'Ibnu Fāris menyebut المحاولة satu jalur dengan الحيلة: orang berputar di sekitar sesuatu untuk menjangkaunya. Lane mencatat حَاوَلَهُ sebagai menginginkan dan mencarinya, atau mencarinya dengan siasat dan pengelolaan yang cerdik, yaitu dengan membolak-balik pikiran untuk menemukan jalan ke tujuan. Kelompok arti: daya upaya.',
			sources: [L(2920), verb('حاول-III-1', true), M, w],
			confidence: 'high'
		},
		{
			id: 'hwl-muhawalah',
			lemma: 'مُحَاوَلَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'usaha; percobaan; upaya mendapatkan sesuatu',
			link: 'Maṣdar bentuk III. Pola مُفَاعَلَة mengikuti arah bentuk III, perbuatan yang diarahkan kepada sesuatu atau orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti usaha yang diarahkan pada sesuatu yang hendak dijangkau sejalan dengan arah itu. Lane mencatat مُحَاوَلَةٌ sebagai maṣdar حَاوَلَهُ, dan Ibnu Fāris menyebutnya bersama الحيلة dan الحويل dari satu jalur. Kelompok arti: daya upaya.',
			sources: [L(2920), verb('حاول-III-1', true), M],
			confidence: 'high'
		},
		{
			id: 'hwl-ihtala',
			lemma: 'اِحْتَالَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId:
				'memakai siasat; berusaha dengan akal; (penagih utang) dialihkan penagihannya kepada orang lain',
			link: 'Lane mencatat اِحْتَالَ (dari الحِيلَة, menurut Ṣiḥāḥ) sebagai memakai ḥīlah, yaitu kecakapan dan kecerdikan mengatur urusan dengan membolak-balik pikiran untuk menemukan jalan ke tujuan. Lane juga mencatat اِحْتَالَ عَلَيْهِ بِالدَّيْنِ sebagai “dialihkan kepadanya untuk pembayaran utang”, dari الحَوَالَة. Kelompok arti: daya upaya. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2923), w],
			confidence: 'high'
		},
		{
			id: 'hwl-hawila',
			lemma: 'حَوِلَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'juling',
			link: 'Lane mencatat حَوِلَتْ عَيْنُهُ sebagai matanya juling, dan menyebut bahwa arti yang paling dikenal adalah bagian putih mata tampak di sudut luar dan bagian hitamnya dekat sudut dalam. Ibnu Fāris tidak membahas arti ini dalam entri yang disalin; sumber yang dikutip tidak menjelaskan hubungannya dengan gerak berputar. Kelompok arti: juling.',
			sources: [L(2918), verb('حول-1'), w],
			confidence: 'high'
		},
		{
			id: 'hwl-ahwal',
			lemma: 'أَحْوَل',
			kind: 'sifah-musyabbahah',
			pattern: 'أَفْعَل',
			glossId: 'juling',
			link: 'Lane mencatat bahwa sifat bagi orang yang matanya juling (حَوِلَتْ عَيْنُهُ) adalah أَحْوَلُ, dengan bentuk perempuan حَوْلَاءُ. Lane juga memuat هُوَ أَحْوَلُ مِنْكَ, “ia lebih banyak siasat daripada engkau”, yaitu arti ḥīlah. Kelompok arti: juling. Kelompok arti: daya upaya.',
			kindEvidence: L(2918),
			sources: [L(2918), L(2956), verb('حول-1'), w],
			confidence: 'high'
		},
		{
			id: 'hwl-istahala',
			lemma: 'اِسْتَحَالَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'berubah; menjadi mustahil; menganggap mustahil',
			link: 'Bentuk X (اِسْتَفْعَلَ) pada umumnya menyatakan meminta atau menganggap (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat اِسْتَحَالَ sebagai berubah, sama dengan حَالَ, yang tidak mengikuti arah “meminta”. Lane juga mencatat اِسْتَحَالَ sebagai menjadi مُحَال, dan sebagai menganggapnya مُحَال (menurut KL), yang mengikuti arah “menganggap”; Lane menambahkan arti memandang sosok untuk melihat apakah ia bergerak, seakan-akan mencari geraknya. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2925), L(2918), verb('استحال-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hwl-muhal',
			lemma: 'مُحَال',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'mustahil; tidak masuk akal; (ucapan) yang dibelokkan dari keadaan semestinya',
			link: 'Isim maf‘ūl bentuk IV dari أَحَالَ; data kata kerja Wiktionary mencatat مُحَال sebagai partisip pasifnya. Lane mencatat مُحَال sebagai sesuatu yang memuat dua hal yang saling bertentangan, misalnya satu benda berada di dua tempat sekaligus (Ar-Rāghib), yang tidak dapat dibayangkan wujudnya, dan sebagai ucapan yang dibelokkan dari jalannya (K). Lane juga mencatat مُحَالٌ عَلَيْهِ dan مُحَالٌ بِهِ pada arti pengalihan utang. Kelompok arti: berubah, berpindah, dan berputar.',
			kindEvidence: verb('أحال-IV-1', true),
			sources: [L(2960), verb('أحال-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'hwl-hal',
			lemma: 'حَال',
			kind: 'belum-ditentukan',
			glossId: 'keadaan; kondisi; (istilah tata bahasa) keterangan keadaan',
			link: 'Lane mencatat حَال sebagai keadaan atau kondisi sesuatu; kalimat dalam kurung siku Lane menambahkan bahwa keadaan itu dipandang dapat berubah. Lane juga mencatat حَالَات الدَّهْرِ dan أَحْوَالُهُ sebagai pergantian zaman atau nasib. Ibnu Fāris memakai kata حَالَة dalam kalimat “segala yang beralih dari suatu keadaan”. Sumber yang dikutip tidak menetapkan jenis kata ini. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2927), w],
			confidence: 'high'
		},
		{
			id: 'hwl-hawalah',
			lemma: 'حَوَالَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَالَة',
			glossId:
				'pengalihan utang atau tagihan dari satu orang kepada orang lain; pemindahan aliran dari satu sungai kecil ke yang lain',
			link: 'Lane mencatat حَوَالَة sebagai kata benda dari أَحَالَ عَلَيْهِ بِدَيْنِهِ, yaitu pengalihan tanggungan utang dari satu orang kepada orang lain (Mughrib, KT), dan sebagai pemindahan aliran dari satu sungai kecil ke yang lain (M, K). Kalimat dalam kurung siku Lane menyebut pemakaian masa kini sebagai surat perintah pembayaran. Lane juga mencatat arti “tanggung jawab”. Sumber yang dikutip menyebutnya kata benda, tanpa menetapkan jenis wazannya. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2948), w],
			confidence: 'high'
		},
		{
			id: 'hwl-tahawwul',
			lemma: 'تَحَوُّل',
			kind: 'masdar',
			pattern: 'تَفَعُّل',
			verbForm: 5,
			glossId: 'perubahan; peralihan; perpindahan',
			link: 'Maṣdar bentuk V. Pola تَفَعُّل mengikuti arah bentuk V, menerima atau berusaha menjadi (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti perubahan atau peralihan di sumber sejalan dengan arah menjadi lain, tidak dengan arah berusaha. Data kata kerja Wiktionary mencatat تَحَوُّل sebagai maṣdar تَحَوَّلَ. Pada entri حِيلَة, Lane menyebut التَّحَوُّل sebagai asal حِيلَة menurut Abū al-Baqā’: dengan itu orang beralih dari satu keadaan ke keadaan lain. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [verb('تحول-V-1', true), L(2936)],
			confidence: 'medium'
		},
		{
			id: 'hwl-mustahil',
			lemma: 'مُسْتَحِيل',
			kind: 'isim-fail',
			pattern: 'مُسْتَفْعِل',
			verbForm: 10,
			glossId: 'mustahil; (tentang ucapan) yang dibelokkan dari keadaan semestinya',
			link: 'Isim fā‘il bentuk X dari اِسْتَحَالَ; data kata kerja Wiktionary mencatat مُسْتَحِيل sebagai partisip aktifnya, dan memberi arti kata kerjanya “mustahil”, “tidak masuk akal”, dan “menjadi”. Lane (K) mencatat مُسْتَحِيل sebagai padanan مُحَال pada arti ucapan yang dibelokkan dari jalannya. Kelompok arti: berubah, berpindah, dan berputar.',
			sources: [L(2960), verb('استحال-X-1', true)],
			confidence: 'medium'
		}
	]
};
