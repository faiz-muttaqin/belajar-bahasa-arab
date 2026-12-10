import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('sbh', 'سبح');
const L = (entry: number) => lane('us0', entry);
const M = (page: number) => maqayisRef(3, page, 'سبح');

/**
 * س ب ح: dua asal menurut Ibnu Fāris, yaitu ibadah dan penyucian (tasbih) serta berenang dan melaju.
 * Akar sehat: wazan dibaca validator dari lema.
 */
export const sbh: RootFamily = {
	root: 'سبح',
	slug: 'sbh',
	core: {
		short: 'Dua asal menurut Ibnu Fāris: ibadah dan penyucian (tasbih), serta berenang dan melaju.',
		id: 'Ibnu Fāris menyebut akar س ب ح sebagai dua asal (أصلان). Asal pertama adalah جنس من العبادة, jenis ibadah: ia menyebut السبحة sebagai الصلاة, khusus yang sunnah dan bukan wajib, dan memasukkan التسبيح, yaitu تنزيه الله dari segala keburukan, sedangkan التنزيه ia jelaskan sebagai التبعيد (menjauhkan). Asal kedua adalah جنس من السعي: السبح dan السباحة, yaitu العوم في الماء (berenang), dan السابح dari kuda, yang bagus merentangkan kedua kaki depannya saat berlari. Wiktionary mencatat dua baris yang sejalan: bebas dari kekurangan atau sempurna, dan terkait berenang. Lane mengawali entri kata kerja dasar dengan arti berenang, lalu mencatat arti kiasan seperti bintang yang melintas di falak, dan mencatat تَسْبِيح dalam entri tersendiri. Lane juga mengutip pendapat sebagian orang yang menurunkan سُبْحَان dari السَّبْح (berenang, cepat, atau menjauh), sedangkan Ibnu Fāris memisahkan dua asal itu. Karena itu cabang diberi nomor asal. Kata bacaan yang bermakna ibadah di sini dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'التَّسْبِيحُ: تَنْزِيهُ اللهِ مِنْ كُلِّ سُوءٍ',
		senses: ['ibadah dan penyucian (tasbih)', 'berenang dan melaju'],
		quotes: [
			maqayis(
				3,
				125,
				'سبح',
				'ومن الباب التسبيح، وهو تنزيه الله جل ثناؤه من كل سوء. والتنزيه: التبعيد.'
			),
			maqayis(3, 126, 'سبح', 'والأصل الآخر السبح والسباحة: العوم في الماء.'),
			laneQuote(
				'us0',
				117,
				'The declaring [God] to be far removed, or free, from every imperfection or impurity'
			),
			wiktQuote('sbh', 'سبح', 'To be free of any imperfection, to be perfect')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'sbh-sabbaha',
			lemma: 'سَبَّحَ',
			kind: 'fiil',
			pattern: 'فَعَّلَ',
			verbForm: 2,
			glossId: 'menyatakan Allah jauh dari segala kekurangan; mengucapkan سُبْحَانَ ٱللّٰهِ',
			link: 'Bentuk II (فَعَّلَ/تَفْعِيل) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu. Lane mencatat سَبَّحَ ٱللّٰهَ sebagai menyatakan Allah jauh dari segala kekurangan (تَنْزِيه), dan Ibnu Fāris menulis bahwa التَّسْبِيح adalah تَنْزِيه الله dari segala keburukan, sedangkan التَّنْزِيه adalah التَّبْعِيد. Lane juga mencatat arti shalat untuk kata kerja ini.',
			note: 'Arti ibadah dijelaskan secara bahasa saja; makna keagamaannya menunggu ustadz.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(117), verb('سبح-II-1', true), M(125), w],
			confidence: 'high'
		},
		{
			id: 'sbh-tasbih',
			lemma: 'تَسْبِيح',
			kind: 'masdar',
			pattern: 'تَفْعِيل',
			verbForm: 2,
			glossId:
				'pernyataan bahwa Allah jauh dari segala kekurangan; ucapan سُبْحَانَ ٱللّٰهِ; menurut Lane juga shalat',
			link: 'Maṣdar سَبَّحَ. Maṣdar bentuk II (تَفْعِيل) sering menyatakan membuat atau menyatakan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti di sumber mengikuti arah itu. Lane menulis تَسْبِيح sebagai pernyataan bahwa Allah jauh dari segala kekurangan atau keburukan, sepadan dengan تَنْزِيه dan تَقْدِيس, dan mencatat bahwa kata ini juga berarti shalat. Ibnu Fāris memasukkan التَّسْبِيح dalam asal pertama.',
			note: 'Penjelasan di sini arti bahasa dari kamus; istilah ibadahnya menunggu ustadz.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(117), verb('سبح-II-1', true), M(125)],
			confidence: 'high'
		},
		{
			id: 'sbh-musabbih',
			lemma: 'مُسَبِّح',
			kind: 'isim-fail',
			pattern: 'مُفَعِّل',
			verbForm: 2,
			glossId: 'yang bertasbih; yang menyatakan Allah jauh dari kekurangan',
			link: 'Pelaku سَبَّحَ (data kata kerja Wiktionary mencatatnya sebagai isim fā‘il bentuk II). Lane mencatat مِنَ المُسَبِّحِينَ pada Qur’an 37:143 dengan arti “orang yang melakukan shalat” menurut sebagian penafsir.',
			note: 'Tafsir ayat hanya dikutip dari catatan Lane; makna keagamaannya menunggu ustadz.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(132), verb('سبح-II-1', true)],
			confidence: 'medium'
		},
		{
			id: 'sbh-subhan',
			lemma: 'سُبْحَان',
			kind: 'masdar',
			pattern: 'فُعْلَان',
			glossId:
				'penyucian dari kekurangan (dipakai dalam ungkapan سُبْحَانَ ٱللّٰهِ); juga ungkapan takjub',
			link: 'Lane mencatat سُبْحَان sebagai maṣdar سَبَحَ yang searti سَبَّحَ, dan sebagai kata benda yang menggantikan maṣdar سَبَّحَ (تَسْبِيح). Lane menerangkan سُبْحَانَ ٱللّٰهِ sebagai pernyataan bahwa Allah jauh dari segala kekurangan, dan mencatat pemakaian سُبْحَانَ مِنْ كَذَا sebagai ungkapan takjub. Ibnu Fāris menulis bahwa orang Arab berkata سبحان من كذا, yakni “betapa jauhnya ia”.',
			note: 'Lane juga mencatat pendapat lain: kata ini nama (isim ‘alam) bagi التَّسْبِيح, atau maṣdar kata kerja yang sudah tidak dipakai. Penjelasan ini arti bahasa saja; makna keagamaannya menunggu ustadz.',
			kindEvidence: L(122),
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(122), M(125), w],
			confidence: 'high'
		},
		{
			id: 'sbh-subbuh',
			lemma: 'سُبُّوح',
			kind: 'belum-ditentukan',
			pattern: 'فُعُّول',
			glossId: 'yang jauh dari segala keburukan dan kekurangan (sifat yang dipakai untuk Allah)',
			link: 'Lane mencatat سُبُّوح (juga dibaca سَبُّوح) sebagai salah satu sebutan untuk Allah karena Dia dijadikan objek تَسْبِيح, sering diikuti قُدُّوس, dengan arti jauh dari segala keburukan dan kekurangan. Ibnu Fāris menulis bahwa di antara sifat Allah ada سبوح, dan asalnya adalah tanzih dari segala yang tidak pantas bagi-Nya.',
			note: 'Lane menyebut wazannya فُعُّول. Pola ini tidak ada dalam daftar pengklasifikasi dan sumber tidak menetapkan jenisnya, jadi jenis dibiarkan belum ditentukan. Penjelasan ini arti bahasa saja; sebutan untuk Allah menunggu ustadz.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(126), M(125), w],
			confidence: 'high'
		},
		{
			id: 'sbh-subhah',
			lemma: 'سُبْحَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَة',
			glossId: 'untaian biji untuk menghitung tasbih; shalat sunnah',
			link: 'Lane mencatat سُبْحَة sebagai biji-biji yang dirangkai pada tali untuk melakukan التَّسْبِيح, lalu sebagai doa dan shalat, wajib atau sunnah, dan khususnya shalat sunnah, “karena tasbih di dalamnya”. Ibnu Fāris menulis bahwa السبحة adalah الصلاة, khusus yang sunnah. Lane menambahkan bahwa menurut Az kata ini pasca-klasik untuk arti biji tasbih.',
			note: 'Sumber tidak menetapkan jenis kata ini. Arti shalat dijelaskan secara bahasa saja.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(121), M(125), w],
			confidence: 'high'
		},
		{
			id: 'sbh-tasbihah',
			lemma: 'تَسْبِيحَة',
			kind: 'belum-ditentukan',
			pattern: 'تَفْعِيلَة',
			glossId: 'satu kali tasbih; satu ucapan tasbih',
			link: 'Lane mencatat تَسْبِيحَات dan تَسَابِيح sebagai jamak تَسْبِيحَة, yaitu satu kali perbuatan تَسْبِيح. Keterangan bentuk tunggal ini berada dalam kurung siku, artinya tambahan Lane sendiri.',
			note: 'Sumber tidak menetapkan jenis kata ini. Arti ibadahnya dijelaskan secara bahasa saja.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(129)],
			confidence: 'medium'
		},
		{
			id: 'sbh-sabaha',
			lemma: 'سَبَحَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'berenang',
			link: 'Kata kerja dasar akar ini. Lane mencatat سَبَحَ sebagai “ia berenang”, lalu arti kiasan: bintang-bintang melintas di falak. Lari kuda yang merentangkan kedua kaki depannya Lane catat sebagai arti maṣdar سَبْح. Ibnu Fāris menyebut السبح والسباحة sebagai العوم في الماء dan menamainya asal kedua.',
			senseIndex: 1,
			sources: [L(116), verb('سبح-1'), maqayisRef(3, 126, 'سبح'), w],
			confidence: 'high'
		},
		{
			id: 'sbh-sabih',
			lemma: 'سَابِح',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'yang berenang; perenang',
			link: 'Pelaku سَبَحَ. Lane mencatatnya sebagai pelaku dalam arti pertama, yaitu berenang, dan menerangkan bahwa untuk kuda سَابِح berarti yang bagus merentangkan kedua kaki depan saat berlari. Ibnu Fāris menyebut السابح من الخيل dalam asal kedua.',
			senseIndex: 1,
			sources: [L(128), verb('سبح-1'), maqayisRef(3, 126, 'سبح')],
			confidence: 'high'
		},
		{
			id: 'sbh-sabbah',
			lemma: 'سَبَّاح',
			kind: 'mubalaghah',
			pattern: 'فَعَّال',
			glossId: 'perenang ulung; orang yang banyak berenang',
			link: 'فَعَّال pada umumnya sifat yang kuat atau berulang (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Sumber sejalan: Lane mencatat سَبَّاح dan سَبُوح sebagai kata sifat dari سَبَحَ dengan makna intensif, bentuk سَبَّاح bermakna perenang yang banyak berenang. Wiktionary mendaftarkan سَبَّاح di antara kata benda akar ini.',
			senseIndex: 1,
			sources: [L(128), w],
			confidence: 'high'
		},
		{
			id: 'sbh-sabuh',
			lemma: 'سَبُوح',
			kind: 'mubalaghah',
			pattern: 'فَعُول',
			glossId:
				'yang sangat banyak berenang; (kuda) yang bagus merentangkan kaki depan saat berlari',
			link: 'فَعُول pada umumnya sifat yang kuat atau berulang (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane mencatat سَبُوح bersama سَابِح dan سَبَّاح sebagai kata sifat dari سَبَحَ, dan menerangkan bahwa bentuk ini bermakna intensif, termasuk untuk kuda. Lane mengarahkan entri سَبُوح ke سَابِح.',
			note: 'Bukan سُبُّوح, sebutan untuk Allah di atas. Wiktionary mendaftarkan keduanya terpisah.',
			kindEvidence: L(128),
			senseIndex: 1,
			sources: [L(128), L(123), w],
			confidence: 'high'
		},
		{
			id: 'sbh-sabh',
			lemma: 'سَبْح',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'renang; (kiasan) lari kuda dengan kaki depan terentang, kecepatan, perjalanan jauh',
			link: 'Lane mencatat سَبْح sebagai maṣdar سَبَحَ, dan arti kiasannya: lari kuda yang merentangkan kaki depan, kecepatan (menurut MF), dan bepergian jauh. Data kata kerja dan halaman akar Wiktionary mencatatnya sebagai maṣdar bentuk I.',
			kindEvidence: L(116),
			senseIndex: 1,
			sources: [L(116), verb('سبح-1'), M(126), w],
			confidence: 'high'
		},
		{
			id: 'sbh-sibahah',
			lemma: 'سِبَاحَة',
			kind: 'masdar',
			pattern: 'فِعَالَة',
			glossId: 'renang',
			link: 'Lane mencatat سِبَاحَة sebagai maṣdar سَبَحَ, atau menurut Msb sekadar kata benda dari kata kerja itu, dengan arti berenang. Ibnu Fāris menyebut السباحة bersama السبح sebagai العوم في الماء.',
			kindEvidence: verb('سبح-1'),
			senseIndex: 1,
			sources: [L(124), verb('سبح-1'), M(126), w],
			confidence: 'high'
		},
		{
			id: 'sbh-masbah',
			lemma: 'مَسْبَح',
			kind: 'isim-makan-zaman',
			pattern: 'مَفْعَل',
			glossId: 'tempat berenang',
			link: 'مَفْعَل pada umumnya nama tempat (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Lane menulis مَسْبَح dalam kurung siku, yaitu tambahan Lane sendiri: tempat berenang, dengan jamak مَسَابِح. Wiktionary mendaftarkannya di antara kata benda akar ini.',
			kindEvidence: L(130),
			senseIndex: 1,
			sources: [L(130), w],
			confidence: 'medium'
		},
		{
			id: 'sbh-sabbahah',
			lemma: 'سَبَّاحَة',
			kind: 'belum-ditentukan',
			glossId: 'jari telunjuk (arti kiasan)',
			link: 'Lane mencatat السَّبَّاحَة dan المُسَبِّحَة sebagai arti kiasan: jari di samping ibu jari, dinamai demikian karena menyerupai orang yang bertasbih saat orang menunjuk dengan jari itu ketika menyatakan keesaan zat ilahi. Keterangan “jari telunjuk” dalam kurung siku adalah tambahan Lane sendiri.',
			note: 'Lane mengarahkan entri السَّبَّاحَة ke المُسَبِّحَة. Penjelasan hanya arti bahasa.',
			senseIndex: 0,
			awaitsUstadz: true,
			sources: [L(133), L(127)],
			confidence: 'medium'
		},
		{
			id: 'sbh-asbaha',
			lemma: 'أَسْبَحَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membuat (seseorang) berenang',
			link: 'Bentuk IV (أَفْعَلَ) sering menyatakan menyebabkan sesuatu demikian (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris). Arti di sumber mengikuti arah itu. Lane mencatat اسبحه sebagai “ia membuatnya berenang” di dalam air atau di atas air, dan Wiktionary menulis “membuat (seseorang) berenang”.',
			senseIndex: 1,
			sources: [L(119), w],
			confidence: 'high'
		}
	]
};
