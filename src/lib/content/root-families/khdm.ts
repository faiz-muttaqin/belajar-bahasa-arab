import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('khdm', 'خدم');
const L = (entry: number) => lane('ux0', entry);

/** خ د م: mengelilingi sesuatu dengan sesuatu; dari situ gelang kaki dan pelayan yang berada di sekitar tuannya. */
export const khdm: RootFamily = {
	root: 'خدم',
	slug: 'khdm',
	core: {
		short:
			'Mengelilingi sesuatu dengan sesuatu; dari situ gelang kaki, tali pergelangan, dan pelayan.',
		id: 'Ibnu Fāris menyebut akar خ د م sebagai satu asal yang beraturan: إطافة الشيء بالشيء, yaitu mengelilingkan sesuatu pada sesuatu. Contohnya الخَدَم (gelang kaki, tunggalnya خَدَمَة), المُخَدَّم (tempat gelang itu di betis), kuda yang putih kakinya melingkar di atas pergelangan, dan الخَدَمَة, tali kulit yang diikat melingkar di pergelangan unta. Ia menambahkan bahwa الخِدْمَة dan الخَادِم termasuk dalam bab ini, karena “pelayan itu berada di sekeliling orang yang dilayaninya”. Wiktionary menggolongkannya sebagai “terkait melayani”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'إِطَافَةُ الشَّيْءِ بِالشَّيْءِ',
		quotes: [
			maqayis(2, 162, 'خدم', 'الخاء والدال والميم أصل واحد منقاس، وهو إطافة الشيء بالشيء.'),
			maqayis(2, 163, 'خدم', 'لأن الخادم يطيف بمخدومه'),
			laneQuote('ux0', 366, 'He served him; did service for him; ministered to him'),
			wiktQuote('khdm', 'خدم', 'related to serving')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'khdm-khadama',
			lemma: 'خَدَمَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'melayani; mengabdi; (pakaian) awet dipakai',
			link: 'Arti dasarnya melayani seseorang. Ibnu Fāris memasukkan الخِدْمَة ke dalam bab “mengelilingi”, karena pelayan berada di sekeliling yang dilayaninya. Lane juga mencatat arti kiasan: pakaian yang “melayani”, yaitu awet dipakai.',
			sources: [L(366), verb('خدم-1'), maqayisRef(2, 163, 'خدم'), w],
			confidence: 'high'
		},
		{
			id: 'khdm-khaddama',
			lemma: 'خَدَّمَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyibukkan seseorang dengan pelayanan; memberi banyak pelayan',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat orang lain menjadi demikian atau melakukannya banyak. Lane mencatat arti “menyibukkannya dengan pelayanan” dan “memberinya beberapa pelayan perempuan”. Wiktionary mencatat arti “membuat seseorang bekerja”.',
			sources: [L(367), w],
			confidence: 'medium'
		},
		{
			id: 'khdm-akhdama',
			lemma: 'أَخْدَمَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberinya seorang pelayan',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan memberikan atau menjadikan: memberi seseorang seorang pelayan. Lane mencatat أَخْدَمْتُهُ dan أَخْدَمْتُهَا (memberinya pelayan perempuan).',
			sources: [L(368)],
			confidence: 'medium'
		},
		{
			id: 'khdm-ikhtadama',
			lemma: 'اِخْتَدَمَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'melayani diri sendiri; menjadikannya pelayan',
			link: 'Bentuk VIII (اِفْتَعَلَ) sering menyatakan perbuatan untuk diri sendiri. Lane mencatat arti “melayani dirinya sendiri, seperti orang yang tidak punya pelayan” dan “menjadikannya pelayan”.',
			sources: [L(369)],
			confidence: 'medium'
		},
		{
			id: 'khdm-istakhdama',
			lemma: 'اِسْتَخْدَمَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId:
				'meminta seseorang melayani; mengambilnya sebagai pelayan; mempekerjakan; menggunakan',
			link: 'Bentuk X (اِسْتَفْعَلَ) sering menyatakan meminta atau menjadikan: meminta seseorang melayani, atau memintanya menyediakan pelayan. Lane mencatat اِسْتَخْدَمْتُهُ sebagai “aku memintanya melayaniku” atau “aku mengambilnya sebagai pelayan”. Arti “menggunakan” dicatat oleh Wiktionary, tidak oleh Lane.',
			note: 'Arti “mempekerjakan” dan “menggunakan” hanya tercatat di Wiktionary.',
			sources: [L(370), verb('استخدم-X-1', true), w],
			confidence: 'high'
		},
		{
			id: 'khdm-mustakhdim',
			lemma: 'مُسْتَخْدِم',
			kind: 'isim-fail',
			pattern: 'مُسْتَفْعِل',
			verbForm: 10,
			glossId: 'yang menggunakan; yang mempekerjakan',
			link: 'Pelaku اِسْتَخْدَمَ. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif bentuk X, yang artinya “menggunakan, mempekerjakan”.',
			register: 'msa',
			note: 'Arti ini hanya tercatat di Wiktionary.',
			sources: [verb('استخدم-X-1', true)],
			confidence: 'medium'
		},
		{
			id: 'khdm-khidmah',
			lemma: 'خِدْمَة',
			kind: 'masdar',
			pattern: 'فِعْلَة',
			glossId: 'pelayanan; jasa',
			link: 'Maṣdar dari خَدَمَ menurut Lane, yang juga mencatat pendapat bahwa ia kata benda biasa. Ibnu Fāris menyebutnya di antara kata dari asal “mengelilingi”. Lane mencatat arti “upah pelayanan”, tetapi menduga arti itu berasal dari zaman sesudah klasik.',
			kindEvidence: L(366),
			sources: [L(366), L(374), maqayisRef(2, 163, 'خدم'), verb('خدم-1'), w],
			confidence: 'high'
		},
		{
			id: 'khdm-istikhdam',
			lemma: 'اِسْتِخْدَام',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'pengangkatan sebagai pelayan; perekrutan pekerja; penggunaan',
			link: 'Maṣdar dari اِسْتَخْدَمَ. Wiktionary mencatat arti “menggunakan” dan “mempekerjakan”, sedangkan Lane mencatat arti “meminta seseorang melayani”.',
			note: 'Arti “perekrutan pekerja” dan “penggunaan” hanya tercatat di Wiktionary.',
			sources: [L(370), verb('استخدم-X-1', true)],
			confidence: 'high'
		},
		{
			id: 'khdm-khadim',
			lemma: 'خَادِم',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'pelayan; pembantu',
			link: 'Pelaku خَدَمَ. Ibnu Fāris menjelaskan: pelayan itu berada di sekeliling yang dilayaninya. Lane mencatatnya untuk laki-laki muda atau perempuan muda, dan mencatat خَادِمَة untuk perempuan. Jamaknya خَدَم (menurut Lane lebih tepat isim jamak), خُدَّام, dan خَدَمَة.',
			sources: [L(379), verb('خدم-1'), maqayisRef(2, 163, 'خدم')],
			confidence: 'high'
		},
		{
			id: 'khdm-makhdum',
			lemma: 'مَخْدُوم',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dilayani; tuan atau kepala',
			link: 'Yang dikenai perbuatan خَدَمَ: yang dilayani, dan dari situ tuan atau kepala. Ibnu Fāris menyebut pelayan “berada di sekeliling مَخْدُومِهِ”.',
			sources: [L(384), verb('خدم-1'), maqayisRef(2, 163, 'خدم')],
			confidence: 'high'
		},
		{
			id: 'khdm-khaddam',
			lemma: 'خَدَّام',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'orang yang banyak melayani; pelayan',
			link: 'Pola فَعَّال menyatakan perbuatan yang banyak atau berulang. Lane mencatatnya sebagai “orang yang banyak melayani”, dan sebagai sebutan lain untuk خَادِم.',
			sources: [L(378), w],
			confidence: 'high'
		},
		{
			id: 'khdm-khadum',
			lemma: 'خَدُوم',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId: 'orang yang banyak melayani',
			link: 'Lane mencatatnya berdampingan dengan خَدَّام sebagai “orang yang banyak melayani”. Jenisnya dipilih dari kandidat pola berdasarkan arti “banyak” itu.',
			kindEvidence: L(378),
			sources: [L(377), L(378), w],
			confidence: 'medium'
		},
		{
			id: 'khdm-khadamah',
			lemma: 'خَدَمَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعَلَة',
			glossId: 'tali kulit anyaman yang diikat melingkar di pergelangan unta; (kiasan) gelang kaki',
			link: 'Ibnu Fāris menyebut الخَدَم sebagai gelang kaki, tunggalnya خَدَمَة, dan mengutip al-Khalīl bahwa خَدَمَة adalah tali kulit yang kuat seperti lingkaran yang diikatkan di pergelangan unta. Menurut al-Khalīl yang dikutip Ibnu Fāris, gelang kaki dinamai خَدَمَة karena itu (وسمي الخلخال خدمة بذلك). Lane mencatat arti kiasan lain, seperti “lingkaran orang”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			sources: [L(375), maqayisRef(2, 162, 'خدم'), w],
			confidence: 'medium'
		},
		{
			id: 'khdm-mukhaddam',
			lemma: 'مُخَدَّم',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId:
				'orang yang punya banyak pelayan; tempat gelang atau tali di kaki; (kuda) yang putih kakinya melingkar',
			link: 'Lane mencatatnya sebagai partisip pasif dari خَدَّمَ: قَوْم مُخَدَّمُونَ adalah kaum yang punya banyak pelayan. Lane dan Ibnu Fāris mencatat arti yang lain: tempat gelang atau tali di betis, dan kuda yang putih kakinya melingkar di atas pergelangan.',
			kindEvidence: L(382),
			sources: [L(382), maqayisRef(2, 162, 'خدم')],
			confidence: 'medium'
		}
	]
};
