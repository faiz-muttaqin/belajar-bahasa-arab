import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('hsb', 'حسب');
const L = (entry: number) => lane('u_H0', entry);
const M = (page: number) => maqayisRef(2, page, 'حسب');

/**
 * ح س ب: menghitung. Ibnu Fāris memisahkan empat asal (menghitung; mencukupi; bantal kecil;
 * putih kemerahan karena penyakit), jadi cabang diberi nomor asal.
 */
export const hsb: RootFamily = {
	root: 'حسب',
	slug: 'hsb',
	core: {
		short:
			'Menghitung, lalu menganggap dan memperhitungkan. Ibnu Fāris menyebut tiga asal lain: mencukupi, bantal kecil, dan kulit yang memutih karena penyakit.',
		id: 'Ibnu Fāris menyebut empat asal untuk akar ح س ب (الحاء والسين والباء أصول أربعة). Asal pertama adalah العد, menghitung: حسبت الشيء أحسبه حسبا وحسبانا. Menurutnya الحسبان الظن (menyangka) termasuk qiyās bab ini, dan ia membedakannya dari menghitung hanya dengan perubahan harakat dan tasrif, dengan makna yang satu. Dari asal ini ia memasukkan الحسب (yang dihitung dari seseorang, yaitu leluhur yang mulia), احتسب فلان ابنه (menghitung anak yang wafat sebagai simpanan di sisi Allah), الحسبة (احتسابك الأجر), dan حسن الحسبة بالأمر (pandai mengatur urusan). Asal kedua adalah الكفاية, mencukupi: شيء حساب أي كاف, dan أحسبت فلانا إذا أعطيته ما يرضيه. Asal ketiga adalah الحسبان, bentuk jamak حسبانة, bantal kecil, dan dari asal ini ia juga menyebut anak panah kecil dan belalang. Asal keempat adalah الأحسب, orang yang kulitnya memutih karena penyakit sehingga rambutnya rusak. Lane memuat arti-arti itu: menghitung (حَسَبَهُ), menyangka (حَسِبَهُ), mencukupi (أَحْسَبَهُ), bantal kecil, dan unta atau orang berwarna putih kemerahan. Wiktionary hanya mencatat bahwa akar ini berkaitan dengan menghitung, memperkirakan, berpikir, dan komputasi. Karena itu cabang di bawah diberi nomor asal menurut urutan Ibnu Fāris. Kata keagamaan seperti حَسِيب dan حِسَاب dijelaskan secara bahasa saja. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'العَدّ',
		senses: [
			'menghitung, menyangka, dan memperhitungkan',
			'mencukupi',
			'bantal kecil, anak panah kecil, dan belalang',
			'kulit memutih karena penyakit'
		],
		quotes: [
			maqayis(2, 59, 'حسب', 'الحاء والسين والباء أصول أربعة:'),
			maqayis(2, 59, 'حسب', 'فالأول: العد. تقول: حسبت الشيء أحسبه حسبا وحسبانا.'),
			maqayis(2, 60, 'حسب', 'والأصل الثاني: الكفاية. تقول شيء حساب، أي كاف.'),
			laneQuote('u_H0', 1178, 'He numbered, counted, reckoned, calculated, or computed, it'),
			laneQuote('u_H0', 1181, 'He gave him what sufficed, or satisfied, him'),
			wiktQuote('hsb', 'حسب', 'Related to counting, estimation, or thinking')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'hsb-hasaba',
			lemma: 'حَسَبَ',
			kind: 'fiil',
			pattern: 'فَعَلَ',
			verbForm: 1,
			glossId: 'menghitung; memperhitungkan',
			link: 'Arti pertamanya menghitung, sesuai asal pertama Ibnu Fāris: العد, حسبت الشيء أحسبه حسبا وحسبانا. Lane mencatat حَسَبَهُ sebagai menghitung, menjumlahkan, atau memperhitungkannya (misalnya harta), dan contoh مَنْ يَقْدِرُ عَلَى عَدِّ الرَّمْلِ وَحَسْبِ الحَصَى, “siapa yang mampu menghitung pasir dan mengira kerikil”.',
			senseIndex: 0,
			sources: [L(1178), verb('حسب-1'), M(59), w],
			confidence: 'high'
		},
		{
			id: 'hsb-hasiba',
			lemma: 'حَسِبَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'menyangka; mengira; menganggap',
			link: 'Ibnu Fāris menulis ومن قياس الباب الحسبان الظن: ia menganggap arti “menyangka” sebagai qiyās dari menghitung, karena orang yang berkata حسبته كذا seakan-akan berkata bahwa sesuatu itu termasuk yang ia hitung dari hal-hal yang ada. Lane mencatat حَسِبَهُ كَذَا sebagai menghitung atau mengira sesuatu demikian, misalnya حَسِبْتُهُ صَالِحًا, “aku mengira dia saleh”.',
			senseIndex: 0,
			sources: [L(1178), verb('حسب-2'), M(59), w],
			confidence: 'high'
		},
		{
			id: 'hsb-ahsaba',
			lemma: 'أَحْسَبَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'memberi seseorang sampai ia merasa cukup; mencukupinya',
			link: 'Bentuk IV (أَفْعَلَ) pada umumnya menyatakan menjadikan (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti membuat orang merasa cukup sejalan dengan itu, tetapi Lane juga mencatat حَسَّبَهُ (bentuk II) dengan arti yang sama, jadi arah umum wazan tidak membedakan keduanya. Ibnu Fāris menulis ويقال: أحسبت فلانا، إذا أعطيته ما يرضيه, di bawah asal kedua. Lane mencatat أَحْسَبَهُ sebagai memberinya apa yang mencukupi atau memuaskannya, dan sebagai sesuatu yang mencukupinya.',
			senseIndex: 1,
			sources: [L(1181), M(60)],
			confidence: 'high'
		},
		{
			id: 'hsb-ihtasaba',
			lemma: 'اِحْتَسَبَ',
			kind: 'fiil',
			pattern: 'اِفْتَعَلَ',
			verbForm: 8,
			glossId: 'mengharap pahala dari Allah; memperhitungkan; menganggap penting',
			link: 'Ibnu Fāris menulis احتسب فلان ابنه، إذا مات كبيرا, karena ia menghitung anak itu di antara hal yang tersimpan baginya di sisi Allah. Lane mencatat اِحْتَسَبَ أَجْرًا sebagai mengharapkan atau mencari pahala dari Allah, dan اِحْتَسَبْتُ بِالشَّيْءِ sebagai memasukkannya dalam perhitungan atau menganggapnya penting. Data kata kerja Wiktionary mencatat arti memperhitungkan dan mempertimbangkan.',
			awaitsUstadz: true,
			note: 'Arti mengharap pahala adalah istilah ibadah; di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(1183), verb('احتسب-VIII-1', true), M(60), w],
			confidence: 'high'
		},
		{
			id: 'hsb-hisab',
			lemma: 'حِسَاب',
			kind: 'masdar',
			pattern: 'فِعَال',
			glossId: 'hitungan; perhitungan; hisab',
			link: 'Lane mencatat حِسَاب sebagai maṣdar حَسَبَ pada umumnya, dan kadang maṣdar حَاسَبَ, yaitu menghitung atau memperhitungkan. Maṣdar bentuk I tidak punya satu pola yang menetapkan arah makna (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), jadi pola فِعَال tidak dipakai untuk menarik arti; arah wazan tidak menetapkan arti di sini, dan arti hitungan mengikuti Lane. Lane juga memuat ungkapan يَوْمُ الحِسَابِ; penjelasan keagamaannya menunggu ustadz. Lane mencatat pula حِسَاب sebagai “sesuatu yang mencukupi, pemberian”, dan Ibnu Fāris menyebut شيء حساب, “cukup”, di bawah asal kedua; arti itu masuk asal lain dan tidak dibaca sebagai turunan menghitung.',
			kindEvidence: L(1178),
			awaitsUstadz: true,
			note: 'Ungkapan يَوْمُ الحِسَابِ adalah istilah keagamaan; di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(1191), L(1178), verb('حسب-1'), M(60), w],
			confidence: 'high'
		},
		{
			id: 'hsb-husban',
			lemma: 'حُسْبَان',
			kind: 'masdar',
			pattern: 'فُعْلَان',
			glossId: 'hitungan; perhitungan',
			link: 'Maṣdar bentuk I tidak punya satu pola yang menetapkan arah makna (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), jadi pola فُعْلَان tidak dipakai untuk menarik arti; arti mengikuti sumber. Ibnu Fāris menyebut حسبت الشيء أحسبه حسبا وحسبانا, dan Lane mencatat حُسْبَان sebagai salah satu maṣdar حَسَبَ, sama artinya dengan حِسَاب. Menurut Al-Akhfasy dan sebagian lain, حُسْبَان adalah jamak حِسَاب bila حِسَاب berarti hal yang dihitung. Lane juga memuat arti lain حُسْبَان (hukuman, bencana, belalang, anak panah kecil); Ibnu Fāris menaruh anak panah kecil dan belalang di asal ketiga, lihat cabang asal ketiga.',
			kindEvidence: L(1178),
			senseIndex: 0,
			sources: [L(1189), L(1178), L(1191), M(59), verb('حسب-1'), w],
			confidence: 'high'
		},
		{
			id: 'hsb-hasb',
			lemma: 'حَسْب',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'cukup; yang mencukupi',
			link: 'Asal kedua. Maṣdar bentuk I tidak punya satu pola yang menetapkan arah makna (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), jadi pola فَعْل tidak dipakai untuk menarik arti; arti mengikuti sumber. Ibnu Fāris menulis الكفاية, “mencukupi”. Lane mencatat حَسْب sebagai kecukupan (K), kata yang sama artinya dengan كَافٍ (Misbāh) atau كَفَى (Ṣiḥāḥ, K), dan menurut Ṣiḥāḥ pada asalnya maṣdar. Contohnya حَسْبُكَ دِرْهَمٌ, “satu dirham cukup bagimu”. Lane juga mencatat حَسْبُكَ ٱللّٰهُ, “Allah cukup bagimu”, menurut Al-Farrā’ pada ayat. Maṣdar حَسْب untuk menghitung (asal pertama) adalah arti lain.',
			kindEvidence: L(1185),
			awaitsUstadz: true,
			note: 'Ungkapan حَسْبُنَا ٱللّٰهُ dan sejenisnya dipakai dalam dzikir; penjelasan keagamaannya menunggu tinjauan ustadz. Di sini hanya arti bahasa.',
			senseIndex: 1,
			sources: [L(1185), M(60), w],
			confidence: 'high'
		},
		{
			id: 'hsb-hasib',
			lemma: 'حَسِيب',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId:
				'penghitung atau penuntut perhitungan; yang mencukupi; (juga) orang yang mulia (memiliki ḥasab)',
			link: 'Lane mencatat حَسِيب sebagai penghitung atau penuntut perhitungan, atau pemberi apa yang mencukupi (K, TA), dari أَحْسَبَ; menurut TA, فَعِيل di sini bermakna مُفْعِل. Penulis menaruh dua arti itu masing-masing di asal pertama dan kedua Ibnu Fāris; sumber tidak menyatakan pemetaan itu. Lane memuat pula arti orang yang memiliki ḥasab, yaitu dermawan atau terhormat (Misbāh). Sumber yang dikutip tidak menetapkan jenis kata ini.',
			awaitsUstadz: true,
			note: 'Kata ini salah satu Asmaul Husna (الحَسِيب) dan dipakai dalam dzikir; di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(1192), verb('حسب-3'), w],
			confidence: 'high'
		},
		{
			id: 'hsb-hisbah',
			lemma: 'حِسْبَة',
			kind: 'belum-ditentukan',
			pattern: 'فِعْلَة',
			glossId: 'hal mengharap pahala dari Allah atas suatu perbuatan; kepandaian mengatur urusan',
			link: 'Ibnu Fāris menulis والحسبة: احتسابك الأجر, dan فلان حسن الحسبة بالأمر, إذا كان حسن التدبير, “fulan pandai mengatur urusan”. Menurutnya arti kedua bukan dari mengharap pahala, tetapi tetap dari bab ini karena orang yang pandai mengatur tahu bilangan setiap hal dan tempatnya. Lane mencatat حِسْبَة sebagai kata benda dari اِحْتَسَبَ أَجْرًا (Ṣiḥāḥ, Misbāh, K), dan حَسَنُ الحِسْبَةِ sebagai pandai mengelola urusan, yang menurut Misbāh bukan dari mengharap pahala. Sumber yang dikutip tidak menetapkan jenis kata ini.',
			awaitsUstadz: true,
			note: 'Arti mengharap pahala adalah istilah ibadah; di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(1188), M(60), w],
			confidence: 'high'
		},
		{
			id: 'hsb-hasab-counted',
			lemma: 'حَسَب',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'yang dihitung; jumlah atau kadar; (dalam بِحَسَبِ) menurut ukuran',
			link: 'Lane mencatat حَسَب sebagai sama dengan مَحْسُوب, yang dihitung, dari wazan فَعَل yang bermakna مَفْعُول (Ṣiḥāḥ), lalu jumlah, kadar, atau nilai, misalnya الأَجْرُ بِحَسَبِ مَا عَمِلْتَ, “ganjaran sesuai kadar yang kamu kerjakan”. Jenis kata tidak ditetapkan di sini: menurut Ṣiḥāḥ, حَسَب adalah فَعَل dalam arti مَفْعُول.',
			senseIndex: 0,
			sources: [L(1186)],
			confidence: 'medium'
		},
		{
			id: 'hsb-hasab-honour',
			lemma: 'حَسَب',
			kind: 'belum-ditentukan',
			pattern: 'فَعَل',
			glossId: 'kemuliaan yang dibanggakan dari perbuatan sendiri atau leluhur',
			link: 'Ibnu Fāris menulis ومن الباب الحسب الذي يعد من الإنسان, dan menukil ahli bahasa bahwa maknanya orang menghitung leluhur yang mulia. Lane mencatat حَسَب pada asalnya sebagai perbuatan atau sifat leluhur yang dihitung sebagai sebab kebanggaan, lalu perbuatan sendiri; dalam sumber yang Lane kutip arti ini juga ditafsirkan sebagai agama atau harta. Menurut TA yang dikutip Lane, pada arti agama dan arti harta kata ini tidak punya kata kerja padanan; untuk arti kemuliaan Lane mencatat kata kerja حَسُبَ (maṣdar حَسَابَة dan حَسَب), “ia bercirikan ḥasab”.',
			senseIndex: 0,
			sources: [L(1186), L(1178), verb('حسب-3'), M(59), w],
			confidence: 'medium'
		},
		{
			id: 'hsb-muhasabah',
			lemma: 'مُحَاسَبَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'hal meminta pertanggungjawaban; perhitungan antara dua pihak',
			link: 'Maṣdar bentuk III dari حَاسَبَ. Lane mencatat مُحَاسَبَة sebagai maṣdar حَاسَبَهُ, dan juga حَاسَبَهُ عَلَيْهِ; terjemahannya, “ia menghitung bersamanya” dan “ia menuntut pertanggungjawabannya atas hal itu”, ada dalam kurung siku Lane, yaitu tambahan Lane. Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti itu sejalan. Data kata kerja Wiktionary mencatat arti menyelesaikan perhitungan dan menuntut pertanggungjawaban.',
			senseIndex: 0,
			sources: [L(1180), verb('حاسب-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hsb-hasib-actor',
			lemma: 'حَاسِب',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			verbForm: 1,
			glossId: 'penghitung; yang menghitung',
			link: 'Isim fā‘il dari حَسَبَ. Lane mencatat حَاسِب sebagai partisip aktif kata kerja dasar: penghitung atau juru hitung. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif حَسَبَ.',
			senseIndex: 0,
			sources: [L(1194), verb('حسب-1'), w],
			confidence: 'high'
		},
		{
			id: 'hsb-husbanah',
			lemma: 'حُسْبَانَة',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَانَة',
			glossId: 'bantal kecil',
			link: 'Asal ketiga. Ibnu Fāris menulis والأصل الثالث: الحسبان، وهي جمع حسبانة، وهي الوسادة الصغيرة, dan حسبت الرجل أحسبه إذا أجلسته عليها ووسدته إياها. Lane mencatat حُسْبَانَة sebagai satuan dari حُسْبَان dan sebagai bantal kecil (Ṣiḥāḥ, K). Arti ini tidak dibaca sebagai turunan menghitung menurut pembagian Ibnu Fāris. Lane hanya menyebutnya satuan (n. un.) dari حُسْبَان; sumber tidak menetapkan jenis katanya.',
			senseIndex: 2,
			sources: [L(1190), M(60)],
			confidence: 'high'
		},
		{
			id: 'hsb-husban-arrows',
			lemma: 'حُسْبَان',
			kind: 'belum-ditentukan',
			pattern: 'فُعْلَان',
			glossId: 'anak panah kecil; belalang',
			link: 'Asal ketiga. Ibnu Fāris menulis ومن هذا الأصل الحسبان: سهام صغار يرمى بها عن القسي الفارسية, dan أصاب الأرض حسبان، أي جراد, “tanah ditimpa حسبان, yaitu belalang”. Lane mencatat حُسْبَان sebagai anak panah kecil yang dilepaskan dari busur Persia (Mughrib, Misbāh, K) dan sebagai belalang (Abū Ziyād, Ṣiḥāḥ, K), dan حُسْبَانَة sebagai satuannya. Sumber tidak menetapkan jenis katanya.',
			senseIndex: 2,
			sources: [L(1189), L(1190), M(61)],
			confidence: 'high'
		},
		{
			id: 'hsb-ahsab',
			lemma: 'أَحْسَب',
			kind: 'belum-ditentukan',
			pattern: 'أَفْعَل',
			glossId: 'berkulit putih kemerahan karena penyakit (orang atau unta); (Lane) penderita kusta',
			link: 'Asal keempat. Ibnu Fāris menulis والأصل الرابع: الأحسب الذي ابيضت جلدته من داء ففسدت شعرته، كأنه أبرص, “yang kulitnya memutih karena penyakit sehingga rambutnya rusak, seakan-akan penderita kusta”. Lane mencatat أَحْسَب sebagai unta berwarna putih bercampur merah dan hitam, orang yang kulitnya memutih karena penyakit dan rambutnya terjangkit sehingga ia putih kemerahan (K), dan penderita kusta; bentuk perempuannya حَسْبَآء. Sumber yang dikutip tidak menetapkan jenis kata ini.',
			senseIndex: 3,
			sources: [L(1195), M(61)],
			confidence: 'high'
		},
		{
			id: 'hsb-hasaba-iii',
			lemma: 'حَاسَبَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId:
				'menghitung bersama seseorang; menuntut pertanggungjawaban atas sesuatu; menyelesaikan perhitungan',
			link: 'Lane mencatat حَاسَبَهُ dan حَاسَبَهُ عَلَيْهِ; terjemahannya, “ia menghitung bersamanya” dan “ia menuntut pertanggungjawabannya atas hal itu”, ada dalam kurung siku Lane, yaitu tambahan Lane. Bentuk III (فَاعَلَ) pada umumnya menyatakan perbuatan yang diarahkan kepada orang lain (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris); arti itu sejalan. Data kata kerja Wiktionary mencatat arti menyelesaikan perhitungan, menuntut pertanggungjawaban, dan menganggap bertanggung jawab.',
			senseIndex: 0,
			sources: [L(1180), verb('حاسب-III-1', true), w],
			confidence: 'high'
		},
		{
			id: 'hsb-mahsub',
			lemma: 'مَحْسُوب',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'yang dihitung',
			link: 'Isim maf‘ūl dari حَسَبَ. Lane mencatat مَحْسُوب sebagai sama dengan حَسَب, yaitu yang dihitung (Ṣiḥāḥ, K); data kata kerja Wiktionary mencatatnya sebagai partisip pasif حَسَبَ.',
			senseIndex: 0,
			sources: [L(1186), verb('حسب-1'), w],
			confidence: 'high'
		},
		{
			id: 'hsb-hisban',
			lemma: 'حِسْبَان',
			kind: 'masdar',
			pattern: 'فِعْلَان',
			glossId: 'sangkaan; anggapan',
			link: 'Maṣdar bentuk I tidak punya satu pola yang menetapkan arah makna (kaidah sharaf umum, bukan dari Lane atau Ibnu Fāris), jadi pola فِعْلَان tidak dipakai untuk menarik arti; arti mengikuti sumber. Lane mencatat حِسْبَان sebagai maṣdar حَسِبَ, “ia menyangka”; data kata kerja Wiktionary mencatatnya sebagai maṣdar حَسِبَ. Ibnu Fāris menyebut الحسبان الظن sebagai qiyās bab menghitung. Contoh Lane: مَا كَانَ فِي حِسْبَانِي كَذَا, “hal itu tidak ada dalam sangkaanku”. Lane (K) juga mencatat حِسْبَان di antara maṣdar حَسَبَ (menghitung), sedangkan data kata kerja Wiktionary menaruhnya pada حَسِبَ saja.',
			kindEvidence: L(1178),
			senseIndex: 0,
			sources: [L(1178), verb('حسب-2'), M(59), w],
			confidence: 'high'
		},
		{
			id: 'hsb-hasub',
			lemma: 'حَاسُوب',
			kind: 'belum-ditentukan',
			glossId: 'komputer',
			link: 'Wiktionary Appendix mendaftarkan حَاسُوب dengan arti “komputer” di bawah akar ini. Lane dan Ibnu Fāris tidak memuat kata ini.',
			register: 'msa',
			note: 'Arti modern, hanya bersumber Wiktionary.',
			senseIndex: 0,
			sources: [w],
			confidence: 'low'
		},
		{
			id: 'hsb-muhtasib',
			lemma: 'مُحْتَسِب',
			kind: 'isim-fail',
			pattern: 'مُفْتَعِل',
			verbForm: 8,
			glossId: 'pengawas pasar dan takaran (pemegang hisbah)',
			link: 'Lane mencatat مُحْتَسِب sebagai sebutan yang berasal dari اِحْتَسَبَ (K); keterangan dalam kurung siku Lane menjelaskannya sebagai pengawas pasar serta timbangan dan takaran. Data kata kerja Wiktionary mencatatnya sebagai partisip aktif اِحْتَسَبَ.',
			awaitsUstadz: true,
			note: 'Terkait istilah hisbah; di sini hanya arti bahasa.',
			senseIndex: 0,
			sources: [L(1200), verb('احتسب-VIII-1', true)],
			confidence: 'medium'
		}
	]
};
