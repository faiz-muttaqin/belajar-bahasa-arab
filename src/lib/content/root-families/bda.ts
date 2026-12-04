import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb } from './sources.js';

const L = (entry: number) => lane('ub0', entry);
const M1 = maqayisRef(1, 212, 'بدء');
const M2 = maqayisRef(1, 213, 'بدء');

/**
 * ب د ء: memulai. Akar berhamzah (huruf ketiga ء): pola ditulis eksplisit, tidak dibaca dari lema.
 * Ibnu Fāris dan Lane menulis akar ini بدأ; di sini ditulis بدء sesuai daftar akar proyek.
 * Tidak ada halaman Appendix Wiktionary untuk akar ini; sumber utama Lane, Maqāyīs, dan data kata kerja Wiktionary.
 */
export const bda: RootFamily = {
	root: 'بدء',
	slug: 'bda',
	core: {
		short: 'Memulai sesuatu; dari situ permulaan, yang memulai, dan yang dimulai.',
		id: 'Ibnu Fāris menyebut akar ب د ء sebagai kata yang berasal dari الافْتِتَاح, yaitu memulai sesuatu: بدأتُ بالأمر وابتدأتُ. Lane membuka artikelnya dengan بَدَأَ بِهِ, yaitu memulai dengan sesuatu atau mendahulukannya. Dari makna inti ini bercabang perbuatan memulai (بَدَأَ، اِبْتَدَأَ), permulaan (بَدْء), pelaku dan yang dikenai perbuatan (بَادِئ، مَبْدُوء), serta tempat atau waktu mulai (مَبْدَأ). Ibnu Fāris juga menghubungkan sebagian kata lain dengan makna ini, misalnya البدأة (bagian, النَّصِيب), karena menurutnya setiap orang yang punya bagian lebih dahulu menyebut bagiannya sendiri sebelum yang lain, dan itulah yang terpenting baginya. Karena akar ini berhamzah, pola kata ditulis eksplisit dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الافْتِتَاحُ',
		quotes: [
			maqayis(1, 212, 'بدء', 'الباء والدال والهمزة من افتتاح الشيء، يقال: بدأت بالأمر وابتدأت'),
			laneQuote('ub0', 332, 'He began with it')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'bda-bada',
			lemma: 'بَدَأَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'memulai; mendahulukan',
			link: 'Kata kerja dasar akar ini: Lane mencatat بَدَأَ بِهِ sebagai memulai dengan sesuatu dan mendahulukannya (قَدَّمَهُ). Ibnu Fāris menyebut بدأت بالأمر sebagai contoh makna memulai.',
			sources: [L(332), verb('بدأ-1'), M1],
			confidence: 'high'
		},
		{
			id: 'bda-ibtada',
			lemma: 'اِبْتَدَأَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'memulai; mengawali',
			link: 'Bentuk VIII (اِفْتَعَلَ). Lane menyamakan ابتدأ بِهِ dengan بَدَأَ بِهِ, dan Ibnu Fāris menyebut ابتدأت bersama بدأت.',
			sources: [L(332), L(335), verb('ابتدأ-VIII-1', true), M1],
			confidence: 'high'
		},
		{
			id: 'bda-abda',
			lemma: 'أَبْدَأَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId:
				'memulai; mendahulukan; mengadakan sesuatu untuk pertama kali; mengerjakan hal yang baru',
			link: 'Bentuk IV (أَفْعَلَ). Lane merujuk أبدأ ke arti بَدَأَ, mencatat arti mengadakan sesuatu untuk pertama kali, dan juga mengerjakan sesuatu yang baru atau belum pernah ada. Ibnu Fāris menyebut أبدأت من أرض إلى أخرى, yaitu keluar dari satu tanah menuju tanah lain.',
			sources: [L(333), L(332), M2],
			confidence: 'medium'
		},
		{
			id: 'bda-bad',
			lemma: 'بَدْء',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'permulaan; awal; perbuatan memulai',
			link: 'Kata benda dari بَدَأَ. Lane mencatat بَدْء sebagai maṣdar بَدَأَ, yaitu perbuatan memulai atau mengerjakan sesuatu lebih dahulu.',
			kindEvidence: L(336),
			sources: [L(336), verb('بدأ-1')],
			confidence: 'high'
		},
		{
			id: 'bda-bad-ah',
			lemma: 'بَدْأَة',
			kind: 'masdar',
			pattern: 'فَعْلَة',
			glossId:
				'permulaan; perjalanan berangkat pasukan (lawan رَجْعَة); bagian (النَّصِيب, menurut Ibnu Fāris)',
			link: 'Lane mengacu بَدْأَة ke بَدْء, dan mencatat arti perjalanan berangkat suatu ekspedisi perang, lawan dari رَجْعَة (perjalanan pulang). Ibnu Fāris mencatat البدأة sebagai bagian (النصيب). Data Wiktionary mendaftarnya sebagai salah satu maṣdar بَدَأَ.',
			kindEvidence: verb('بدأ-1'),
			sources: [L(339), verb('بدأ-1'), M2],
			confidence: 'medium'
		},
		{
			id: 'bda-bidayah',
			lemma: 'بِدَايَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'permulaan; awal',
			link: 'Data Wiktionary mendaftar بِدَايَة sebagai maṣdar بَدَأَ. Lane mencatat bahwa sebagian ahli bahasa menganggapnya kata awam (rusakan dari بِدَاءَة), sedangkan seorang ahli bahasa yang dikutip Lane (IKtt) berpendapat itu logat kaum Anshar.',
			note: 'Lane menimbang kata ini; arti “permulaan” sendiri jelas.',
			kindEvidence: verb('بدأ-1'),
			sources: [verb('بدأ-1'), L(336)],
			confidence: 'medium'
		},
		{
			id: 'bda-badi',
			lemma: 'بَادِئ',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang memulai',
			link: 'Pelaku perbuatan بَدَأَ. Lane mencatatnya sebagai participle aktif dari kata kerja ini, dan Ibnu Fāris menyebut الله المبدئ والبادئ. Pemakaiannya untuk Allah hanya dicatat; penjelasannya menunggu ustadz.',
			awaitsUstadz: true,
			sources: [L(350), verb('بدأ-1'), M1],
			confidence: 'high'
		},
		{
			id: 'bda-mabduu',
			lemma: 'مَبْدُوء',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dimulai',
			link: 'Yang dikenai perbuatan بَدَأَ. Lane mencatatnya sebagai participle pasif dari kata kerja ini.',
			sources: [L(356), verb('بدأ-1')],
			confidence: 'high'
		},
		{
			id: 'bda-ibtidaa',
			lemma: 'اِبْتِدَاء',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'permulaan; pengawalan',
			link: 'Maṣdar bentuk VIII dari اِبْتَدَأَ. Data Wiktionary mencatatnya sebagai maṣdar kata kerja itu.',
			sources: [verb('ابتدأ-VIII-1', true), L(332)],
			confidence: 'high'
		},
		{
			id: 'bda-mubtadi',
			lemma: 'مُبْتَدِئ',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'yang memulai',
			link: 'Pelaku perbuatan اِبْتَدَأَ. Data Wiktionary mencatatnya sebagai participle aktif kata kerja itu.',
			sources: [verb('ابتدأ-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'bda-mubtada',
			lemma: 'مُبْتَدَأ',
			kind: 'isim-maful',
			pattern: 'مُفْتَعَل',
			verbForm: 8,
			glossId: 'yang dimulai; (istilah tata bahasa) mubtada’',
			link: 'Yang dikenai perbuatan اِبْتَدَأَ. Lane menyebut dalam tanda kurung siku bahwa dalam tata bahasa kata ini dipasangkan dengan خَبَر.',
			kindEvidence: verb('ابتدأ-VIII-1', true),
			sources: [L(357), verb('ابتدأ-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'bda-mabda',
			lemma: 'مَبْدَأ',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat atau waktu permulaan; prinsip pertama suatu ilmu',
			link: 'Lane menyebut dalam tanda kurung siku bahwa asalnya isim tempat dan waktu dari بَدَأَ, “tempat dan waktu memulai”, dan juga arti “prinsip atau kaidah pertama suatu ilmu”.',
			kindEvidence: L(352),
			sources: [L(352)],
			confidence: 'medium'
		},
		{
			id: 'bda-mubdi',
			lemma: 'مُبْدِئ',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang memulai (menjadikan adanya) sesuatu',
			link: 'Pelaku perbuatan أَبْدَأَ. Ibnu Fāris menyebut الله المبدئ والبادئ, dan Lane mencatat pemakaiannya untuk Allah sebagai yang memulai adanya sesuatu. Penjelasan keagamaannya menunggu ustadz; di sini hanya arti bahasanya.',
			awaitsUstadz: true,
			sources: [L(354), M1],
			confidence: 'medium'
		}
	]
};
