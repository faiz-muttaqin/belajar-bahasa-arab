import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('aml', 'عمل');
const L = (entry: number) => lane('u_E0', entry);
const M = () => maqayisRef(4, 145, 'عمل');

/** ع م ل: berbuat dan bekerja. Akar sehat: pola bentuk diperiksa terhadap lema. */
export const aml: RootFamily = {
	root: 'عمل',
	slug: 'aml',
	core: {
		short: 'Berbuat dan bekerja; dari situ pekerjaan, pekerja, dan perlakuan timbal balik.',
		id: 'Ibnu Fāris menyebut akar ع م ل sebagai satu asal yang sahih dan bersifat umum untuk setiap perbuatan yang dilakukan (عَامّ فِي كُلِّ فِعْلٍ يُفْعَلُ). Wiktionary menyebutnya terkait “berbuat” dan “bekerja”, dan Lane menerangkan عَمِلَ sebagai bekerja, berbuat, atau mengerjakan. Dari makna inti ini bercabang pekerjaan (عَمَل), pelaku (عَامِل), yang dikerjakan (مَعْمُول), upah pekerjaan (عُمَالَة), perlakuan atau urusan dengan orang lain (مُعَامَلَة), menggunakan atau mempekerjakan (اِسْتَعْمَلَ), dan bersusah payah (تَعَمَّلَ). Lane menambahkan bahwa عَمَل lebih khusus daripada فِعْل: menurut al-Rāghib yang dikutipnya, عَمَل adalah perbuatan dari makhluk hidup yang dilakukan dengan sengaja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'عَامٌّ فِي كُلِّ فِعْلٍ يُفْعَلُ',
		quotes: [
			maqayis(4, 145, 'عمل', 'العين والميم واللام أصل واحد صحيح، وهو عام في كل فعل يفعل.'),
			laneQuote('u_E0', 3006, 'He worked, or wrought; laboured; served, or did service'),
			wiktQuote('aml', 'عمل', 'Related to doing')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'aml-amila',
			lemma: 'عَمِلَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'bekerja; berbuat; mengerjakan; membuat',
			link: 'Kata kerja dasar akar ini. Lane mencatat arti bekerja, berbuat, dan membuat atau menghasilkan sesuatu. Ibnu Fāris menyebut عَمِلَ يَعْمَلُ عَمَلًا, فَهُوَ عَامِل.',
			sources: [L(3006), verb('عمل-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'aml-ammala',
			lemma: 'عَمَّلَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mengangkat (seseorang) sebagai pemimpin wilayah; membayar upah',
			link: 'Bentuk II (فَعَّلَ) di sini menyatakan menetapkan seseorang pada suatu pekerjaan. Lane mencatat arti mengangkat seseorang sebagai gubernur atas suatu kota atau wilayah, dan memberinya upah kerja (عُمَالَة); data Wiktionary memuat kedua arti itu.',
			sources: [L(3007), verb('عمل-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'aml-amala',
			lemma: 'عَامَلَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'berurusan atau berdagang dengan seseorang; memperlakukan',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap atau bersama orang lain. Lane mencatat arti bekerja atau berurusan bersamanya, lalu bertransaksi jual beli dengannya. Data Wiktionary menambahkan arti memperlakukan dengan cara tertentu.',
			sources: [L(3008), verb('عامل-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'aml-amala-iv',
			lemma: 'أَعْمَلَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menyuruh bekerja; mempekerjakan; menggunakan (pikiran, alat)',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat orang lain melakukan perbuatan. Lane mencatat arti membuat seseorang bekerja, dan secara kiasan menggunakan pendapat, alat, atau lidahnya.',
			sources: [L(3009), verb('أعمل-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'aml-tamamala',
			lemma: 'تَعَمَّلَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'bersusah payah; berusaha keras',
			link: 'Bentuk V (تَفَعَّلَ) sering menyatakan usaha untuk melakukan perbuatan. Lane mencatat arti menanggung lelah atau kesulitan dan berusaha keras untuk sesuatu.',
			sources: [L(3010), verb('تعمل-V-1', true), w],
			confidence: 'high'
		},
		{
			id: 'aml-taamala',
			lemma: 'تَعَامَلَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling berurusan atau berdagang; saling memperlakukan',
			link: 'Bentuk VI (تَفَاعَلَ) menyatakan perbuatan timbal balik. Data Wiktionary memberi arti saling berdagang dan saling memperlakukan; Lane menyamakan maṣdarnya dengan مُعَامَلَة, yaitu bertransaksi jual beli bersama.',
			sources: [verb('تعامل-VI-1', true), L(3011), w],
			confidence: 'high'
		},
		{
			id: 'aml-iatamala',
			lemma: 'اِعْتَمَلَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'bekerja sendiri atau untuk dirinya; sibuk bekerja',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan untuk diri sendiri. Ibnu Fāris menyebut اِعْتَمَلَ الرَّجُلُ إِذَا عَمِلَ بِنَفْسِهِ, dan Lane mencatat arti bekerja untuk dirinya sendiri.',
			sources: [L(3012), verb('اعتمل-VIII-1', true), M(), w],
			confidence: 'high'
		},
		{
			id: 'aml-istamala',
			lemma: 'اِسْتَعْمَلَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'mempekerjakan; menggunakan',
			link: 'Bentuk X (اِسْتَفْعَلَ) menyatakan meminta atau menjadikan sesuatu bekerja. Lane mencatat arti meminta seseorang bekerja untuknya, dan menggunakan sesuatu (misalnya pakaian atau batu bata) untuk keperluannya.',
			sources: [L(3013), verb('استعمل-X-1', true), M(), w],
			confidence: 'high'
		},
		{
			id: 'aml-amal',
			lemma: 'عَمَل',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'pekerjaan; perbuatan',
			link: 'Maṣdar dari عَمِلَ. Lane menyebut عَمَل sebagai kata benda yang setara dengan مِهْنَة dan فِعْل, dan menurut al-Rāghib yang dikutipnya, perbuatan makhluk hidup yang dilakukan dengan sengaja.',
			kindEvidence: L(3006),
			sources: [L(3006), L(3014), verb('عمل-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'aml-amil',
			lemma: 'عَامِل',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang bekerja; pekerja; pelaku',
			link: 'Pelaku dari عَمِلَ. Ibnu Fāris menyebut عَمِلَ يَعْمَلُ عَمَلًا, فَهُوَ عَامِل. Lane juga mencatat arti pengurus urusan umum atau gubernur wilayah, dan wakil yang mengurus urusan dan harta orang lain.',
			sources: [L(3029), verb('عمل-1'), M(), w],
			confidence: 'high'
		},
		{
			id: 'aml-mamul',
			lemma: 'مَعْمُول',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dikerjakan; yang dibuat',
			link: 'Yang dikenai perbuatan عَمِلَ. Lane menyebutnya isim maf‘ūl dari bentuk I dengan arti yang dikerjakan atau dibuat.',
			sources: [L(3032), verb('عمل-1')],
			confidence: 'high'
		},
		{
			id: 'aml-umalah',
			lemma: 'عُمَالَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَالَة',
			glossId: 'upah orang yang bekerja',
			link: 'Ibnu Fāris menyebut وَالعُمَالَة: أَجْرُ مَا عَمِلَ (upah apa yang dikerjakan). Lane mencatat arti yang sama, dan juga keadaan sibuk dengan pekerjaan.',
			note: 'Pola فُعَالَة itu ambigu dan sumber tidak menetapkan jenisnya.',
			sources: [L(3025), M()],
			confidence: 'high'
		},
		{
			id: 'aml-muamalah',
			lemma: 'مُعَامَلَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'perlakuan; urusan atau transaksi dengan orang lain',
			link: 'Maṣdar dari عَامَلَ. Ibnu Fāris menyebut المُعَامَلَة sebagai maṣdar dari عَامَلْتُهُ أُعَامِلُهُ مُعَامَلَةً. Lane mencatat arti bertransaksi jual beli dengan seseorang.',
			sources: [M(), L(3008), verb('عامل-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'aml-istimal',
			lemma: 'اِسْتِعْمَال',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'penggunaan; pemakaian',
			link: 'Maṣdar dari اِسْتَعْمَلَ menurut data kata kerja Wiktionary, yang memberi arti menggunakan dan mempekerjakan.',
			sources: [verb('استعمل-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'aml-taamul',
			lemma: 'تَعَامُل',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'saling berurusan; transaksi',
			link: 'Maṣdar dari تَعَامَلَ menurut data kata kerja Wiktionary. Lane menyamakan تَعَامُل dengan مُعَامَلَة, dan memberi contoh orang-orang bertransaksi dengan dirham.',
			sources: [verb('تعامل-VI-1', true), L(3011), w],
			confidence: 'high'
		},
		{
			id: 'aml-mustamal',
			lemma: 'مُسْتَعْمَل',
			kind: 'isim-maful',
			pattern: 'مُسْتَفْعَل',
			verbForm: 10,
			glossId: 'yang dipakai; yang dipekerjakan',
			link: 'Isim maf‘ūl dari اِسْتَعْمَلَ menurut data kata kerja Wiktionary; halaman akar Wiktionary memberi arti “used”. Lane mencatat مُسْتَعْمَل sebagai sifat unta yang dipekerjakan.',
			kindEvidence: verb('استعمل-X-1', true),
			sources: [L(3033), verb('استعمل-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'aml-amali',
			lemma: 'عَمَلِيّ',
			kind: 'isim-mansub',
			pattern: 'فَعَلِيّ',
			glossId: 'praktis (lawan yang bersifat pengetahuan atau teori); buatan',
			link: 'Kata bernisbah dari عَمَل. Lane mencatat arti “praktis”, lawan عِلْمِيّ (yang bersifat pengetahuan atau teori), dan arti “buatan”; seluruh entri itu ada dalam kurung siku, yaitu tambahan Lane sendiri.',
			note: 'Arti ini tercatat di Lane dalam kurung siku sebagai tambahan Lane sendiri, bukan kutipan dari kamus klasik.',
			register: 'msa',
			sources: [L(3021), w],
			confidence: 'medium'
		},
		{
			id: 'aml-ammal',
			lemma: 'عَمَّال',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'yang banyak bekerja; pekerja keras',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Lane mencatat arti orang yang banyak bekerja atau bersusah payah dalam pekerjaan.',
			sources: [L(3028)],
			confidence: 'high'
		}
	]
};
