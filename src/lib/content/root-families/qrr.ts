import type { RootFamily } from '#lib/domain/roots/types.js';
import { maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('qrr', 'قرر');
/** Ibnu Fāris judul entri dua huruf (قر) untuk akar قرر. */
const M = (page: number) => maqayisRef(5, page, 'قرر', 'قر');

/**
 * ق ر ر: dua asal menurut Ibnu Fāris, dingin dan menetap. Tidak ada artikel Lane untuk akar ini.
 * Lema bertasydid yang menutup dua radikal kembar (قَرّ, قَارّ, مَقَرّ, أَقَرَّ, اِسْتَقَرَّ) tidak
 * punya wazan yang terbaca otomatis: pola dilewati, jenis ditetapkan lewat kindEvidence atau
 * dibiarkan belum ditentukan.
 */
export const qrr: RootFamily = {
	root: 'قرر',
	slug: 'qrr',
	core: {
		short:
			'Dua asal: dingin, dan menetap atau mantap; dari yang kedua datang menetapkan dan pengakuan.',
		id: 'Ibnu Fāris menyebut akar ق ر (entrinya di Maqāyīs berjudul dua huruf; akar ق ر ر) punya dua asal yang sahih: yang pertama menunjukkan برد (dingin), yang kedua تمكن (menetap, mantap). Asal pertama memberi القر (dingin) dan القرور (air dingin untuk mandi). Asal kedua memberi قر واستقر (menetap), القرارة (sisa yang melekat di dasar periuk, seolah sesuatu yang menetap di periuk), dan الإقرار (pengakuan), yang ia sebut penurunan makna (qiyās) yang sahih. Wiktionary menggolongkan akar ini sebagai “terkait berkurangnya gerak, sampai berhenti” dan mencatat kata kerja dasar dengan dua arti, “dingin” dan “berhenti, singgah”. Cabang di bawah diberi nomor asal; kata yang tidak termasuk asal mana pun menurut Ibnu Fāris, seperti قَارُورَة, tidak diberi nomor. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الْبَرْد وَالتَّمَكُّن',
		senses: ['dingin', 'menetap, mantap'],
		quotes: [
			maqayis(5, 7, 'قرر', 'القاف والراء أصلان صحيحان، يدل أحدهما على برد، والآخر على تمكن', 'قر'),
			maqayis(5, 8, 'قرر', 'ومن الباب عندنا - وهو قياس صحيح - الإقرار: ضد الجحود', 'قر'),
			wiktQuote('qrr', 'قرر', 'related to decreasing movement, coming to a halt')
		]
	},
	sources: ['wiktionary-roots', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'qrr-qarr',
			lemma: 'قَرّ',
			kind: 'masdar',
			glossId: 'dingin; hawa dingin',
			link: 'Dari asal pertama. Ibnu Fāris menyebut فالأول القر، وهو البرد dan يوم قار وقر, hari yang dingin; teksnya tanpa harakat, dan Wiktionary mencatat baik قَرّ (“cold; coldness”) maupun قُرّ (“coldness”). Wiktionary dan data kata kerja Wiktionary mendaftarkan قَرّ sebagai maṣdar kata kerja dasar pertama (“menjadi dingin”).',
			kindEvidence: verb('قر-1'),
			senseIndex: 0,
			sources: [M(7), verb('قر-1'), wikt('qrr', 'قرر', 'bagian ar-verb forms, I-vn-head')],
			confidence: 'high'
		},
		{
			id: 'qrr-qaarr',
			lemma: 'قَارّ',
			kind: 'isim-fail',
			verbForm: 1,
			glossId: 'dingin; tenang',
			link: 'Ibnu Fāris menyebut يوم قار, hari yang dingin, di asal pertama. Wiktionary mencatat arti “reposeful; cold”, yaitu tenang dan dingin. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif قَرَّ.',
			senseIndex: 0,
			kindEvidence: verb('قر-1'),
			sources: [M(7), verb('قر-1'), w],
			confidence: 'medium'
		},
		{
			id: 'qrr-aqarra',
			lemma: 'أَقَرَّ',
			kind: 'fiil',
			verbForm: 4,
			glossId: 'mengakui; mengukuhkan; menetapkan',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat sesuatu menetap pada tempatnya. Ibnu Fāris menyebut إذا أقر بحق فقد أقره قراره, bila seseorang mengakui suatu hak, ia menempatkannya pada tempat tetapnya. Wiktionary mencatat bentuk IV dengan arti mengukuhkan; data kata kerja Wiktionary menambahkan mengakui, mengesahkan, dan menetapkan.',
			kindEvidence: verb('أقر-IV-1', true),
			senseIndex: 1,
			sources: [M(8), verb('أقر-IV-1', true), wikt('qrr', 'قرر', 'bagian ar-verb forms, IV')],
			confidence: 'high'
		},
		{
			id: 'qrr-istaqarra',
			lemma: 'اِسْتَقَرَّ',
			kind: 'fiil',
			verbForm: 10,
			glossId: 'menetap; menjadi mantap',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan menjadi atau mengusahakan keadaan dasarnya: menjadi menetap. Ibnu Fāris menyebut يقال قر واستقر di asal kedua; Wiktionary mencatat bentuk X dengan arti menetap dan menjadi stabil.',
			kindEvidence: verb('استقر-X-1', true),
			senseIndex: 1,
			sources: [M(7), verb('استقر-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qrr-maqarr',
			lemma: 'مَقَرّ',
			kind: 'belum-ditentukan',
			glossId: 'tempat menetap',
			link: 'Wiktionary mencatat arti “place of abode”, tempat sesuatu atau seseorang menetap, sejalan dengan asal kedua (menetap). Jenisnya belum ditentukan karena sumber tidak menetapkannya.',
			senseIndex: 1,
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'qrr-qarrara',
			lemma: 'قَرَّرَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menetapkan; memutuskan; mengukuhkan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat sesuatu menjadi demikian: membuat sesuatu menetap atau mantap. Data kata kerja Wiktionary mencatat arti menetapkan, memutuskan, dan membuat menetap.',
			senseIndex: 1,
			sources: [verb('قرر-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'qrr-taqrir',
			lemma: 'تَقْرِير',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penetapan; penentuan',
			link: 'Maṣdar dari قَرَّرَ menurut data kata kerja Wiktionary.',
			senseIndex: 1,
			sources: [verb('قرر-II-1', true), w],
			confidence: 'medium',
			note: 'Arti “laporan” yang lazim di pelajaran tidak tercatat di sumber akar ini.'
		},
		{
			id: 'qrr-muqarrir',
			lemma: 'مُقَرِّر',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang menetapkan',
			link: 'Pelaku قَرَّرَ: yang menetapkan atau memutuskan.',
			senseIndex: 1,
			sources: [verb('قرر-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'qrr-muqarrar',
			lemma: 'مُقَرَّر',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang ditetapkan; yang diputuskan',
			link: 'Yang dikenai perbuatan قَرَّرَ. Data kata kerja Wiktionary mendaftarkannya sebagai participle pasif bentuk II.',
			kindEvidence: verb('قرر-II-1', true),
			senseIndex: 1,
			sources: [verb('قرر-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'qrr-taqarrara',
			lemma: 'تَقَرَّرَ',
			kind: 'fiil',
			pattern: 'تَفَعَّلَ',
			verbForm: 5,
			glossId: 'menjadi mantap; ditetapkan; diputuskan',
			link: 'Bentuk V (تَفَعَّلَ) sering menjadi bentuk akibat (muṭāwa‘ah) dari bentuk II: قَرَّرَ menetapkan, تَقَرَّرَ menjadi tetap atau ditetapkan. Data kata kerja Wiktionary mencatat arti menjadi mantap, kokoh, tetap, dan diputuskan.',
			senseIndex: 1,
			sources: [verb('تقرر-V-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'qrr-iqrar',
			lemma: 'إِقْرَار',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pengakuan',
			link: 'Ibnu Fāris memasukkannya ke asal “menetap” dan menyebut penurunan itu qiyās yang sahih: الإقرار lawan الجحود (pengingkaran), sebab orang yang mengakui suatu hak telah menempatkannya pada tempat tetapnya (أقره قراره). Wiktionary mencatat bentuk IV dengan arti mengukuhkan.',
			senseIndex: 1,
			sources: [M(8), verb('أقر-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qrr-istiqrar',
			lemma: 'اِسْتِقْرَار',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'hal menetap; kestabilan',
			link: 'Maṣdar dari اِسْتَقَرَّ. Kata ini muncul di Maqāyīs dalam pendapat yang dikutip Ibnu Fāris tentang قارورة, لاستقرار الماء فيها (menetapnya air di dalamnya); data kata kerja Wiktionary mencatatnya sebagai maṣdar bentuk X, yang berarti menetap dan menjadi stabil.',
			senseIndex: 1,
			sources: [M(8), verb('استقر-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'qrr-qarar',
			lemma: 'قَرَار',
			kind: 'masdar',
			pattern: 'فَعَال',
			glossId: 'keadaan menetap; kemantapan',
			link: 'Wiktionary mencatat قَرَار sebagai maṣdar dari kata kerja dasar kedua (“berhenti, singgah”). Ibnu Fāris memakai قراره dalam penjelasan الإقرار, tempat tetap sesuatu.',
			kindEvidence: verb('قر-2'),
			senseIndex: 1,
			sources: [verb('قر-2'), wikt('qrr', 'قرر', 'bagian ar-verb forms, I2-vn-head'), M(8)],
			confidence: 'medium',
			note: 'Arti “keputusan” yang lazim di pelajaran tidak tercatat di sumber akar ini.'
		},
		{
			id: 'qrr-qarur',
			lemma: 'قَرُور',
			kind: 'belum-ditentukan',
			pattern: 'فَعُول',
			glossId: 'air dingin (untuk mandi)',
			link: 'Ibnu Fāris menyebut والقرور: الماء البارد يغتسل به, air dingin untuk mandi, di asal pertama (dingin). Wiktionary mencatat “cold water; standing firmly”. Jenisnya belum ditentukan karena pola فَعُول ambigu.',
			senseIndex: 0,
			sources: [M(7), w],
			confidence: 'high'
		},
		{
			id: 'qrr-qarurah',
			lemma: 'قَارُورَة',
			kind: 'isim-jamid',
			pattern: 'فَاعُولَة',
			glossId: 'botol',
			link: 'Wiktionary mencatat arti botol. Ibnu Fāris mengutip pendapat sebagian orang bahwa قارورة dinamai karena air menetap di dalamnya, lalu menolaknya: itu bukan mazhabnya. Karena itu kata ini tidak diberi nomor asal.',
			kindEvidence: M(8),
			sources: [M(8), w],
			confidence: 'medium'
		},
		{
			id: 'qrr-quraarah',
			lemma: 'قُرَارَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعَالَة',
			glossId: 'sisa makanan yang melekat di dasar periuk',
			link: 'Ibnu Fāris menyebut ومنه القرارة: ما يلتزق بأسفل القدر, yang melekat di dasar periuk, “seolah sesuatu yang menetap di periuk”. Teks Maqāyīs tanpa harakat; harakat قُرَارَة mengikuti Wiktionary (“residue of food in a vessel”), yang memisahkannya dari قَرَارَة, “tanah rendah yang kokoh”. Jenisnya belum ditentukan karena pola فُعَالَة ambigu.',
			senseIndex: 1,
			sources: [M(8), w],
			confidence: 'medium'
		},
		{
			id: 'qrr-qarra-cold',
			lemma: 'قَرَّ',
			kind: 'fiil',
			verbForm: 1,
			glossId: 'menjadi dingin',
			link: 'Kata kerja dasar asal pertama. Ibnu Fāris menyebut وقد قر يومنا يقر, hari kami telah menjadi dingin. Data kata kerja Wiktionary mencatat arti menjadi dingin atau sejuk, dengan maṣdar قَرّ, قُرَّة, dan قُرُور.',
			kindEvidence: verb('قر-1'),
			senseIndex: 0,
			sources: [verb('قر-1'), M(7), w],
			confidence: 'high'
		},
		{
			id: 'qrr-qarra-settle',
			lemma: 'قَرَّ',
			kind: 'fiil',
			verbForm: 1,
			glossId: 'menetap; tinggal; menjadi mantap',
			link: 'Kata kerja dasar asal kedua. Ibnu Fāris menyebut يقال قر واستقر. Data kata kerja Wiktionary mencatat arti menetap, tinggal, dan menjadi mantap, dengan maṣdar قَرَار.',
			kindEvidence: verb('قر-2'),
			senseIndex: 1,
			sources: [verb('قر-2'), M(7), w],
			confidence: 'high'
		}
	]
};
