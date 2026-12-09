import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wiktLemma } from './sources.js';

const L = (entry: number) => lane('uf0', entry);
const M = (page: number) => maqayisRef(4, page, 'فيد');

/**
 * ف ي د: apa yang baru diperoleh (الفائدة), lalu manfaat. Akar lemah (huruf tengah ي): pola ditulis
 * eksplisit, tidak dibaca dari lema. Tidak ada halaman Appendix Wiktionary; sumbernya Lane,
 * Maqāyīs, data kata kerja Wiktionary, dan entri lema Wiktionary. Ibnu Fāris tidak menyatukan
 * kata-kata akar ini dalam satu makna inti, jadi `core.senses` memisahkan tiga kelompok.
 */
export const fyd: RootFamily = {
	root: 'فيد',
	slug: 'fyd',
	core: {
		short:
			'Apa yang baru diperoleh dan manfaatnya (فَائِدَة); Ibnu Fāris juga mencatat za‘farān dan gaya jalan congkak di bawah akar yang sama.',
		id: 'Ibnu Fāris menyebut akar ف ي د sebagai asal yang sahih (أصيل صحيح; ia memakai kata أصيل, bukan أصل), tetapi menyatakan bahwa kata-katanya tidak datang secara qiyās dan akar ini termasuk bab yang tidak bisa diqiyaskan. Ia menyebut beberapa kata di bawahnya: الفيد (za‘farān, dan dari itu rambut di bibir kuda), الفيد dalam arti berjalan congkak (التبختر في المشي), dan الفائدة: استحداث مال وخير, yaitu memperoleh harta dan kebaikan yang baru. Lane mencatat فَائِدَة sebagai manfaat, keuntungan, atau kebaikan yang diperoleh seseorang, termasuk ilmu dan harta. Kata-kata pelajaran (مُفِيد, أَفَادَ, إِفَادَة, اِسْتَفَادَ) bergantung pada kelompok pertama ini. Karena sumbernya sendiri tidak menyatukan semua kata akar ini, tiga kelompok arti dipisahkan. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'الفَائِدَة: اسْتِحْدَاثُ مَالٍ وَخَيْر',
		senses: [
			'Apa yang baru diperoleh; manfaat',
			'Za‘farān dan bahan yang dibasahi air',
			'Berjalan congkak dan pelakunya'
		],
		quotes: [
			maqayis(4, 463, 'فيد', 'الفاء والياء والدال أصيل صحيح، إلا أن كلمه لم تجئ قياسا'),
			maqayis(4, 464, 'فيد', 'والفائدة: استحداث مال وخير'),
			laneQuote('uf0', 2328, 'Profit, advantage, benefit, or good, which God bestows upon a man')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'fyd-fada',
			lemma: 'فَادَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId:
				'(keuntungan) menjadi bagian seseorang atau datang kepadanya; (harta) tetap menjadi miliknya',
			link: 'Lane mencatat فَادَتْ لَهُ فَائِدَةٌ: keuntungan atau manfaat (keterangan di kurung siku adalah tambahan Lane) jatuh kepadanya atau datang kepadanya, dan فَادَ untuk harta: tetap atau menjadi miliknya (ثَبَتَ). Ibnu Fāris menyebut وقد فادت له فائدة. Lane mencatat arti lain untuk kata kerja yang sama (mati, berjalan congkak) yang tidak dibahas di sini.',
			senseIndex: 0,
			sources: [L(2318), M(464)],
			confidence: 'high'
		},
		{
			id: 'fyd-faidah',
			lemma: 'فَائِدَة',
			kind: 'belum-ditentukan',
			pattern: 'فَاعِلَة',
			glossId: 'manfaat; keuntungan; apa yang diperoleh seseorang, baik ilmu maupun harta; faedah',
			link: 'Ibnu Fāris mendefinisikan الفائدة sebagai استحداث مال وخير (memperoleh harta dan kebaikan yang baru). Lane mencatat: keuntungan atau kebaikan yang diperoleh seseorang, yaitu ilmu, adab, dan harta, serta harta atau emas atau perak atau budak yang baru didapat (AZ, Msb). Wiktionary juga memberi arti manfaat dan keuntungan.',
			note: 'Lane memberi dua keterangan asal: kata benda dari فَادَ المَالُ dalam arti ثَبَتَ, atau isim fā‘il dari فَادَتْ لَهُ فَائِدَةٌ (menurut Msb). Wiktionary menyebutnya turunan dari bentuk feminin isim fā‘il فَادَ. Jenisnya tidak ditetapkan di sini karena sumber tidak sepakat. Jamak: فَوَائِد.',
			senseIndex: 0,
			sources: [L(2328), M(464), wiktLemma('fyd', 'فائدة')],
			confidence: 'high'
		},
		{
			id: 'fyd-mufid',
			lemma: 'مُفِيد',
			kind: 'isim-fail',
			pattern: 'مُفْعِل',
			verbForm: 4,
			glossId: 'berguna; bermanfaat',
			link: 'Wiktionary mencatatnya sebagai isim fā‘il dari أَفَادَ dengan arti berguna dan bermanfaat; data kata kerja Wiktionary juga mendaftarkannya sebagai isim fā‘il أَفَادَ.',
			note: 'Jangan tertukar dengan مَفِيد (huruf pertama berfatḥah) yang dicatat Lane sebagai wewangian atau bahan lain yang dicampur atau dibasahi air.',
			senseIndex: 0,
			sources: [wiktLemma('fyd', 'مفيد'), verb('أفاد-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'fyd-afada',
			lemma: 'أَفَادَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId:
				'memberi manfaat atau berguna bagi seseorang; memperoleh manfaat dari sesuatu; memberikan (harta) kepada orang lain; memberitahu',
			link: 'Lane mencatat أَفَادَهُ: memberikan harta kepada orang lain. Dalam tambahan Lane sendiri (kurung siku), kata ini berarti memberi manfaat atau keuntungan kepada seseorang. Ibnu Fāris menyebut dua pemakaian: أَفَدْتُ غَيْرِي dan أَفَدْتُ مِنْ غَيْرِي (kepada orang lain, dan dari orang lain).',
			note: 'Arti memberitahu atau melaporkan hanya ada di Wiktionary (contohnya berita masa kini), tidak di Lane maupun Ibnu Fāris. Cabang ini tidak ditandai sebagai bahasa masa kini karena arti lainnya klasik.',
			senseIndex: 0,
			sources: [L(2320), M(464), wiktLemma('fyd', 'أفاد'), verb('أفاد-IV-1', true)],
			confidence: 'high'
		},
		{
			id: 'fyd-ifadah',
			lemma: 'إِفَادَة',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'pemberian manfaat atau harta; keuntungan; (hukum) kesaksian',
			link: 'Maṣdar dari أَفَادَ: Lane mencatat إِفَادَةٌ sebagai maṣdar أَفَادَهُ مَالًا (memberinya harta), dan Wiktionary mencatat arti keuntungan, serta arti hukum (kesaksian) yang tidak ada di sumber lain.',
			note: 'Pola dasarnya إِفْعَال; huruf tengah yang lemah dibuang dan ة ditambahkan sebagai pengganti (kaidah umum sharaf, bukan keterangan sumber akar ini). Arti hukum hanya dicatat Wiktionary.',
			kindEvidence: L(2320),
			senseIndex: 0,
			sources: [L(2320), wiktLemma('fyd', 'إفادة'), verb('أفاد-IV-1', true)],
			confidence: 'medium'
		},
		{
			id: 'fyd-istafada',
			lemma: 'اِسْتَفَادَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'memperoleh sesuatu untuk dirinya; mengambil manfaat',
			link: 'Lane mencatat اِسْتَفَادَهُ: memperoleh sesuatu (harta dan sebagainya) untuk dirinya sendiri, dan menurut Lane sebagian orang memakai أَفَادَهُ dengan arti yang sama. Dalam tambahan Lane sendiri (kurung siku), اِسْتَفَادَ مِنْهُ berarti memperoleh keuntungan atau manfaat darinya. Data kata kerja Wiktionary mencatat arti memperoleh, mendapat manfaat, dan memanfaatkan.',
			senseIndex: 0,
			sources: [L(2323), verb('استفاد-X-1', true)],
			confidence: 'high'
		},
		{
			id: 'fyd-istifadah',
			lemma: 'اِسْتِفَادَة',
			kind: 'masdar',
			pattern: 'اِسْتِفْعَال',
			verbForm: 10,
			glossId: 'perolehan manfaat; pemanfaatan',
			link: 'Data kata kerja Wiktionary mencatatnya sebagai maṣdar اِسْتَفَادَ; artinya mengikuti arti kata kerja itu.',
			note: 'Pola dasarnya اِسْتِفْعَال; huruf tengah yang lemah dibuang dan ة ditambahkan sebagai pengganti (kaidah umum sharaf, bukan keterangan sumber akar ini).',
			senseIndex: 0,
			sources: [verb('استفاد-X-1', true)],
			confidence: 'medium'
		},
		{
			id: 'fyd-mustafid',
			lemma: 'مُسْتَفِيد',
			kind: 'isim-fail',
			pattern: 'مُسْتَفْعِل',
			verbForm: 10,
			glossId: 'yang memperoleh manfaat',
			link: 'Data kata kerja Wiktionary mencatatnya sebagai isim fā‘il اِسْتَفَادَ; artinya mengikuti arti kata kerja itu.',
			senseIndex: 0,
			sources: [verb('استفاد-X-1', true)],
			confidence: 'low'
		},
		{
			id: 'fyd-fayd',
			lemma: 'فَيْد',
			kind: 'belum-ditentukan',
			pattern: 'فَعْل',
			glossId: 'za‘farān; za‘farān yang dicampur atau dibasahi air; rambut di bibir kuda',
			link: 'Ibnu Fāris menyebut الفيد sebagai za‘farān, dan dari itu rambut di bibir kuda diberi nama. Lane mencatat فَيْد: za‘farān, atau daunnya, atau za‘farān yang dicampur atau dibasahi air, serta rambut di bibir kuda. Ini kelompok arti yang berbeda dari فَائِدَة, dan Ibnu Fāris tidak menghubungkannya.',
			note: 'Lane juga mencatat فَيْد sebagai maṣdar فَادَ. Karena polanya فَعْل dapat berupa maṣdar atau kata benda, jenisnya tidak ditetapkan.',
			senseIndex: 1,
			sources: [L(2324), M(463)],
			confidence: 'high'
		},
		{
			id: 'fyd-mafid',
			lemma: 'مَفِيد',
			kind: 'belum-ditentukan',
			glossId: '(wewangian dan sebagainya) yang dicampur atau dibasahi air',
			link: 'Lane mencatat مَفِيد (huruf pertama berfatḥah) sebagai wewangian atau bahan lain yang dicampur atau dibasahi air, serupa dengan arti فَادَهُ yang dicatat Lane untuk za‘farān.',
			note: 'Kata ini berbeda dari مُفِيد (berguna). Polanya tidak dibaca di sini, jadi jenisnya belum ditentukan.',
			senseIndex: 1,
			sources: [L(2329), L(2318)],
			confidence: 'medium'
		},
		{
			id: 'fyd-fayyad',
			lemma: 'فَيَّاد',
			kind: 'belum-ditentukan',
			pattern: 'فَعَّال',
			glossId: 'orang yang berjalan dengan lenggang congkak; (juga) burung hantu jantan',
			link: 'Ibnu Fāris menyebut رجل فياد, dan menerangkan الفيادة dalam syair Abū al-Najm sebagai orang yang membanggakan diri dan congkak dalam jalannya. Ia menyebut pula الفياد: ذكر البوم (burung hantu jantan). Lane mencatat فَيَّاد dan فَيَّادَة, dan menyebut bahwa ة pada yang kedua ditambahkan untuk memberi makna sangat (sifat).',
			note: 'Pola فَعَّال di sini menunjuk sifat atau pelaku, tetapi artinya juga mencakup kata benda (burung hantu jantan); sumber tidak menetapkan jenisnya. Keterangan Lane tentang ة pada فَيَّادَة menguatkan sifat itu bila ة tertulis.',
			senseIndex: 2,
			sources: [L(2326), M(463), M(464)],
			confidence: 'high'
		}
	]
};
