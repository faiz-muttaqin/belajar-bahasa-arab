import type { RootFamily } from '#lib/domain/roots/types.js';
import { lane, laneQuote, maqayis, maqayisRef, verb, wikt, wiktQuote } from './sources.js';

const w = wikt('sad', 'سعد');
const L = (entry: number) => lane('us0', entry);
const M = maqayisRef(3, 75, 'سعد');

/**
 * س ع د: kebaikan, kegembiraan, dan keberuntungan; dari situ membantu. Akar sehat (tanpa و ي ء).
 */
export const sad: RootFamily = {
	root: 'سعد',
	slug: 'sad',
	core: {
		short:
			'Kebaikan, kegembiraan, dan keberuntungan; kemudian lengan bawah (سَاعِد) dan, darinya, menolong.',
		id: 'Ibnu Fāris menyebut akar س ع د sebagai asal yang menunjukkan خير وسرور (kebaikan dan kegembiraan), lawan النحس. Contohnya السعد, yaitu اليمن في الأمر (keberuntungan dalam suatu urusan), dan سعود النجم, sepuluh bintang yang menurutnya dinamai سعود karena keberuntungannya. Setelah menyebut itu sebagai asal, ia melanjutkan: orang menyebut lengan bawah manusia ساعد karena manusia menjadi kuat dengannya dalam urusan-urusannya, dan dari situ dikatakan ساعده على أمره, menolongnya, seakan-akan ia menyatukan lengannya dengan lengan orang itu. Lane mencatat سَعِدَ sebagai menjadi beruntung atau berbahagia, dan مُسَاعَدَة sebagai menolong, yang menurut sebagian berasal dari menaruh tangan di atas lengan bawah (سَاعِد) kawan. Wiktionary mencatat dua baris makna: terkait “kebahagiaan” dan terkait “membantu”. Pembacaan ini adalah asosiasi makna menurut sumber-sumber itu, bukan klaim sejarah bahasa.',
		keyAr: 'خَيْرٌ وَسُرُورٌ، خِلَافُ النَّحْسِ',
		quotes: [
			maqayis(3, 75, 'سعد', 'السين والعين والدال أصل يدل على خير وسرور، خلاف النحس.'),
			maqayis(
				3,
				75,
				'سعد',
				'ثم قالوا لساعد الإنسان ساعد، لأنه يتقوى به على أموره. ولهذا يقال ساعده على أمره، إذا عاونه'
			),
			laneQuote('us0', 1289, 'prosperous, fortunate, happy, or in a state of felicity'),
			wiktQuote('sad', 'سعد', 'related to happiness'),
			wiktQuote('sad', 'سعد', 'related to help, assist')
		]
	},
	sources: ['wiktionary-roots', 'lane', 'maqayis', 'wiktionary'],
	reviewStatus: 'draft',
	branches: [
		{
			id: 'sad-saida',
			lemma: 'سَعِدَ',
			kind: 'fiil',
			pattern: 'فَعِلَ',
			verbForm: 1,
			glossId: 'beruntung; sejahtera; berbahagia',
			link: 'Lane mencatat سَعِدَ (muḍāri‘ يَسْعَدُ) sebagai menjadi beruntung, sejahtera, atau berbahagia, lawan شَقِىَ. Ini sejalan dengan rumusan Ibnu Fāris untuk akar ini: kebaikan dan kegembiraan, lawan النحس.',
			sources: [L(1289), verb('سعد-2'), M],
			confidence: 'high'
		},
		{
			id: 'sad-suida',
			lemma: 'سُعِدَ',
			kind: 'fiil',
			glossId: 'beruntung; berbahagia; berhasil',
			link: 'Data kata kerja Wiktionary mendaftarkan سُعِدَ (muḍāri‘ يُسْعَدُ) sebagai entri bentuk I tersendiri dengan arti “bahagia, beruntung, berhasil”, dan mencatat مَسْعُود sebagai partisip pasifnya. Lane mencatat سُعِدَ sebagai bentuk lain dari entri yang sama dengan سَعِدَ, dengan maṣdar yang sama, dan contohnya سُعِدْتُ بِهِ, “aku menjadi beruntung karenanya”.',
			kindEvidence: verb('سعد-3'),
			sources: [L(1289), verb('سعد-3'), w],
			confidence: 'medium'
		},
		{
			id: 'sad-saad',
			lemma: 'سَعْد',
			kind: 'masdar',
			pattern: 'فَعْل',
			glossId: 'keberuntungan; kebahagiaan; (hari atau bintang) yang membawa keberuntungan',
			link: 'Lane mencatat سَعْدٌ sebagai maṣdar سَعِدَ, juga dipakai sebagai kata benda biasa searti dengan سَعَادَةٌ dan يُمْنٌ, dan sebagai sifat untuk hari atau bintang yang membawa keberuntungan, misalnya يَوْمٌ سَعْدٌ. Ibnu Fāris menyebut فالسعد: اليمن في الأمر, dan sepuluh bintang yang dinamai سعودا ليمنها, “سعود karena keberuntungannya”.',
			kindEvidence: L(1294),
			sources: [L(1294), verb('سعد-1'), M, w],
			confidence: 'high'
		},
		{
			id: 'sad-saadah',
			lemma: 'سَعَادَة',
			kind: 'masdar',
			pattern: 'فَعَالَة',
			glossId: 'kebahagiaan; keberuntungan; kesejahteraan',
			link: 'Lane mencatat سَعَادَةٌ sebagai “kemakmuran, keberuntungan, kebahagiaan seseorang”, lawan شَقَاوَةٌ. Lane menyebutnya maṣdar سَعِدَ menurut MA dan TA, atau kata benda biasa menurut Misbāḥ (Msb); data kata kerja Wiktionary mendaftarkannya sebagai maṣdar.',
			kindEvidence: verb('سعد-2'),
			sources: [L(1304), L(1289), verb('سعد-2'), w],
			confidence: 'high'
		},
		{
			id: 'sad-said',
			lemma: 'سَعِيد',
			kind: 'belum-ditentukan',
			pattern: 'فَعِيل',
			glossId: 'berbahagia; beruntung; sejahtera',
			link: 'Lane mencatat سَعِيدٌ untuk seseorang sebagai makmur, beruntung, atau berbahagia, dan menyebut مَسْعُود sebagai searti. Wiktionary mendaftarkannya sebagai ajektiva “bahagia”, dan data kata kerjanya mencantumkannya di kolom partisip aktif. Pola فَعِيل dapat berjenis beberapa macam dan sumber yang dipakai tidak menetapkannya.',
			sources: [L(1302), verb('سعد-2'), w],
			confidence: 'high'
		},
		{
			id: 'sad-masud',
			lemma: 'مَسْعُود',
			kind: 'isim-maful',
			pattern: 'مَفْعُول',
			verbForm: 1,
			glossId: 'berbahagia; beruntung; yang dijadikan beruntung',
			link: 'Lane mencatat مَسْعُودٌ sebagai searti dengan سَعِيدٌ, atau sebagai orang yang dijadikan beruntung dan bahagia oleh Allah; menurutnya bentuk ini diturunkan dari أَسْعَدَهُ secara tidak beraturan, atau dari سَعَدَهُ secara beraturan. Wiktionary mencatat arti “bahagia”.',
			sources: [L(1302), L(1312), verb('سعد-3'), w],
			confidence: 'high'
		},
		{
			id: 'sad-saada',
			lemma: 'سَاعَدَ',
			kind: 'fiil',
			pattern: 'فَاعَلَ',
			verbForm: 3,
			glossId: 'membantu; menolong',
			link: 'Lane mencatat سَاعَدَهُ sebagai menolongnya, searti عَاوَنَهُ, dan menyebut bahwa kata ini dikatakan berasal dari menaruh tangan di atas lengan bawah (سَاعِد) kawan ketika berjalan menuntaskan suatu keperluan. Ibnu Fāris juga berkata ساعده على أمره, “ia menolongnya dalam urusannya”, seakan-akan ia menyatukan lengannya dengan lengan orang itu.',
			sources: [L(1290), verb('ساعد-III-1', true), M, w],
			confidence: 'high'
		},
		{
			id: 'sad-musaadah',
			lemma: 'مُسَاعَدَة',
			kind: 'masdar',
			pattern: 'مُفَاعَلَة',
			verbForm: 3,
			glossId: 'bantuan; pertolongan',
			link: 'Lane mencatat مُسَاعَدَةٌ sebagai maṣdar سَاعَدَهُ, menolong dengan cara apa pun dan dalam hal apa pun. Ibnu Fāris menyebut bahwa sebagian orang berkata المساعدة المعاونة في كل شيء.',
			sources: [L(1290), verb('ساعد-III-1', true), M, w],
			confidence: 'high'
		},
		{
			id: 'sad-musaid',
			lemma: 'مُسَاعِد',
			kind: 'isim-fail',
			pattern: 'مُفَاعِل',
			verbForm: 3,
			glossId: 'yang membantu; pembantu; asisten',
			link: 'Pelaku سَاعَدَ. Data kata kerja Wiktionary mencatat مُسَاعِد sebagai partisip aktif bentuk III, dan halaman akar Wiktionary mencatat arti “asisten”.',
			register: 'msa',
			note: 'Hanya Wiktionary yang memuat bentuk ini.',
			sources: [verb('ساعد-III-1', true), w],
			confidence: 'medium'
		},
		{
			id: 'sad-asada',
			lemma: 'أَسْعَدَ',
			kind: 'fiil',
			pattern: 'أَفْعَلَ',
			verbForm: 4,
			glossId: 'membahagiakan; membuat beruntung; (juga) menolong',
			link: 'Lane mencatat اسعدهُ ٱللّٰهُ sebagai “Allah menjadikannya beruntung, sejahtera, dan berbahagia”, dan اسعد ٱللّٰهُ جَدَّهُ sebagai Allah menambah keberuntungannya. Lane juga memasukkan أَسْعَدَهُ ke dalam kata yang berarti menolong, searti أَعَانَهُ. Data kata kerja Wiktionary mencatat arti “membuat bahagia”.',
			sources: [L(1291), L(1290), verb('أسعد-IV-1', true), w],
			confidence: 'high'
		},
		{
			id: 'sad-isaad',
			lemma: 'إِسْعَاد',
			kind: 'masdar',
			pattern: 'إِفْعَال',
			verbForm: 4,
			glossId: 'hal membahagiakan; hal membantu, khususnya membantu orang lain meratap',
			link: 'Lane mencatat إِسْعَادٌ sebagai maṣdar أَسْعَدَهُ. Ia menambahkan, menurut al-Khaṭṭābī, bahwa إِسْعَاد secara khusus berarti seorang perempuan membantu perempuan lain meratapi orang mati. Ibnu Fāris juga mencatat ucapan sebagian orang bahwa الإسعاد لا يكون إلا في البكاء, “ia hanya dalam hal menangis”.',
			sources: [L(1290), L(1291), verb('أسعد-IV-1', true), M],
			confidence: 'high'
		},
		{
			id: 'sad-said-forearm',
			lemma: 'سَاعِد',
			kind: 'isim-fail',
			pattern: 'فَاعِل',
			glossId: 'lengan bawah; bagian lengan dari pergelangan tangan sampai siku',
			link: 'Ibnu Fāris menyebut bahwa setelah arti keberuntungan, orang menyebut lengan bawah manusia ساعد karena manusia menjadi kuat dengannya dalam urusan-urusannya. Lane mencatat سَاعِدٌ sebagai lengan bawah (ذِرَاع), dan menurut sebagian bagian dari siku sampai bahu; dinamai demikian karena ia menolong tangan memegang sesuatu dan bekerja.',
			note: 'Dalam arti anggota tubuh, kata ini dipakai sebagai kata benda.',
			sources: [L(1309), M],
			confidence: 'high'
		},
		{
			id: 'sad-asad',
			lemma: 'أَسْعَد',
			kind: 'isim-tafdil',
			pattern: 'أَفْعَل',
			glossId: 'lebih atau paling beruntung; lebih atau paling berbahagia',
			link: 'Lane memuat أَسْعَدُ dalam kurung siku sebagai “lebih, dan paling, makmur atau beruntung atau berbahagia; sifat untuk laki-laki”, bentuk maskulin dari سُعْدَى; tetapi IJ berkata سُعْدَى sebagai sifat belum pernah terdengar. Lane juga mencatat أَسْعَدُ dengan arti lain, kulit unta yang pecah-pecah.',
			kindEvidence: L(1311),
			sources: [L(1311)],
			confidence: 'medium'
		},
		{
			id: 'sad-saadan',
			lemma: 'سَعْدَان',
			kind: 'isim-jamid',
			pattern: 'فَعْلَان',
			glossId: 'sa‘dān: sejenis tumbuhan padang rumput, pakan unta yang baik',
			link: 'Ibnu Fāris menyebut السعدان sebagai tumbuhan yang termasuk padang rumput terbaik, dan mengutip perumpamaan مرعى ولا كالسعدان. Lane mencatatnya sebagai tumbuhan yang tumbuh di tanah datar, salah satu pakan unta terbaik, dan menurut Ṣiḥāḥ huruf ن di dalamnya tambahan. Sumber-sumber itu tidak menyebut alasan penamaannya.',
			kindEvidence: L(1299),
			sources: [L(1299), M],
			confidence: 'high'
		},
		{
			id: 'sad-istasada',
			lemma: 'اِسْتَسْعَدَ',
			kind: 'fiil',
			pattern: 'اِسْتَفْعَلَ',
			verbForm: 10,
			glossId: 'menganggap sesuatu membawa keberuntungan; mencari keberuntungan dengannya',
			link: 'Lane mencatat اِسْتَسْعَدَ بِهِ sebagai menganggap sesuatu sebagai pertanda baik atau membawa keberuntungan, dan sebagai mencari keberuntungan dengannya. Lane menambahkan dalam kurung siku bahwa اِسْتَسْعَدَهُ juga berarti memohon bantuannya.',
			sources: [L(1293)],
			confidence: 'medium'
		}
	]
};
