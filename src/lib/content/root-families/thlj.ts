import type { RootFamily } from '#lib/domain/roots/types.js';
import {
	lane,
	laneQuote,
	maqayis,
	maqayisRef,
	verb,
	wikt,
	wiktLemma,
	wiktQuote
} from './sources.js';

const w = wikt('thlj', 'ثلج');
const L = (entry: number) => lane('uv0', entry);

/** ث ل ج: salju; dari dinginnya bercabang makna mendinginkan, hati yang sejuk dan lega, dan hati yang tumpul. */
export const thlj: RootFamily = {
	root: 'ثلج',
	slug: 'thlj',
	core: {
		short: 'Salju; dari dinginnya bercabang makna mendinginkan dan hati yang menjadi sejuk.',
		id: 'Ibnu Fāris menulis bahwa ث ل ج adalah satu asal, yaitu الثلج المعروف (salju yang dikenal), dan kata-kata dalam babnya bercabang darinya. Lane mencatat ثَلْج sebagai salju yang turun dari langit, dan ثَلَجَتِ السَّمَاءُ sebagai langit menurunkan salju. Dari dinginnya salju, Ibnu Fāris membawa dua pemakaian kiasan ke asal yang sama. Pertama, ثَلِجَ بِخَبَرٍ: orang bergembira karena kabar, sebab kesusahan yang menimpa hati membawa rasa panas, dan ketika datang lawannya datanglah sejuknya kegembiraan. Kedua, مَثْلُوج الْفُؤَاد: orang yang dungu dan lemah, seolah hatinya dipukul dengan salju sehingga panasnya mendingin dan menjadi tumpul. Lane mencatat kedua pemakaian itu dan menandainya sebagai kiasan (pada ثَلِجَ dengan keterangan assumed tropical, yaitu dugaan Lane). Wiktionary hanya mencatat makna “terkait salju”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الثَّلْجُ',
		quotes: [
			maqayis(1, 385, 'ثلج', 'الثاء واللام والجيم أصل واحد، وهو الثلج المعروف.'),
			laneQuote('uv0', 398, 'a thing well known, (S, A, Msb, K,) that falls from the sky'),
			wiktQuote('thlj', 'ثلج', 'related to snow')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'thlj-thalaja',
			lemma: 'ثَلَجَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menurunkan salju (tentang langit)',
			link: 'Arti pertama di Lane: ثَلَجَتِ السَّمَاءُ, langit menurunkan salju, dan ثَلَجَتْنَا السَّمَاءُ, langit menurunkan salju kepada kami. Wiktionary mencatat arti yang sama untuk bentuk I.',
			sources: [L(395), verb('ثلج-1'), w],
			confidence: 'high'
		},
		{
			id: 'thlj-thalija',
			lemma: 'ثَلِجَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'hatinya menjadi sejuk dan lega; bergembira',
			link: 'Pemakaian kiasan dari dingin salju. Lane, mengutip Ibnu al-A‘rābī dan Qāmūs, mencatat bahwa hatinya menjadi sejuk, segar, dan lega akan sesuatu, dan bahwa ia bergembira; Lane menandainya sebagai kiasan menurut dugaannya sendiri (assumed tropical). Ibnu Fāris menulis bahwa orang berkata ثلج بخبر أتاه ketika ia bergembira karena kabar itu, dan menyebutnya masih dalam bab ini.',
			sources: [L(395), verb('ثلج-2'), maqayisRef(1, 386, 'ثلج'), w],
			confidence: 'high'
		},
		{
			id: 'thlj-thallaja',
			lemma: 'ثَلَّجَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'mendinginkan dengan salju atau es; membekukan',
			link: 'Lane menaruh ثَلَّجَ pada entri bentuk I dan, dalam kurung siku sebagai keterangannya sendiri, mencatat bahwa pada masa kini ثَلَّجَهُ berarti mendinginkannya dengan salju atau es, atau membekukannya. Wiktionary mencatat “membekukan, mendinginkan”.',
			register: 'msa',
			sources: [L(395), L(396), verb('ثلج-II-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'thlj-athlaja',
			lemma: 'أَثْلَجَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId:
				'menjadi bersalju (tentang hari atau tahun); mendapati salju; (kiasan) menggembirakan',
			link: 'Lane mencatat arti pertama: hari atau tahun menjadi bersalju; juga mendapati atau memasuki salju. Dari dingin itu Lane mencatat arti yang ia tandai kiasan: اثلجه, ia menggembirakannya (dugaan Lane), dan اثلج صدري, kabar itu menyembuhkan dan menenangkanku. Wiktionary mencatat “turun salju; mendinginkan; menghibur”.',
			sources: [L(397), verb('أثلج-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'thlj-thalj',
			lemma: 'ثَلْج',
			kind: 'isim-jamid',
			pattern: 'فَعْل',
			glossId: 'salju',
			link: 'Makna inti akar. Lane mencatatnya sebagai sesuatu yang dikenal, yang turun dari langit. Ibnu Fāris menyebutnya الثلج المعروف. Wiktionary juga mencantumkannya sebagai maṣdar bentuk I.',
			kindEvidence: L(398),
			sources: [L(398), maqayisRef(1, 385, 'ثلج'), verb('ثلج-1'), w],
			confidence: 'high'
		},
		{
			id: 'thlj-thuluj',
			lemma: 'ثُلُوج',
			kind: 'belum-ditentukan',
			pattern: 'فُعُول',
			glossId: 'salju (jamak); juga ketenangan hati',
			link: 'Lane mencatatnya sebagai jamak ثَلْج. Dalam entri kata kerja, Lane juga mencatat ثُلُوج sebagai maṣdar ثَلَجَتْ نَفْسِي, jiwaku menjadi tenang. Karena pola فُعُول dan dua catatan Lane itu, jenisnya dibiarkan belum ditentukan.',
			sources: [L(398), L(395), w],
			confidence: 'medium'
		},
		{
			id: 'thlj-thalaj',
			lemma: 'ثَلَج',
			kind: 'masdar',
			pattern: 'فَعَل',
			verbForm: 1,
			glossId: 'kelegaan dan kegembiraan hati; (menurut Tāj al-‘Arūs) keyakinan',
			link: 'Lane mencatatnya sebagai maṣdar ثَلِجَ. Lane juga mengutip Tāj al-‘Arūs (TA) bahwa ثَلَج dikatakan berarti keyakinan, karena diambil dari kesenangan orang pada air yang didinginkan dengan salju dan sejenisnya.',
			kindEvidence: L(395),
			sources: [L(395), verb('ثلج-2'), w],
			confidence: 'medium'
		},
		{
			id: 'thlj-thalij',
			lemma: 'ثَلِج',
			kind: 'belum-ditentukan',
			pattern: 'فَعِل',
			glossId: 'dingin (tentang air)',
			link: 'Lane mencatat arti dingin, dipakai untuk air (menurut Qāmūs dan Tāj al-‘Arūs). Data kata kerja Wiktionary mendaftarkan ثَلِج sebagai partisip aktif ثَلِجَ (bergembira) tanpa memberi arti tersendiri.',
			note: 'Pola ambigu; sumber tidak menetapkan jenisnya.',
			sources: [L(399), verb('ثلج-2')],
			confidence: 'medium'
		},
		{
			id: 'thlj-mathluj',
			lemma: 'مَثْلُوج',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId:
				'yang tertimpa salju (tentang tanah); air yang didinginkan dengan salju; (dalam مَثْلُوج الفُؤَاد) dungu',
			link: 'Isim maf‘ūl dari ثَلَجَ: yang dikenai salju. Lane mencatat arti tanah yang ditimpa salju dan air yang didinginkan dengan salju. Dalam مَثْلُوج الفؤاد (hati yang tertimpa salju), Lane mencatat arti kiasan orang yang dungu dan lemah akal. Ibnu Fāris menjelaskannya: seolah hatinya dipukul dengan salju sehingga panasnya mendingin dan ia menjadi tumpul.',
			sources: [L(405), maqayisRef(1, 385, 'ثلج'), maqayisRef(1, 386, 'ثلج'), verb('ثلج-1')],
			confidence: 'high'
		},
		{
			id: 'thlj-thuluj-men',
			lemma: 'ثُلُج',
			kind: 'belum-ditentukan',
			pattern: 'فُعُل',
			glossId: 'orang-orang yang gembira karena kabar; orang-orang yang dungu',
			link: 'Lane mencatat dua arti pada kata ini, yang ia duga kiasan dan yang saling bertolak arah: orang-orang yang gembira karena kabar (menurut Ibnu al-A‘rābī), dan orang-orang yang dungu atau kurang akal (menurut Tāj al-‘Arūs). Kedua arti itu sejalan dengan dua cabang makna dari dingin salju di atas.',
			sources: [L(400)],
			confidence: 'medium'
		},
		{
			id: 'thlj-thallaj',
			lemma: 'ثَلَّاج',
			kind: 'belum-ditentukan',
			pattern: 'فَعَّال',
			glossId: 'penjual salju',
			link: 'Lane (menurut Qāmūs) mencatatnya sebagai penjual salju, searti dengan ثَلْجِيّ (menurut Tāj al-‘Arūs); Wiktionary mencatat arti pedagang salju. Pola فَعَّال di sini menunjuk pekerjaan; sumber tidak menetapkan jenisnya.',
			sources: [L(403), w],
			confidence: 'medium'
		},
		{
			id: 'thlj-thallajah',
			lemma: 'ثَلَّاجَة',
			kind: 'isim-ala',
			pattern: 'فَعَّالَة',
			glossId: 'lemari es',
			link: 'Entri Wiktionary untuk kata ini mencatat arti lemari es dan menyatakannya sebagai kata benda alat dari akar ث ل ج. Halaman akar Wiktionary hanya mencatat arti mesin salju untuk kata yang sama.',
			register: 'msa',
			kindEvidence: wiktLemma('thlj', 'ثلاجة'),
			sources: [wiktLemma('thlj', 'ثلاجة'), w],
			confidence: 'medium'
		},
		{
			id: 'thlj-mathlajah',
			lemma: 'مَثْلَجَة',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَلَة',
			glossId:
				'tempat adanya salju; (menurut Wiktionary, arti masa kini) wadah salju, kotak es, lemari es',
			link: 'Nama tempat dari ثَلْج. Lane (menurut Qāmūs) mencatatnya sebagai tempat yang di dalamnya ada salju; kata “disimpan” dan keterangan “untuk mendinginkan air dan sebagainya di musim panas” adalah tambahan Lane sendiri dalam kurung siku. Wiktionary mencatat arti wadah salju, kotak es, dan lemari es.',
			kindEvidence: L(404),
			note: 'Arti “lemari es” hanya tercatat di Wiktionary. Entri Wiktionary untuk ثَلَّاجَة (cabang tersendiri di bawah) juga mencatat arti lemari es.',
			sources: [L(404), w],
			confidence: 'medium'
		},
		{
			id: 'thlj-tathlij',
			lemma: 'تَثْلِيج',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId: 'pendinginan; pembekuan',
			link: 'Maṣdar ثَلَّجَ menurut data kata kerja Wiktionary, yang mencatat arti kata kerjanya “membekukan, mendinginkan”.',
			register: 'msa',
			sources: [verb('ثلج-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'thlj-ithlaj',
			lemma: 'إِثْلَاج',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'hal turun salju; pendinginan',
			link: 'Maṣdar أَثْلَجَ menurut data kata kerja Wiktionary. Lane menyebutnya maṣdar dalam kurung siku, dan mencatat (menurut Qāmūs) bahwa إِثْلَاج juga searti dengan إِفْلَاج; arti kedua itu tidak diuraikan Lane di entri ini.',
			sources: [L(397), verb('أثلج-IV-1', true)],
			confidence: 'medium'
		}
	]
};
