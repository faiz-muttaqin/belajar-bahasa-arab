import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('frh', 'فرح');
const L = (entry: number) => lane('uf0', entry);

/** ف ر ح: gembira, lawan sedih; Ibnu Fāris memisahkan satu asal lagi, yaitu membebani. */
export const frh: RootFamily = {
	root: 'فرح',
	slug: 'frh',
	core: {
		short: 'Gembira, lawan sedih. Ibnu Fāris menyebut satu asal lagi: membebani.',
		id: 'Ibnu Fāris menyebut dua asal untuk akar ف ر ح. Asal pertama menunjukkan sesuatu yang berlawanan dengan الحزن (sedih), yaitu الفرح (gembira): فَرِحَ يَفْرَحُ فَرَحًا. Asal kedua adalah الإثقال (membebani), yang ia contohkan dengan الإفراح dan sabda tentang مُفْرَح, orang yang terbebani utang. Lane mencatat kedua arti itu pada أَفْرَحَ: membuat gembira, dan juga “utang membebaninya”. Wiktionary hanya mencatat makna “terkait kegembiraan”. Karena itu cabang di bawah diberi nomor asal, dan kata dari asal kedua tidak dibaca sebagai turunan “gembira” menurut pembagian Ibnu Fāris. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خِلَافُ الْحُزْنِ',
		senses: ['gembira, lawan sedih', 'membebani'],
		quotes: [
			maqayis(
				4,
				499,
				'فرح',
				'الفاء والراء والحاء أصلان، يدل أحدهما على خلاف الحزن، والآخر الإثقال.'
			),
			maqayis(4, 500, 'فرح', 'وأما الأصل الآخر فالإفراح، وهو الإثقال.'),
			laneQuote('uf0', 660, 'Joy, mirth, or gladness; or happiness'),
			wiktQuote('frh', 'فرح', 'related joy')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'frh-fariha',
			lemma: 'فَرِحَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'bergembira; senang; puas',
			link: 'Arti pokoknya bergembira, asal pertama menurut Ibnu Fāris yang berlawanan dengan sedih. Lane juga mencatat “puas” dan “bersuka ria secara berlebihan”.',
			senseIndex: 0,
			sources: [L(657), verb('فرح-1'), maqayisRef(4, 499, 'فرح'), w],
			confidence: 'high'
		},
		{
			id: 'frh-farraha',
			lemma: 'فَرَّحَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menggembirakan; membuat senang',
			link: 'Bentuk II (فَعَّلَ) sering menyatakan membuat orang lain menjadi demikian: membuat orang gembira. Lane menyebutnya sebagai padanan أَفْرَحَهُ dengan maṣdar تَفْرِيح.',
			senseIndex: 0,
			sources: [L(659), verb('فرح-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'frh-afraha',
			lemma: 'أَفْرَحَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menggembirakan; membuat senang',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan membuat orang lain menjadi demikian: membuat orang gembira. Lane mencatat arti ini lebih dahulu, lalu arti lain pada kata yang sama.',
			senseIndex: 0,
			sources: [L(659), verb('أفرح-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'frh-afraha-burden',
			lemma: 'أَفْرَحَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membebani (tentang utang atau tanggungan)',
			link: 'Ibnu Fāris menaruhnya pada asal kedua, الإثقال (membebani). Lane mencatat bahwa utang atau sesuatu “membebaninya”, dan juga arti “membuatnya sedih”. Dengan begitu kata ini punya arti yang saling berlawanan.',
			senseIndex: 1,
			sources: [L(659), maqayisRef(4, 500, 'فرح')],
			confidence: 'medium'
		},
		{
			id: 'frh-farah',
			lemma: 'فَرَح',
			kind: 'masdar',
			pattern: 'فَعَل',
			glossId: 'kegembiraan; kesenangan; rasa puas',
			link: 'Maṣdar dari فَرِحَ. Lane mencatat arti “kegembiraan, keriangan; kebahagiaan” dan lawannya حُزْن. Ia juga mencatat arti “rasa puas” serta “bersuka ria berlebihan”. Jamaknya أَفْرَاح; Lane menambahkan, dalam kurung siku sebagai keterangannya sendiri, arti pesta, terutama pernikahan, sebagai pemakaian masa kini.',
			kindEvidence: L(657),
			senseIndex: 0,
			sources: [L(660), L(657), verb('فرح-1'), maqayisRef(4, 499, 'فرح'), w],
			confidence: 'high'
		},
		{
			id: 'frh-tafrih',
			lemma: 'تَفْرِيح',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'perbuatan menggembirakan',
			link: 'Maṣdar dari فَرَّحَ. Lane mencatatnya berdampingan dengan إِفْرَاح.',
			senseIndex: 0,
			sources: [L(659), verb('فرح-II-1', true), w],
			confidence: 'high'
		},
		{
			id: 'frh-ifrah',
			lemma: 'إِفْرَاح',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'perbuatan menggembirakan',
			link: 'Maṣdar dari أَفْرَحَ dalam arti menggembirakan. Lane mencatatnya sebagai maṣdar أَفْرَحَهُ.',
			senseIndex: 0,
			sources: [L(659), verb('أفرح-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'frh-ifrah-burden',
			lemma: 'إِفْرَاح',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pembebanan',
			link: 'Ibnu Fāris memakai kata ini sebagai judul asal kedua: الإفراح وهو الإثقال (membebani). Kata ini terpisah dari asal pertama “gembira”.',
			senseIndex: 1,
			sources: [maqayisRef(4, 500, 'فرح')],
			confidence: 'medium'
		},
		{
			id: 'frh-farih',
			lemma: 'فَرِح',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعِل',
			glossId: 'gembira; senang; puas',
			link: 'Sifat orang yang berada dalam keadaan gembira. Wiktionary mencatatnya sebagai partisip aktif فَرِحَ, dan Lane mencantumkannya sebagai bentuk pertama dari daftar sifat yang berarti “bergembira, riang, senang”. Lane juga mencatat arti “bersuka ria berlebihan”.',
			kindEvidence: verb('فرح-1'),
			senseIndex: 0,
			sources: [L(662), verb('فرح-1'), maqayisRef(4, 499, 'فرح'), w],
			confidence: 'medium'
		},
		{
			id: 'frh-farhan',
			lemma: 'فَرْحَان',
			kind: 'sifah-musyabbahah',
			pattern: 'فَعْلَان',
			glossId: 'gembira; senang',
			link: 'Lane mencatatnya bersama فَرِح sebagai sifat yang berarti “bergembira, riang, senang”, dengan bentuk perempuan فَرْحَى. Jenisnya dipilih dari kandidat pola berdasarkan arti itu.',
			kindEvidence: L(662),
			senseIndex: 0,
			sources: [L(662), L(665), w],
			confidence: 'medium'
		},
		{
			id: 'frh-farhah',
			lemma: 'فَرْحَة',
			kind: 'belum-ditentukan',
			pattern: 'فَعْلَة',
			glossId: 'kegembiraan; sebuah kegembiraan',
			link: 'Lane mencatatnya sebagai “satu kegembiraan atau kebahagiaan”. Sumber yang dikutip tidak menetapkan jenis katanya.',
			senseIndex: 0,
			sources: [L(663), w],
			confidence: 'medium'
		},
		{
			id: 'frh-mafruh',
			lemma: 'مَفْرُوح',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: '(dengan بِهِ) hal yang karenanya orang bergembira; juga: gembira',
			link: 'Isim maf‘ūl dari فَرِحَ بِهِ. Karena فَرِحَ tidak berobjek langsung, Lane mengutip bahwa yang dipakai adalah مَفْرُوحٌ بِهِ, hal yang karenanya orang bergembira, dan tidak مَفْرُوح saja. Lane juga mencatat مَفْرُوح sebagai salah satu bentuk lain فَرِح, gembira.',
			senseIndex: 0,
			sources: [L(670), L(673), verb('فرح-1')],
			confidence: 'medium'
		},
		{
			id: 'frh-mufrih',
			lemma: 'مُفْرِح',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang menggembirakan; hal yang membuat gembira',
			link: 'Pelaku أَفْرَحَ dalam arti menggembirakan. Lane mencatatnya sebagai “hal yang membuat gembira atau bahagia”.',
			senseIndex: 0,
			sources: [L(670), verb('أفرح-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'frh-mufarrih',
			lemma: 'مُفَرِّح',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'penggembira; sejenis obat yang diminumkan kepada orang yang bersedih agar gembira',
			link: 'Pelaku فَرَّحَ. Lane mencatatnya sebagai nama sejenis obat yang diminumkan kepada orang yang bersedih, sehingga ia menjadi gembira.',
			senseIndex: 0,
			sources: [L(671), verb('فرح-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'frh-mifrah',
			lemma: 'مِفْرَاح',
			kind: 'mubalaghah',
			pattern: 'مِفْعَال',
			glossId: 'orang yang sering atau sangat mudah bergembira',
			link: 'Menurut Lane, orang yang banyak atau sering bergembira. Ibnu Fāris menyebutnya sebagai lawan المحزان, yaitu orang yang mudah bersedih. Jenisnya dipilih dari kandidat pola berdasarkan arti “banyak atau sering” itu.',
			kindEvidence: L(672),
			senseIndex: 0,
			sources: [L(672), maqayisRef(4, 500, 'فرح')],
			confidence: 'medium'
		},
		{
			id: 'frh-mufrah',
			lemma: 'مُفْرَح',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'orang yang terbebani utang; orang miskin atau tak punya kerabat',
			link: 'Dari asal kedua, membebani: Lane mencatatnya sebagai orang yang terbebani utang atau denda dan tak sanggup membayar. Ibnu Fāris menyebutnya sebagai orang yang diberati utang.',
			kindEvidence: verb('أفرح-IV-1', true),
			awaitsUstadz: true,
			senseIndex: 1,
			sources: [L(669), L(659), maqayisRef(4, 500, 'فرح')],
			confidence: 'medium'
		}
	]
};
