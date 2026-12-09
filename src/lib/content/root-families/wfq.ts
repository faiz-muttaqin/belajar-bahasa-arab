import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('wfq', 'وفق');
const L = (entry: number) => lane('uw1', entry);
const M = maqayisRef(6, 128, 'وفق');

/**
 * و ف ق: kesesuaian, kecocokan. Akar lemah (huruf pertama و): pola ditulis eksplisit, tidak
 * dibaca dari lema. Data kata kerja Wiktionary untuk akar ini memuat bentuk akar lain (أفاق،
 * تفوق، تفقأ، انفقأ، استفاق); itu tidak dipakai di sini.
 */
export const wfq: RootFamily = {
	root: 'وفق',
	slug: 'wfq',
	core: {
		short:
			'Kesesuaian: dua hal yang cocok dan selaras; dari situ menyesuaikan, menyetujui, bersepakat, dan keberhasilan.',
		id: 'Ibnu Fāris menyebut akar و ف ق sebagai kata yang menunjukkan ملاءمة الشيئين, kesesuaian dua hal. Contohnya الوفق, yang ia samakan dengan الموافقة (kesesuaian), dan اتفق الشيئان, dua hal itu saling mendekat dan saling cocok. Lane mencatat arti kata kerja bentuk III sebagai sesuai, cocok, atau bersesuaian dengan sesuatu, dan arti bentuk II sebagai menyesuaikan sesuatu pada tujuannya (keterangan Lane dalam kurung siku). Wiktionary menggolongkan akar ini sebagai terkait “kecocokan dan kepantasan” (suiting and befitting). Dari kesesuaian itu bercabang menyesuaikan, menyetujui, bersepakat, kebetulan, dan keberhasilan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'مُلَاءَمَةُ الشَّيْئَيْنِ',
		quotes: [
			maqayis(6, 128, 'وفق', 'الواو والفاء والقاف: كلمة تدل على ملاءمة الشيئين'),
			laneQuote('uw1', 271, 'He, or it, was conformable, or did conformably, to him, or it'),
			wiktQuote('wfq', 'وفق', 'Related to suiting and befitting.')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'wfq-wafiqa',
			lemma: 'وَفِقَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'sesuai; cocok; berjalan sesuai harapan',
			link: 'Kata kerja dasar akar ini. Lane mencatat وَفِقَ أَمْرُهُ, urusannya benar dan sesuai dengan yang dikehendaki (menurut Asās dan Tāj al-‘Arūs). Data kata kerja Wiktionary mencatat arti mendapati cocok, cocok atau menyenangkan, dan berguna.',
			sources: [L(269), verb('وفق-1')],
			confidence: 'high'
		},
		{
			id: 'wfq-wafq',
			lemma: 'وَفْق',
			kind: 'masdar',
			pattern: 'فَعْل',
			verbForm: 1,
			glossId: 'kesesuaian; kecocokan',
			link: 'Maṣdar وَفِقَ menurut data kata kerja Wiktionary. Ibnu Fāris menyebut منه الوفق: الموافقة, darinya الوفق, yaitu kesesuaian. Wiktionary mencatat arti kecukupan, kesesuaian, dan keselarasan.',
			kindEvidence: verb('وفق-1'),
			sources: [M, verb('وفق-1'), w],
			confidence: 'high'
		},
		{
			id: 'wfq-waffaqa',
			lemma: 'وَفَّقَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId:
				'menyesuaikan; mencocokkan; menyesuaikan keadaan; mendamaikan; (tentang Allah) mengarahkan seseorang pada jalan yang benar',
			link: 'Bentuk II. Lane mencatat وَفَّقَ أَمْرَهُ sebagai membuat urusannya berhasil (menurut rujukan yang ia singkat TK); keterangan “menyesuaikan urusannya pada tujuannya dan mengarahkannya pada hasil yang benar” ada dalam kurung siku, jadi tambahan Lane sendiri; وَفَّقَهُ لِأَمْرٍ, menyesuaikannya atau menjadikannya cocok untuk suatu urusan; dan وَفَّقَ بين الشَّيْئَيْنِ, mewujudkan kesesuaian, keselarasan, atau damai di antara dua hal (menurut Muqaddimat al-Adab). Data kata kerja Wiktionary mencatat arti menyesuaikan, mencocokkan sesuatu pada yang lain, serta menyesuaikan keadaan dan mendamaikan.',
			sources: [L(270), verb('وفق-II-1', true), w],
			confidence: 'high',
			awaitsUstadz: true,
			note: 'Lane juga mencatat وَفَّقَهُ ٱللّٰهُ, “Allah mengarahkannya pada jalan yang benar”; di sini hanya dijelaskan arti bahasanya, penjelasan keagamaan menunggu tinjauan ustadz.'
		},
		{
			id: 'wfq-tawfiq',
			lemma: 'تَوْفِيق',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'penyesuaian; pendamaian; keberhasilan',
			link: 'Maṣdar وَفَّقَ menurut data kata kerja Wiktionary. Wiktionary mencatat arti penyesuaian, pendamaian, dan keberhasilan. Lane mencatat pula arti hukum: “a pleading”, sejenis dokumen hukum, dengan rujukan ke مَحْضَر. Di entri مَحْضَر (artikel Lane untuk akar حضر) Lane mengutip Kull hlm. 352: tulisan yang dibuat ketika seseorang mengajukan tuduhan terhadap orang lain disebut تَوْفِيق bila pihak lawan menjawab dan membuktikannya, dan disebut سِجِلّ bila putusan dijatuhkan.',
			sources: [verb('وفق-II-1', true), w, L(274)],
			confidence: 'medium',
			awaitsUstadz: true,
			note: 'Kata ini juga dipakai dalam arti keagamaan (pertolongan dari Allah); di sini hanya dijelaskan arti bahasanya, penjelasan keagamaan menunggu tinjauan ustadz.'
		},
		{
			id: 'wfq-muwaffaq',
			lemma: 'مُوَفَّق',
			kind: 'isim-maful',
			pattern: 'مُفَعَّل',
			verbForm: 2,
			glossId: 'yang berhasil; yang beruntung',
			link: 'Yang dikenai perbuatan وَفَّقَ: yang disesuaikan urusannya hingga berhasil. Data kata kerja Wiktionary mendaftarkannya sebagai partisip pasif bentuk II, dan halaman akar Wiktionary mencatat arti berhasil, makmur, dan beruntung.',
			kindEvidence: verb('وفق-II-1', true),
			sources: [verb('وفق-II-1', true), w],
			confidence: 'medium',
			awaitsUstadz: true,
			note: 'Kata ini juga dipakai dalam arti keagamaan (yang diberi pertolongan oleh Allah); di sini hanya arti bahasanya.'
		},
		{
			id: 'wfq-wafaqa',
			lemma: 'وَافَقَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'sesuai dengan; cocok dengan; menyetujui; sepakat dengan',
			link: 'Bentuk III. Lane mencatat وَافَقَهُ sebagai sesuai dengan, bersesuaian dengan, dan cocok bagi sesuatu, juga وَافَقَهُ عَلَى أَمْرٍ, sepakat dan sependapat dengannya dalam suatu urusan (menurut Tāj al-‘Arūs); dan sebagai bertemu dengannya, sama dengan صَادَفَهُ. Ibnu Fāris menjelaskan ووافقت فلانا dengan menambahkan bahwa seolah keduanya berkumpul dalam keadaan selaras (كأنهما اجتمعا متوافقين). Data kata kerja Wiktionary mencatat arti berhasil, cocok dengan selera, dan bertemu seseorang.',
			sources: [L(271), M, verb('وافق-III-1', true), w],
			confidence: 'high',
			note: 'Salinan OpenITI menulis صادقته pada kalimat Ibnu Fāris. Penyusun data menilai bacaan yang dimaksud صادفته, karena lanjutan kalimat (كأنهما اجتمعا متوافقين) bicara tentang pertemuan dan Lane memberi padanan صَادَفَهُ (bertemu dengannya). Ini penilaian penyusun data; cetakan Maqāyīs belum dicek.'
		},
		{
			id: 'wfq-muwafaqah',
			lemma: 'مُوَافَقَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'persetujuan; kesesuaian; kecocokan',
			link: 'Maṣdar وَافَقَ menurut data kata kerja Wiktionary, yang mencatat وِفَاق dan مُوَافَقَة. Ibnu Fāris menyebut الوفق: الموافقة. Wiktionary mencatat arti kesesuaian, persetujuan, dan pengesahan.',
			sources: [verb('وافق-III-1', true), M, w],
			confidence: 'high'
		},
		{
			id: 'wfq-wifaq',
			lemma: 'وِفَاق',
			kind: 'masdar',
			pattern: 'فِعَال',
			verbForm: 3,
			glossId: 'kesesuaian; kerukunan; kesepakatan',
			link: 'Maṣdar kedua وَافَقَ menurut data kata kerja Wiktionary. Wiktionary mencatat arti kesesuaian, kerukunan, kesepakatan, dan perjanjian.',
			kindEvidence: verb('وافق-III-1', true),
			sources: [verb('وافق-III-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wfq-muwafiq',
			lemma: 'مُوَافِق',
			kind: 'isim-fail',
			pattern: 'مُفَاعِل',
			verbForm: 3,
			glossId: 'yang sesuai; yang setuju; yang cocok',
			link: 'Pelaku وَافَقَ: yang sesuai atau yang setuju. Data kata kerja Wiktionary mendaftarkannya sebagai partisip aktif bentuk III, dan halaman akar Wiktionary mencatat arti sesuai, pantas, dan dapat diterima.',
			sources: [verb('وافق-III-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wfq-tawafuq',
			lemma: 'تَوَافُق',
			kind: 'masdar',
			pattern: 'تَفَاعُل',
			verbForm: 6,
			glossId: 'kesesuaian; kesepakatan; hal saling cocok',
			link: 'Maṣdar تَوَافَقَ menurut data kata kerja Wiktionary; halaman akar Wiktionary mendaftarkannya di antara kata benda akar ini dengan arti kesesuaian dan kesepakatan.',
			sources: [verb('توافق-VI-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'wfq-awfaqa',
			lemma: 'أَوْفَقَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'mendapati urusannya sesuai dengan keinginannya',
			link: 'Bentuk IV. Lane mencatat أَوْفَقَ أَمْرَهُ sebagai ia mendapati urusannya sesuai dengan yang ia inginkan (menurut Tāj al-‘Arūs).',
			sources: [L(272)],
			confidence: 'medium'
		},
		{
			id: 'wfq-awfaq',
			lemma: 'أَوْفَق',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih sesuai; lebih pantas',
			link: 'Halaman akar Wiktionary mencatat أَوْفَق (ditulis اَوْفَق) di daftar kata sifat akar ini dengan arti lebih sesuai, lebih pantas, dan lebih cocok, yaitu bentuk perbandingan dari makna sesuai.',
			kindEvidence: wikt('wfq', 'وفق', 'bagian Adjectives'),
			sources: [wikt('wfq', 'وفق', 'bagian Adjectives')],
			confidence: 'medium'
		},
		{
			id: 'wfq-ittafaqa',
			lemma: 'اِتَّفَقَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'bersepakat; terjadi secara kebetulan; saling cocok',
			link: 'Bentuk VIII. Lane mencatat اِتَّفَقَ sebagai terjadi atau kebetulan, dan اِتَّفَقَ مَعَهُ عَلَى أَمْرٍ sama dengan وَافَقَهُ عَلَى أَمْرٍ, sepakat dengannya dalam suatu urusan. Ibnu Fāris menyebut واتفق الشيئان: تقاربا وتلاءما, dua hal itu saling mendekat dan saling cocok.',
			sources: [L(273), L(271), M, w],
			confidence: 'high'
		},
		{
			id: 'wfq-ittifaq',
			lemma: 'اِتِّفَاق',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'kesepakatan; kebetulan; persesuaian',
			link: 'Halaman akar Wiktionary mendaftarkan اِتِّفَاق di antara kata benda akar ini dengan arti persesuaian, kesepakatan, kebetulan, dan perjanjian. Bentuknya sejalan dengan maṣdar bentuk VIII اِتَّفَقَ.',
			sources: [w],
			confidence: 'medium'
		},
		{
			id: 'wfq-ittifaqiyy',
			lemma: 'اِتِّفَاقِيّ',
			kind: 'isim-mansub',
			pattern: 'اِفْتِعَالِيّ',
			glossId: 'bersifat kebetulan; berdasarkan kesepakatan',
			link: 'Kata bernisbah dari اِتِّفَاق. Lane mencatat إِتِّفَاقِيّ dengan satu arti: kebetulan (tidak disengaja); halaman akar Wiktionary mencatat arti tidak disengaja atau kebetulan, dan berdasarkan kesepakatan.',
			sources: [L(275), w],
			confidence: 'high'
		},
		{
			id: 'wfq-ittifaqiyyah',
			lemma: 'اِتِّفَاقِيَّة',
			kind: 'isim-mansub',
			pattern: 'اِفْتِعَالِيَّة',
			glossId: 'perjanjian; persetujuan; konvensi',
			link: 'Bentuk perempuan bernisbah dari اِتِّفَاق. Halaman akar Wiktionary mencatat arti perjanjian, traktat, dan konvensi.',
			register: 'msa',
			sources: [w],
			confidence: 'low',
			note: 'Hanya Wiktionary yang mencatat kata ini; Lane hanya mencatat bentuk اِتِّفَاقِيّ.'
		},
		{
			id: 'wfq-tawafaqa',
			lemma: 'تَوَافَقَ',
			kind: 'fiil',
			pattern: 'تَفَاعَلَ',
			verbForm: 6,
			glossId: 'saling sesuai; bersepakat satu sama lain',
			link: 'Bentuk VI. Data kata kerja Wiktionary mencatat arti bersepakat satu sama lain; halaman akar Wiktionary mencatat bentuk VI dengan kata benda تَوَافُق, “kesesuaian, kesepakatan”.',
			sources: [verb('توافق-VI-1', true), w],
			confidence: 'medium'
		}
	]
};
