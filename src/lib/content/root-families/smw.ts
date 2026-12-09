import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktQuote } from './sources.js';

const L = (entry: number) => lane('us0', entry);
/** Entri Maqāyīs berada di hlm. 98; kalimat tentang اسم ada di hlm. 99. */
const M98 = maqayisRef(3, 98, 'سمو');
const M99 = maqayisRef(3, 99, 'سمو');

/**
 * س م و: ketinggian. Akar lemah (huruf akhir و): pola ditulis eksplisit, tidak dibaca dari lema.
 * Halaman Appendix Wiktionary hanya memuat dua baris makna (ketinggian dan penamaan) tanpa daftar
 * kata, sehingga cabang bersandar pada Lane, Maqāyīs, dan data kata kerja Wiktionary.
 * Data kata kerja untuk سَوَّمَ، وَسَّمَ، سَمَّ، سَئِمَ memuat akar lain (س و م، و س م، س م م،
 * س ء م) dan tidak dipakai di sini.
 */
export const smw: RootFamily = {
	root: 'سمو',
	slug: 'smw',
	core: {
		short:
			'Ketinggian: sesuatu yang naik dan menjulang (Ibnu Fāris); akar ini memuat kata untuk langit dan kemuliaan, dan menurut pendapat yang dikutip Ibnu Fāris dan Lane juga kata “nama”.',
		id: 'Ibnu Fāris menyebut akar س م و sebagai asal yang menunjukkan ketinggian (أصل يدل على العلو): سموت berarti aku meninggi, lalu سما بصره (pandangannya terangkat), serta السماء yang ia sebut atap rumah, dan segala yang tinggi dan menjulang di atas (كل عال مطل) disebut سماء, sampai punggung kuda pun disebut demikian. Ia menambahkan bahwa orang Arab menyebut awan dan hujan سماء. Ia juga menulis bahwa dikatakan asal kata اسم adalah سمو dari makna ketinggian itu, karena nama adalah penonjolan dan petunjuk kepada makna. Wiktionary mencatat dua baris makna untuk akar ini: kata-kata terkait ketinggian dan kata-kata terkait penamaan. Lane memuat keduanya di bawah akar yang sama: سَمَا berarti tinggi, menjulang, mulia, سَمَّاهُ berarti menamainya, dan ia mencatat pendapat dengan atribusi S, Msb, ar-Rāghib, dan TA bahwa اسم diturunkan dari سَمَوْتُ atau السُّمُوّ karena nama mengangkat sesuatu ke dalam perhatian dan membuatnya dikenal. Lane juga mencatat pendapat sebagian ahli Kufah bahwa اسم berasal dari الوَسْم (tanda), yang disebutnya pendapat lemah menurut Msb dan TA. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'العُلُوّ',
		quotes: [
			maqayis(3, 98, 'سمو', 'السين والميم والواو أصل يدل على العلو.'),
			maqayis(3, 99, 'سمو', 'وهو من العلو، لأنه تنويه ودلالة على المعنى'),
			laneQuote(
				'us0',
				2389,
				'was, or became, high, lofty, raised, upraised, uplifted, upreared, exalted, or elevated'
			),
			wiktQuote('smw', 'سمو', 'forms words relating to highness')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'smw-sama',
			lemma: 'سَمَا',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'tinggi; menjulang; terangkat; menjadi mulia',
			link: 'Arti dasar dari asal ketinggian yang disebut Ibnu Fāris: يقال سموت، إذا علوت. Lane mencatat سَمَا untuk orang atau benda yang tinggi dan terangkat, سَمَا بَصَرُهُ untuk pandangan yang terangkat, juga untuk orang yang mulia atau luhur kedudukannya (menurut TA), serta سَمَتْ هِمَّتُهُ إِلَى مَعَالِي الأُمُورِ, cita-citanya terangkat pada hal-hal luhur (terjemahan dalam kurung siku, tambahan Lane sendiri); dari Msb dan TA, Lane mencatat arti ia mencari kemuliaan, kekuatan, dan keluhuran.',
			note: 'Teks Arab ungkapan سَمَتْ هِمَّتُهُ di salinan Lane rusak (tertulis سَمَتة); ejaan di sini mengikuti terjemahan Lane.',
			sources: [L(2389), verb('سما-1'), M98],
			confidence: 'high'
		},
		{
			id: 'smw-sumuww',
			lemma: 'سُمُوّ',
			kind: 'masdar',
			pattern: 'فُعُول',
			verbForm: 1,
			glossId: 'ketinggian; keluhuran',
			link: 'Maṣdar سَمَا: Lane menulis سَمَا dengan maṣdar سُمُوٌّ, dan data kata kerja Wiktionary mencatat hal yang sama. Menurut ar-Rāghib, sebagaimana dikutip Lane, السُّمُوّ adalah sumber kata اسم.',
			kindEvidence: L(2389),
			sources: [L(2389), L(2410), verb('سما-1')],
			confidence: 'high'
		},
		{
			id: 'smw-sami',
			lemma: 'سَامٍ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'tinggi; luhur; menjulang',
			link: 'Pelaku سَمَا. Lane, dalam tambahannya sendiri (kurung siku), memberi arti “tinggi, menjulang” dan menyebut سَامٍ partisip aktif سَمَا dalam semua artinya; contoh yang ia kutip dari S dan TA adalah القُرُومُ السَّوَامِي, jantan unta yang mengangkat kepalanya tinggi. Data kata kerja Wiktionary juga mencatatnya sebagai partisip aktif.',
			sources: [L(2409), verb('سما-1')],
			confidence: 'high'
		},
		{
			id: 'smw-ism',
			lemma: 'اِسْم',
			kind: 'belum-ditentukan',
			glossId: 'nama; kata benda (isim); (kiasan, menurut Lane) kemasyhuran',
			link: 'Ibnu Fāris menulis ويقال إن أصل اسم سمو, dikatakan bahwa asal kata اسم adalah سمو dari makna ketinggian, karena nama adalah تنويه (penonjolan) dan petunjuk kepada makna. Lane mencatat اِسْم sebagai tanda yang memberi pengetahuan tentang sesuatu, dan menyebut bahwa menurut Ṣiḥāḥ dan ar-Rāghib kata ini diturunkan dari سَمَوْتُ atau السُّمُوّ karena nama mengangkat sesuatu ke dalam perhatian dan membuatnya dikenal. Lane juga mencatat arti kiasan اِسْم sebagai kemasyhuran seseorang.',
			sources: [L(2410), M99],
			confidence: 'high',
			note: 'Lane mencatat pendapat sebagian ahli Kufah bahwa اِسْم berasal dari الوَسْم, dan menyebutnya pendapat lemah (Msb, TA). Menurut S, Msb, dan TA yang dikutip Lane, wazannya اِفْع (huruf akhir و hilang dan diganti alif di awal); pola ini tidak dikenal pengklasifikasi, sehingga jenis dibiarkan belum ditentukan.'
		},
		{
			id: 'smw-asma',
			lemma: 'أَسْمَاء',
			kind: 'belum-ditentukan',
			glossId: 'nama-nama; jamak اِسْم',
			link: 'Lane mencatat أَسْمَاء sebagai jamak اِسْم, di samping أَسْمَاوَات, أَسَامٍ, dan أَسَامِيّ yang ia sebut sebagai jamak dari أَسْمَاء.',
			sources: [L(2410)],
			confidence: 'medium',
			note: 'Bentuk jamak tidak punya jenis tersendiri di taksonomi ini.'
		},
		{
			id: 'smw-sammaa',
			lemma: 'سَمَّى',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menamai; menyebut namanya',
			awaitsUstadz: true,
			link: 'Lane mencatat سَمَّاهُ فُلَانًا atau بِفُلَانٍ sebagai menamainya atau menyebutnya demikian, yaitu menjadikan nama itu nama dirinya (Msb). Dalam sumber-sumber yang dikutip Lane, nama dihubungkan dengan السُّمُوّ karena menonjolkan sesuatu. Lane juga mencatat سَمَّى عَلَيْهِ dalam arti mengucapkan nama Allah atas sesuatu.',
			sources: [L(2390), verb('سمى-II-1', true), M98],
			confidence: 'high',
			note: 'Arti terakhir menyangkut ucapan ibadah (basmalah) dan dijelaskan hanya secara bahasa; penjelasan keagamaannya menunggu ustadz.'
		},
		{
			id: 'smw-tasmiyah',
			lemma: 'تَسْمِيَة',
			kind: 'masdar',
			pattern: 'تَفْعِلَة',
			verbForm: 2,
			glossId: 'penamaan; pemberian nama',
			link: 'Maṣdar سَمَّى: data kata kerja Wiktionary mencatat تَسْمِيَة sebagai maṣdarnya, dan Lane menulis maṣdar yang sama dalam kurung siku di entri سَمَّاهُ. Entri Lane itu juga memuat arti mengucapkan nama Allah atas sesuatu, yang dijelaskan hanya secara bahasa.',
			note: 'Penjelasan keagamaan atas arti yang menyangkut ucapan nama Allah menunggu ustadz.',
			awaitsUstadz: true,
			kindEvidence: verb('سمى-II-1', true),
			sources: [verb('سمى-II-1', true), L(2390)],
			confidence: 'medium'
		},
		{
			id: 'smw-musamma',
			lemma: 'مُسَمًّى',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang dinamai; yang disebut namanya',
			link: 'Yang dikenai سَمَّى: Lane menulis مُسَمًّى dengan arti “dinamai” dalam kurung siku. Lane juga mencatat ungkapan kiasan هُوَ مِنْ مُسَمَّى قَوْمِهِ, ia termasuk yang terbaik di kaumnya.',
			kindEvidence: verb('سمى-II-1', true),
			sources: [L(2414), verb('سمى-II-1', true)],
			confidence: 'high'
		},
		{
			id: 'smw-asma-iv',
			lemma: 'أَسْمَى',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'meninggikan; menamai',
			link: 'Lane mencatat أَسْمَاهُ sebagai meninggikannya atau mengangkatnya, dan, dengan atribusi Ṣiḥāḥ, sebagai menamainya seperti سَمَّاهُ. Data kata kerja Wiktionary mencatat arti menamai dan menyebut.',
			sources: [L(2392), L(2390), verb('أسمى-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'smw-tasamma',
			lemma: 'تَسَمَّى',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menamai diri; dinamai; menyandang nama',
			link: 'Lane mencatat تَسَمَّى sebagai menamai dirinya, dan تَسَمَّى بِزَيْدٍ sebagai dinamai Zaid; menurut TA, تَسَمَّى بِكَذَا berarti hal itu menjadi namanya, seperti bentuk pasif dari سَمَّاهُ dan أَسْمَاهُ. Data kata kerja Wiktionary mencatat arti memakai sebagai nama.',
			sources: [L(2393), verb('تسمى-V-1', true)],
			confidence: 'high'
		},
		{
			id: 'smw-tasama',
			lemma: 'تَسَامَى',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'meninggi; menjadi luhur; saling bersaing dalam keunggulan',
			link: 'Lane mencatat تَسَامَى sebagai sepadan dengan سَمَا, yaitu tinggi dan terangkat; ia juga mencatat تَسَامَوْا sebagai saling bersaing untuk unggul dan saling menyebut nama. Data kata kerja Wiktionary mencatat arti menjadi luhur, melampaui, dan saling bersaing.',
			sources: [L(2389), L(2394), verb('تسامى-VI-1', true)],
			confidence: 'high'
		},
		{
			id: 'smw-samaa-iii',
			lemma: 'سَامَى',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'menyaingi dalam ketinggian atau kemuliaan; berlomba mengungguli',
			link: 'Lane mencatat سَامَاهُ sebagai bersaing dengannya dalam ketinggian, kemuliaan, atau keunggulan, sepadan dengan عَالَاهُ atau فَاخَرَهُ, dengan maṣdar مُسَامَاة. Data kata kerja Wiktionary mencatat arti bersaing dan berlomba.',
			sources: [L(2391), verb('سامى-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'smw-samaa',
			lemma: 'سَمَاء',
			kind: 'belum-ditentukan',
			glossId: 'langit; bagian atas sesuatu; atap; awan; hujan',
			link: 'Ibnu Fāris menyebut السماء: سقف البيت dan bahwa segala yang tinggi lagi menjulang di atas disebut سماء, sampai punggung kuda; ia juga menyebut orang Arab menamai awan dan hujan سماء. Lane mencatat arti pertama سَمَاء sebagai bagian atas atau tertinggi dari sesuatu, lalu langit (yang menaungi bumi), apa pun yang menaungi di atas kepala seseorang, atap, dan awan, dengan alasan ketinggiannya (Zj), serta hujan dan punggung kuda.',
			sources: [L(2400), M98],
			confidence: 'high',
			note: 'Pola dan jenis kata ini tidak ditetapkan sumber yang dikutip, sehingga dibiarkan belum ditentukan.'
		}
	]
};
