import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb } from './sources.js';

const L = (entry: number) => lane('ur0', entry);
const M1 = maqayisRef(2, 457, 'رود');
const M2 = maqayisRef(2, 458, 'رود');

/**
 * ر و د: datang dan pergi. Akar lemah (huruf tengah و): pola ditulis eksplisit, tidak dibaca dari lema.
 * Tidak ada halaman Appendix Wiktionary untuk akar ini; sumber utama Lane, Maqāyīs, dan data kata kerja Wiktionary.
 */
export const rwd: RootFamily = {
	root: 'رود',
	slug: 'rwd',
	core: {
		short:
			'Datang dan pergi, mondar-mandir (sebagian besar bab ini menurut Ibnu Fāris); akar ini juga memuat mencari, membujuk, bergerak perlahan, dan, menurut sebagian ahli bahasa, menghendaki.',
		id: 'Ibnu Fāris menyebut bahwa sebagian besar bab ر و د menunjukkan مَجِيء وَذَهَاب, yaitu datang dan pergi dari bertolak ke satu arah. Lane membuka artikelnya dengan رَادَ: datang dan pergi, atau mondar-mandir. Sumber-sumber ini mengaitkan dengan makna itu pengutus yang dikirim mencari rumput dan air (رَائِد), tempat unta mondar-mandir merumput (مَرَاد), alat yang digerakkan bolak-balik di tepi kelopak mata (مِرْوَد), berjalan perlahan (أَرْوَدَ), dan membujuk seseorang agar mau melakukan sesuatu (رَاوَدَ). Ibnu Fāris menyebut sebagian orang berpendapat bahwa asal الإِرَادَة (kehendak) adalah huruf و, dengan alasan orang berkata رَاوَدْتُهُ عَلَى كَذَا, dan Lane mencatat hal yang sama. Karena akar ini lemah, huruf و di tengah tampak sebagai و pada رَوْد tetapi menjadi alif pada رَادَ; pola kata ditulis eksplisit dan tidak dibaca otomatis dari hurufnya. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'مَجِيءٌ وَذَهَابٌ',
		quotes: [
			maqayis(2, 457, 'رود', 'على مجيء وذهاب من انطلاق في جهة واحدة'),
			laneQuote('ur0', 2960, 'He, or it, (a thing, S,) came and went')
		]
	},
	sources: ['lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'rwd-rada',
			lemma: 'رَادَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'datang dan pergi; mondar-mandir; mencari (rumput, air)',
			link: 'Kata kerja dasar akar ini: Lane mencatat arti datang dan pergi, lalu arti mencari rumput dan air; Lane menambahkan dalam kurung siku bahwa arti ini tampaknya mengandung pergi bolak-balik saat mencari. Ibnu Fāris menyebut رادت المرأة untuk perempuan yang hilir mudik ke rumah tetangganya.',
			note: 'Huruf و di tengah menjadi alif (ر-و-د menjadi رَادَ).',
			sources: [L(2960), M2],
			confidence: 'high'
		},
		{
			id: 'rwd-riyad',
			lemma: 'رِيَاد',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId: 'mondar-mandir (misalnya unta di tempat merumput); mencari',
			link: 'Lane mencatat رِيَاد sebagai maṣdar رَادَ, dan Ibnu Fāris mendefinisikannya sebagai unta yang bolak-balik di tempat merumput, datang lalu pergi.',
			kindEvidence: L(2960),
			sources: [L(2960), M2],
			confidence: 'high'
		},
		{
			id: 'rwd-raid',
			lemma: 'رَائِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang diutus lebih dahulu mencari rumput dan air',
			link: 'Pelaku perbuatan رَادَ. Ibnu Fāris menyebut بعثنا رائدا يرود الكلأ, yaitu utusan yang melihat-lihat dan mencari rumput; Lane mencatatnya sebagai orang yang dikirim lebih dahulu mencari rumput, air, dan tempat singgah.',
			sources: [L(2979), M1],
			confidence: 'high'
		},
		{
			id: 'rwd-irtada',
			lemma: 'اِرْتَادَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mencari; sering mendatangi (suatu tempat)',
			link: 'Bentuk VIII (اِفْتَعَلَ). Lane mencatat اِرْتَادَ sejajar dengan رَادَ dalam arti mencari sesuatu, dan Wiktionary memberi arti sering mendatangi suatu tempat dan mencari.',
			sources: [L(2960), L(2964), verb('ارتاد-VIII-1', true)],
			confidence: 'medium'
		},
		{
			id: 'rwd-marad',
			lemma: 'مَرَاد',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat unta mondar-mandir merumput; tempat angin datang dan pergi',
			link: 'Isim tempat. Ibnu Fāris mendefinisikan المَرَاد sebagai tempat hewan gembalaan mondar-mandir (الموضع الذي ترود فيه الراعية); Lane menambahkan arti tempat angin datang dan pergi.',
			kindEvidence: L(2983),
			sources: [L(2983), M2],
			confidence: 'high'
		},
		{
			id: 'rwd-mirwad',
			lemma: 'مِرْوَد',
			kind: 'isim-ala',
			pattern: 'مِفْعَل',
			glossId: 'alat pengoles celak pada mata',
			link: 'Alat yang digerakkan bolak-balik: Lane mencatat arti alat untuk mengoleskan celak (كُحْل) pada mata, dan mengutip penjelasan bahwa ia disebut demikian dari رَادَ “datang dan pergi”. Ibnu Fāris menyamakannya dengan المِيل.',
			sources: [L(2986), M2],
			confidence: 'high'
		},
		{
			id: 'rwd-arwada',
			lemma: 'أَرْوَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'bersikap perlahan dan lembut; memberi tangguh',
			link: 'Bentuk IV (أَفْعَلَ). Ibnu Fāris menyebut أرودت في السير إروادا sebagai berjalan perlahan, “dari kelembutan dalam berjalan”; Lane mencatat arti bersikap lembut dan memberi tangguh.',
			sources: [L(2962), M2],
			confidence: 'high'
		},
		{
			id: 'rwd-ruwayd',
			lemma: 'رُوَيْد',
			kind: 'belum-ditentukan',
			pattern: 'فُعَيْل',
			glossId: 'perlahan; pelan-pelan; beri tangguh',
			link: 'Lane mencatat رُوَيْدًا sebagai “dengan lembut, perlahan” dan menyebut perbedaan pendapat tentang asalnya: bentuk kecil dari رُود, atau pengganti أَرْوِدْ. Ibnu Fāris menyebut رُود sebagai bentuk besar (takbīr) dari رُوَيْد.',
			note: 'Jenisnya belum ditentukan karena sumber sendiri memperselisihkannya.',
			sources: [L(2968), L(2976), M2],
			confidence: 'medium'
		},
		{
			id: 'rwd-rawada',
			lemma: 'رَاوَدَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'membujuk; berupaya agar seseorang mau melakukan sesuatu',
			link: 'Bentuk III (فَاعَلَ) menyatakan perbuatan terhadap orang lain. Ibnu Fāris menyebut راودته على أن يفعل كذا sebagai menghendaki ia melakukannya; Lane mencatat arti meminta sesuatu darinya dan membujuknya dengan cara halus.',
			sources: [L(2961), verb('راود-III-1', true), M1],
			confidence: 'high'
		},
		{
			id: 'rwd-murawadah',
			lemma: 'مُرَاوَدَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'bujukan; upaya membujuk',
			link: 'Maṣdar bentuk III dari رَاوَدَ. Lane (dari al-Miṣbāḥ) menyebut المُرَاوَدَة mengandung makna berbantah (المُخَاصَمَة), karena orang yang menghendaki sesuatu bersikap halus seperti orang yang memperdaya, dan bersungguh-sungguh mencapai maksudnya.',
			sources: [L(2961), verb('راود-III-1', true)],
			confidence: 'high'
		},
		{
			id: 'rwd-arada',
			lemma: 'أَرَادَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'menghendaki; ingin; bermaksud',
			link: 'Bentuk IV (أَفْعَلَ); bentuk tidak lampaunya يُرِيدُ. Lane mencatat arti menghendaki, dan menyebut asalnya dengan و (أَرْوَدَهُ) karena orang berkata رَاوَدَهُ. Ibnu Fāris menyebut pendapat sebagian orang yang sama.',
			sources: [L(2962), verb('أراد-IV-1', true), M2],
			confidence: 'high'
		},
		{
			id: 'rwd-iradah',
			lemma: 'إِرَادَة',
			kind: 'masdar',
			pattern: 'إِفَالَة',
			verbForm: 4,
			glossId: 'kehendak; keinginan',
			link: 'Maṣdar bentuk IV dari أَرَادَ. Lane mencatatnya sebagai maṣdar أَرَادَهُ, dan Ibnu Fāris menyebut sebagian orang yang menganggap asal الإِرَادَة adalah و.',
			note: 'Asalnya إِرْوَاد (إِفْعَال); huruf و dibuang dan diganti ة di akhir, sehingga tampak sebagai إِفَالَة.',
			kindEvidence: L(2962),
			sources: [L(2962), verb('أراد-IV-1', true), M2],
			confidence: 'high'
		},
		{
			id: 'rwd-murid',
			lemma: 'مُرِيد',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'yang menghendaki',
			link: 'Pelaku perbuatan أَرَادَ. Wiktionary mendaftarnya sebagai participle aktif. Lane mencatat arti istilah pasca-klasik pada entri tersendiri; arti itu tidak dimuat di sini.',
			sources: [verb('أراد-IV-1', true), L(2987)],
			confidence: 'medium'
		},
		{
			id: 'rwd-irtiyad',
			lemma: 'اِرْتِيَاد',
			kind: 'masdar',
			pattern: 'اِفْتِعَال',
			verbForm: 8,
			glossId: 'pencarian; hal sering mendatangi (suatu tempat)',
			link: 'Maṣdar bentuk VIII dari اِرْتَادَ. Lane mencatatnya sebagai maṣdar اِرْتَادَ, dan data kata kerja Wiktionary mendaftarkannya pula.',
			sources: [L(2960), verb('ارتاد-VIII-1', true)],
			confidence: 'high'
		},
		{
			id: 'rwd-rud',
			lemma: 'رُود',
			kind: 'belum-ditentukan',
			pattern: 'فُعْل',
			glossId: 'kelembutan; sikap perlahan',
			link: 'Lane mencatat رُود sebagai kelembutan atau cara bertindak perlahan, misalnya يَمْشِي عَلَى رُودٍ (berjalan perlahan). Ibnu Fāris menyebut تكبير رويد رود, yaitu رُود sebagai bentuk “besar” dari رُوَيْد.',
			sources: [L(2968), M2],
			confidence: 'high'
		},
		{
			id: 'rwd-murad',
			lemma: 'مُرَاد',
			kind: 'isim-maful',
			pattern: 'مُفْعَل',
			verbForm: 4,
			glossId: 'yang dikehendaki; yang dimaksud',
			link: 'Yang dikenai perbuatan أَرَادَ. Lane mencatat arti yang dikehendaki, dicari, dan dipilih; Wiktionary mendaftarnya sebagai participle pasif.',
			kindEvidence: verb('أراد-IV-1', true),
			sources: [L(2984), verb('أراد-IV-1', true)],
			confidence: 'high'
		}
	]
};
