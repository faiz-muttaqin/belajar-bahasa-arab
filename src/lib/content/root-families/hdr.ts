import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('hdr', 'حضر');
const L = (entry: number) => lane('u_H0', entry);

/** ح ض ر: kehadiran, yaitu datang dan berada di suatu tempat; dari situ hadir, menghadirkan, dan menetap. */
export const hdr: RootFamily = {
	root: 'حضر',
	slug: 'hdr',
	core: {
		short:
			'Kehadiran: datang dan berada di suatu tempat; dari situ hadir, menghadirkan, dan menetap.',
		id: 'Ibnu Fāris menyebut akar ح ض ر sebagai إيراد الشيء ووروده ومشاهدته: membawa sesuatu, kedatangannya, dan menyaksikannya. Ia menambahkan bahwa ada kata yang tampak jauh dari makna itu, tetapi asalnya tetap satu. Lane memberi arti pertama “hadir, lawan غَابَ” dan arti menghadirkan serta mempersiapkan; Wiktionary mencatat “terkait kehadiran”. Dari makna ini, menurut sumber-sumber itu, bercabang hadir, menghadirkan, menyiapkan, tempat orang berkumpul, dan hidup menetap di daerah berkota (lawan hidup di gurun). Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِيرَادُ الشَّيْءِ وَوُرُودُهُ وَمُشَاهَدَتُهُ',
		quotes: [
			maqayis(2, 75, 'حضر', 'الحاء والضاد والراء إيراد الشيء، ووروده ومشاهدته'),
			laneQuote('u_H0', 1572, 'He was, or became, present'),
			wiktQuote('hdr', 'حضر', 'related to being present')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'hdr-hadara',
			lemma: 'حَضَرَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'hadir; datang dan berada di suatu tempat',
			link: 'Arti pertamanya di Lane sejalan dengan makna inti: Lane mencatat “hadir, lawan غَابَ” dan “datang setelah tidak ada”. Ibnu Fāris menyebut kedatangan dan penyaksian sebagai inti akar.',
			sources: [L(1572), verb('حضر-1'), maqayisRef(2, 75, 'حضر'), w],
			confidence: 'high'
		},
		{
			id: 'hdr-haddara',
			lemma: 'حَضَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			register: 'msa',
			glossId: 'mempersiapkan; menyiapkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian. Wiktionary mencatat arti mempersiapkan, yang dibaca di sini sebagai membuat sesuatu “hadir” atau tersedia. Lane mencatat arti serupa pada bentuk IV.',
			sources: [verb('حضر-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hdr-haadara',
			lemma: 'حَاضَرَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'menyaksikan; berhadapan dengan lawan di depan penguasa; (masa kini) memberi kuliah',
			link: 'Bentuk III (فَاعَلَ) umumnya menyatakan perbuatan terhadap orang lain. Lane mencatat arti menyaksikan, dan duduk berhadapan dengan lawan di hadapan penguasa; Ibnu Fāris menyebut المحاضرة sebagai المغالبة. Arti “memberi kuliah” hanya tercatat di Wiktionary.',
			sources: [L(1573), verb('حاضر-III-1', true), maqayisRef(2, 76, 'حضر'), w],
			confidence: 'medium'
		},
		{
			id: 'hdr-ahdara',
			lemma: 'أَحْضَرَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menghadirkan; membawa; menyiapkan; (tentang kuda) berlari',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan sesuatu demikian: membuat hadir, yaitu membawa. Lane juga mencatat arti menyiapkan dan arti berlari (tentang kuda); Ibnu Fāris menggolongkan yang terakhir dalam akar yang sama karena kuda “menghadirkan” kemampuan larinya.',
			sources: [
				L(1574),
				verb('أحضر-IV-1', true),
				verb('أحضر-IV-2', true),
				maqayisRef(2, 76, 'حضر'),
				w
			],
			confidence: 'high'
		},
		{
			id: 'hdr-tahaddara',
			lemma: 'تَحَضَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi penduduk daerah berkota; menjadi beradab; bersiap',
			link: 'Bentuk V (تَفَعَّلَ) umumnya menyatakan menjadi atau memperlihatkan keadaan itu. Lane mencatat arti menjadi penghuni daerah berkota, dan Wiktionary menambahkan menjadi beradab serta bersiap.',
			sources: [L(1572), verb('تحضر-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hdr-ihtadara',
			lemma: 'اِحْتَضَرَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'hadir di; mendatangi; (bentuk pasif اُحْتُضِرَ) berada di ambang kematian',
			link: 'Bentuk VIII (اِفْتَعَلَ). Lane menyamakannya dengan حَضَرَ dalam arti hadir, dan mencatat bentuk pasif اُحْتُضِرَ untuk orang yang didatangi kematian, yaitu berada di ambang ajal.',
			sources: [L(1576), L(1572), verb('احتضر-VIII-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hdr-istahdara',
			lemma: 'اِسْتَحْضَرَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'meminta untuk dihadirkan; memanggil; mengingat kembali',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering berarti meminta atau menuntut sesuatu. Lane mencatat: ia menuntut kehadirannya. Wiktionary menambahkan arti menghadirkan sesuatu dalam ingatan.',
			sources: [L(1577), verb('استحضر-X-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hdr-hudur',
			lemma: 'حُضُور',
			kind: 'masdar',
			pattern: 'فُعُول',
			verbForm: 1,
			glossId: 'kehadiran',
			link: 'Maṣdar dari حَضَرَ menurut Lane dan data kata kerja Wiktionary.',
			kindEvidence: L(1572),
			sources: [L(1572), verb('حضر-1'), w],
			confidence: 'high'
		},
		{
			id: 'hdr-hadarah',
			lemma: 'حَضَارَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			verbForm: 1,
			glossId: 'hidup menetap di daerah berkota',
			link: 'Lane mencatatnya sebagai maṣdar حَضَرَ dalam arti tinggal di daerah berkota dan berladang, lawan hidup di gurun. Ibnu Fāris menyebut الحضر sebagai lawan البدو, lalu menyebut “tinggal menetap di الحضر” (سكون الحضر) sebagai الحضارة.',
			kindEvidence: L(1572),
			note: 'Dalam bahasa modern kata ini lazim berarti “peradaban”. Arti itu tidak ada di sumber yang dikutip di sini.',
			sources: [L(1572), verb('حضر-2'), maqayisRef(2, 76, 'حضر')],
			confidence: 'medium'
		},
		{
			id: 'hdr-hadrah',
			lemma: 'حَضْرَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			verbForm: 1,
			glossId: 'kehadiran; tempat seseorang hadir; di hadapan',
			link: 'Lane mencatatnya semula berupa maṣdar dengan arti “kehadiran”, lalu dipakai untuk tempat hadir, misalnya بِحَضْرَةِ فُلَانٍ, di hadapan fulan. Ibnu Fāris mencatat حضرة الرجل sebagai halaman (فناء) rumah orang itu.',
			kindEvidence: L(1584),
			sources: [L(1584), maqayisRef(2, 77, 'حضر')],
			confidence: 'medium'
		},
		{
			id: 'hdr-muhadarah',
			lemma: 'مُحَاضَرَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: '(klasik) berbantah, saling menjawab dengan sigap; (masa kini) ceramah, kuliah',
			link: 'Maṣdar dari حَاضَرَ. Lane mencatat arti memberi jawaban secepatnya kepada lawan bicara, dan Ibnu Fāris menyebut المحاضرة sebagai المغالبة. Arti “ceramah, kuliah” tercatat di Wiktionary.',
			sources: [L(1573), verb('حاضر-III-1', true), maqayisRef(2, 76, 'حضر')],
			confidence: 'medium'
		},
		{
			id: 'hdr-tahdir',
			lemma: 'تَحْضِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			register: 'msa',
			glossId: 'persiapan; penyiapan',
			link: 'Maṣdar dari حَضَّرَ menurut data kata kerja Wiktionary.',
			sources: [verb('حضر-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'hdr-hadar',
			lemma: 'حَضَر',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'daerah berkota dan berladang, lawan gurun (بَدْو)',
			link: 'Ibnu Fāris memakai الحَضَر sebagai lawan البَدْو, dan Lane mencatat arti daerah kota, kota kecil, dan desa serta tanah yang digarap, lawan بَدْو. Ibnu Fāris mendefinisikan الحضارة sebagai tinggal menetap di الحضر, dan حَضَرِيّ adalah nisbah kepada kata ini.',
			note: 'Pola فَعَل ambigu dan sumber tidak menetapkan jenisnya, jadi jenis belum ditentukan.',
			sources: [L(1580), maqayisRef(2, 76, 'حضر')],
			confidence: 'medium'
		},
		{
			id: 'hdr-hadir',
			lemma: 'حَاضِر',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang hadir; yang tersedia; yang menetap di daerah berkota',
			link: 'Pelaku حَضَرَ. Lane mencatat arti orang yang hadir, waktu yang telah tiba, dan hal yang siap sedia. Lane juga mencatat arti orang yang menetap di daerah berkota atau di dekat sumber air, lawan بَادٍ.',
			sources: [L(1595), verb('حضر-1'), w],
			confidence: 'high'
		},
		{
			id: 'hdr-mahdur',
			lemma: 'مَحْضُور',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang didatangi',
			link: 'Isim maf‘ūl dari حَضَرَهُ, yang didatangi. Lane dan Ibnu Fāris mencatat ungkapan اللبن محضور: susu yang mudah rusak, karena menurut orang Arab jin mendatanginya.',
			sources: [L(1599), verb('حضر-1'), maqayisRef(2, 76, 'حضر')],
			confidence: 'medium'
		},
		{
			id: 'hdr-mahdar',
			lemma: 'مَحْضَر',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat orang hadir atau berkumpul',
			link: 'Isim makān dari حَضَرَ. Lane mencatat arti tempat orang hadir atau berkumpul, dan tempat orang kembali ke sumber air.',
			kindEvidence: L(1597),
			sources: [L(1597)],
			confidence: 'medium'
		},
		{
			id: 'hdr-hadariy',
			lemma: 'حَضَرِيّ',
			kind: 'isim-mansub',
			pattern: 'فَعَلِيّ',
			glossId: 'penduduk daerah berkota (lawan orang gurun)',
			link: 'Kata bernisbah dari حَضَر, daerah berkota dan berladang. Lane mencatatnya sebagai lawan بَدَوِيّ.',
			sources: [L(1588)],
			confidence: 'high'
		}
	]
};
