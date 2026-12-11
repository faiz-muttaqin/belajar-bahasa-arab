/**
 * KB-05b: three more G-04 groups for /kaidah/kalimat/ (kurikulum berjenjang, kekurangan 7):
 * munādā (seruan dengan yā), ta‘ajjub (mā af‘ala dan af‘il bi) and isim tafḍīl (af‘al, fu‘lā,
 * af‘al min dan iḍāfah). The fourth KB-05b group, bilangan urutan, is a G-03 phrase rule in
 * `phrase-rules-kb05b.ts`.
 *
 * Every sentence is written for this project from the cited rule (ADR-004 D-9, D-10); the
 * sources justify the rule and the terms, not the sentences, and none repeats an example of the
 * cited lessons. Nothing here is an automatic i‘rab analyser. A word that is mabnī (munādā mufrad,
 * the particle mā) carries no case label, because the page labels only attested noun cases.
 * Status `draft` until the single end-to-end ustadz review. Audit: docs/data/kb05b-kaidah-audit.md.
 */
import { ajurrumiyyah, qatr } from './annotation-builders.js';
import type {
	SentenceExample,
	SentenceRole,
	SentenceRule,
	SentenceToken
} from './sentence-rules.js';

const raf = (
	arabic: string,
	gloss: string,
	role: SentenceRole,
	detail: string,
	marker = 'ḍamma'
): SentenceToken => ({ arabic, gloss, role, detail, irab: 'raf', marker });
const nasb = (
	arabic: string,
	gloss: string,
	role: SentenceRole,
	detail: string,
	marker = 'fatḥa'
): SentenceToken => ({ arabic, gloss, role, detail, irab: 'nasb', marker });
const jarr = (
	arabic: string,
	gloss: string,
	role: SentenceRole,
	detail: string,
	marker = 'kasra'
): SentenceToken => ({ arabic, gloss, role, detail, irab: 'jarr', marker });
const plain = (
	arabic: string,
	gloss: string,
	role: SentenceRole,
	detail: string
): SentenceToken => ({ arabic, gloss, role, detail });

const ex = (
	id: string,
	tokens: readonly SentenceToken[],
	translation: string,
	explanation: string
): SentenceExample => ({ id, tokens, translation, explanation });

const madinah = (lesson: number, part: number, label: string) => ({
	name: 'Madinah Arabic · ' + label + ' (pelajaran ' + lesson + ', bagian ' + part + ')',
	url: 'https://madinaharabic.com/free-content/grammar/lesson-' + lesson + '/part-' + part
});
const ajurrumiyyahSource = (chapter: string) => {
	const source = ajurrumiyyah(chapter);
	return { name: source.label + ' · ' + chapter, url: source.url };
};
const qatrSource = (locator: string) => {
	const source = qatr.types;
	return { name: 'Qaṭr an-Nadā (Wikisource Arab) · ' + locator, url: source.url };
};

export const sentenceKb05bRules: readonly SentenceRule[] = [
	{
		id: 'munada',
		title: 'Seruan dengan yā: munādā',
		arabicTerm: 'الْمُنَادَى',
		summary:
			'Seruan memanggil seseorang dengan يَا di depan nama atau sebutannya. Akhir kata yang dipanggil (munādā) bergantung pada jenisnya: tunggal atau muḍāf.',
		keyRule:
			'Al-Ājurrūmiyyah membagi munādā menjadi lima: mufrad ‘alam, nakirah maqṣūdah, nakirah ghair maqṣūdah, muḍāf dan musyabbah bil-muḍāf. Mufrad ‘alam dan nakirah maqṣūdah dibangun (mabnī) di atas tanda rafa‘-nya tanpa tanwin, seperti يَا زَيْدُ dan يَا رَجُلُ; tiga yang lain manṣūb. Pada contoh di sini: nama tunggal dan nakirah maqṣūdah berḍamma tanpa tanwin (مُحَمَّدُ، رَجُلُ); muḍāf manṣūb dan muḍāf ilaih-nya majrūr (طَالِبَ الْعِلْمِ); isim berالْ tidak dipanggil langsung dengan يَا, melainkan lewat أَيُّهَا, dan kata berالْ sesudahnya marfū‘ (يَا أَيُّهَا الطَّالِبُ).',
		limitation:
			'Hanya empat pola: nama tunggal, nakirah maqṣūdah, muḍāf dan أَيُّهَا. Tidak dibahas: munādā mutsannā dan jamak (يَا مُحَمَّدَانِ), nakirah ghair maqṣūdah (يَا رَجُلًا), musyabbah bil-muḍāf, munādā berakhiran yā’ mutakallim, tarkhīm, istighātsah dan nudbah, serta أَيَّتُهَا untuk perempuan. Kalimat sesudah seruan sengaja dibuat kalimat nominal sederhana.',
		examples: [
			ex(
				'mn-alam',
				[
					plain('يَا', 'wahai', 'particle', 'Ḥarf nidā’'),
					plain(
						'مُحَمَّدُ',
						'Muhammad',
						'vocative',
						'Munādā mufrad ‘alam · mabnī ‘alā ḍamm, tanpa tanwin'
					),
					raf('الْبَابُ', 'pintu itu', 'topic', 'Mubtada’'),
					raf('مَفْتُوحٌ', 'terbuka', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Wahai Muhammad, pintu itu terbuka.',
				'مُحَمَّدُ adalah nama tunggal yang dipanggil: ia mabnī atas ḍamma tanpa tanwin, meskipun kedudukannya manṣūb sebagai objek dari “aku memanggil”. Kalimat sesudahnya nominal biasa.'
			),
			ex(
				'mn-nakirah',
				[
					plain('يَا', 'hai', 'particle', 'Ḥarf nidā’'),
					plain(
						'رَجُلُ',
						'Pak',
						'vocative',
						'Munādā nakirah maqṣūdah · mabnī ‘alā ḍamm, tanpa tanwin'
					),
					raf('الطَّرِيقُ', 'jalan itu', 'topic', 'Mubtada’'),
					raf('طَوِيلٌ', 'panjang', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Hai, Pak, jalan itu panjang.',
				'رَجُلُ adalah kata umum yang dimaksudkan untuk satu orang tertentu di depan penutur (nakirah maqṣūdah). Ia diperlakukan seperti nama: berḍamma tanpa tanwin.'
			),
			ex(
				'mn-mudhaf',
				[
					plain('يَا', 'wahai', 'particle', 'Ḥarf nidā’'),
					nasb('طَالِبَ', 'penuntut', 'vocative', 'Munādā muḍāf · manṣūb'),
					jarr('الْعِلْمِ', 'ilmu', 'adjunct', 'Muḍāf ilaih'),
					raf('الْمَكْتَبَةُ', 'perpustakaan itu', 'topic', 'Mubtada’'),
					raf('قَرِيبَةٌ', 'dekat', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Wahai penuntut ilmu, perpustakaan itu dekat.',
				'طَالِبَ adalah muḍāf, jadi manṣūb dengan fatḥa dan tanpa tanwin karena iḍāfah. الْعِلْمِ adalah muḍāf ilaih, selalu majrūr.'
			),
			ex(
				'mn-ayyuha',
				[
					plain('يَا', 'wahai', 'particle', 'Ḥarf nidā’'),
					plain(
						'أَيُّهَا',
						'wahai (yang)',
						'vocative',
						'Munādā · أَيُّ mabnī ‘alā ḍamm ditambah هَا penanda perhatian'
					),
					raf('الطَّالِبُ', 'siswa', 'adjunct', 'Na‘t (atau badal) dari أَيُّهَا, marfū‘ dengan ḍamma'),
					raf('الدَّرْسُ', 'pelajaran itu', 'topic', 'Mubtada’'),
					raf('جَدِيدٌ', 'baru', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Wahai siswa, pelajaran itu baru.',
				'Isim berالْ seperti الطَّالِبُ tidak boleh langsung sesudah يَا. Ia dipanggil lewat أَيُّهَا, lalu kata berالْ itu mengikutinya dalam keadaan marfū‘.'
			)
		],
		exercise: {
			question:
				'Mengapa طَالِبَ pada يَا طَالِبَ الْعِلْمِ berfatḥa, sedangkan مُحَمَّدُ pada يَا مُحَمَّدُ berḍamma tanpa tanwin?',
			answer:
				'مُحَمَّدُ adalah nama tunggal (mufrad ‘alam), jadi dibangun atas ḍamma tanpa tanwin. طَالِبَ adalah muḍāf, jadi manṣūb dengan fatḥa; الْعِلْمِ adalah muḍāf ilaih dan majrūr.',
			reason:
				'Al-Ājurrūmiyyah: mufrad ‘alam dan nakirah maqṣūdah mabnī ‘alā ḍamm tanpa tanwin; tiga jenis yang lain, termasuk muḍāf, manṣūb.'
		},
		sources: [
			ajurrumiyyahSource('Bāb al-munādā: lima jenis munādā'),
			qatrSource('Bāb al-maf‘ūl manṣūb: “wa minhu al-munādā”'),
			madinah(82, 2, 'Vocative: partikel dan jenis munādā'),
			madinah(82, 4, 'Vocative: memanggil isim berالْ dengan أَيُّهَا')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'taajjub',
		title: 'Ta‘ajjub: mā af‘ala dan af‘il bi',
		arabicTerm: 'التَّعَجُّبُ',
		summary: 'Ungkapan takjub punya dua pola yang bermakna sama: مَا أَفْعَلَهُ dan أَفْعِلْ بِهِ.',
		keyRule:
			'Qaṭr an-Nadā menyebut dua bentuk ta‘ajjub: مَا أَفْعَلَ زَيْدًا dan أَفْعِلْ بِهِ. Pada bentuk pertama, مَا adalah mubtada’ yang bermakna “sesuatu yang besar”, أَفْعَلَ adalah fi‘il māḍī dengan fā‘il ḍamīr yang kembali ke مَا, isim sesudahnya maf‘ūl bih manṣūb, dan seluruh jumlah fi‘liyyah menjadi khabar مَا. Bentuk kedua bermakna sama: أَفْعِلْ berbentuk amr tetapi bermakna takjub (status fi‘il ini diperdebatkan: Madinah menyebutnya berbentuk amr, Qaṭr an-Nadā menyebutnya fi‘il māḍī yang berubah bentuk), dan isim sesudah بِ majrūr secara lafaẓ (secara makna ia pelakunya). Keduanya hanya dibentuk dari fi‘il tsulātsī yang positif, bisa bertingkat, lengkap (tāmm), aktif, dan bukan fi‘il warna atau cacat.',
		limitation:
			'Hanya bentuk dasar dari fi‘il tsulātsī yang memenuhi syarat. Untuk fi‘il yang tidak memenuhi syarat (misalnya yang bukan tsulātsī, atau yang menyatakan warna) dipakai pengganti seperti مَا أَشَدَّ ditambah maṣdar; itu tidak dibahas. Isim yang dikagumi pada bentuk pertama selalu ma‘rifah di sini. Tidak dibahas: أَفْعِلْ بِ dengan ḍamīr atau kata tunjuk, bentuk negatif, dan ta‘ajjub dengan kāna. مَا ta‘ajjub berbeda dari مَا tanya dan مَا nafi; ketiganya sama-sama mabnī.',
		examples: [
			ex(
				'tj-garden',
				[
					plain(
						'مَا',
						'betapa',
						'topic',
						'Mubtada’ · isim nakirah tāmmah “sesuatu yang besar”, mabnī'
					),
					plain(
						'أَجْمَلَ',
						'indahnya',
						'verb',
						'Fi‘il māḍī ta‘ajjub · fā‘il ḍamīr mustatir kembali ke مَا'
					),
					nasb('الْحَدِيقَةَ', 'taman itu', 'object', 'Maf‘ūl bih, yang dikagumi')
				],
				'Alangkah indahnya taman itu!',
				'مَا bukan kata tanya. أَجْمَلَ adalah fi‘il māḍī berpola أَفْعَلَ, dan الْحَدِيقَةَ objeknya, manṣūb dengan fatḥa. Jumlah أَجْمَلَ الْحَدِيقَةَ menjadi khabar مَا.'
			),
			ex(
				'tj-train',
				[
					plain('مَا', 'betapa', 'topic', 'Mubtada’ · isim nakirah tāmmah, mabnī'),
					plain('أَسْرَعَ', 'cepatnya', 'verb', 'Fi‘il māḍī ta‘ajjub · fā‘il ḍamīr mustatir'),
					nasb('الْقِطَارَ', 'kereta itu', 'object', 'Maf‘ūl bih, yang dikagumi')
				],
				'Alangkah cepatnya kereta itu!',
				'Pola sama: مَا، lalu أَفْعَلَ، lalu objek manṣūb. Fi‘il selalu berbentuk tunggal mudzakkar ghā’ib, apa pun objeknya.'
			),
			ex(
				'tj-night',
				[
					plain('مَا', 'betapa', 'topic', 'Mubtada’ · isim nakirah tāmmah, mabnī'),
					plain('أَطْوَلَ', 'panjangnya', 'verb', 'Fi‘il māḍī ta‘ajjub · fā‘il ḍamīr mustatir'),
					nasb('اللَّيْلَ', 'malam itu', 'object', 'Maf‘ūl bih, yang dikagumi')
				],
				'Alangkah panjangnya malam itu!',
				'أَطْوَلَ dibentuk dari طَالَ, fi‘il tsulātsī yang bisa bertingkat. Isim yang dikagumi, اللَّيْلَ, ma‘rifah dan manṣūb.'
			),
			ex(
				'tj-afil',
				[
					plain(
						'أَجْمِلْ',
						'indahnya',
						'verb',
						'Fi‘il ta‘ajjub berbentuk amr (para ahli berbeda pendapat tentang statusnya)'
					),
					jarr(
						'بِالْحَدِيقَةِ',
						'taman itu',
						'agent',
						'Fā‘il secara makna · majrūr secara lafaẓ karena بِ'
					)
				],
				'Alangkah indahnya taman itu!',
				'Bentuk kedua bermakna sama dengan مَا أَجْمَلَ الْحَدِيقَةَ. أَجْمِلْ berbentuk perintah tetapi bukan perintah; بِ ditambahkan, sehingga isim sesudahnya majrūr dengan kasra. Madinah menyebut أَجْمِلْ berbentuk amr; Qaṭr an-Nadā menyebutnya fi‘il māḍī yang bentuknya berubah dan بِ ditambahkan untuk memperbaiki lafaz. Halaman ini tidak memilih salah satu.'
			)
		],
		exercise: {
			question: 'Apa beda مَا pada مَا أَجْمَلَ الْحَدِيقَةَ! dan pada مَا هَذَا؟',
			answer:
				'Pada kalimat pertama مَا menandai takjub: ia mubtada’ bermakna “sesuatu yang besar”, dan أَجْمَلَ الْحَدِيقَةَ adalah khabar-nya. Pada مَا هَذَا؟ مَا adalah kata tanya “apa”, dan هَذَا khabar-nya.',
			reason:
				'Kedua مَا mabnī dan sama-sama mubtada’, tetapi maknanya berbeda. Tanda ta‘ajjub: sesudah مَا langsung ada fi‘il berpola أَفْعَلَ, lalu isim manṣūb.'
		},
		sources: [
			qatrSource('Bāb at-ta‘ajjub: “lahu ṣīghatān” (مَا أَفْعَلَ زَيْدًا dan أَفْعِلْ بِهِ)'),
			madinah(83, 2, 'The style of astonishment: pola pertama مَا أَفْعَلَ'),
			madinah(83, 4, 'The style of astonishment: pola kedua أَفْعِلْ بِـ')
		],
		reviewStatus: 'draft'
	},
	{
		id: 'ism-tafdil',
		title: 'Isim tafḍīl: af‘al, fu‘lā dan af‘al min',
		arabicTerm: 'اسْمُ التَّفْضِيلِ',
		summary:
			'Isim tafḍīl menyatakan “lebih” atau “paling”. Polanya أَفْعَلُ untuk mudzakkar dan فُعْلَى untuk mu’annath. Bentuknya bergantung pada cara memakainya.',
		keyRule:
			'Madinah Arabic menjelaskan empat bentuk pemakaian isim tafḍīl. (1) Tanpa الْ dan tanpa muḍāf ilaih, ia diikuti مِنْ dan yang dibandingkan, dan selalu tunggal mudzakkar, apa pun jenis dan jumlah yang dibandingkan: الْبِنْتُ أَصْغَرُ مِنَ الْوَلَدِ. (2) Dengan الْ, ia menyesuaikan jenis dan jumlah isim yang diterangkan, sebagai na‘t: الْأَكْبَرُ (mudzakkar), الْكُبْرَى (mu’annath). (3) Sebagai muḍāf ke isim nakirah, ia selalu tunggal mudzakkar. (4) Sebagai muḍāf ke isim ma‘rifah, ia boleh tetap tunggal mudzakkar (أَكْبَرُ الطُّلَّابِ) atau menyesuaikan jenis dan jumlah, sehingga فُعْلَى pun dapat dipakai sebagai muḍāf, misalnya كُبْرَى الْبَنَاتِ. Tanpa tanwin pada أَكْبَرُ dan أَصْغَرُ bukan karena iḍāfah saja: sifat berpola أَفْعَلُ termasuk isim yang tidak menerima tanwin (mamnū‘ min aṣ-ṣarf), berbeda dari مَفْتُوحٌ. Pola ini hanya dibentuk dari fi‘il tsulātsī yang positif, bisa bertingkat, lengkap, aktif, dan bukan fi‘il warna atau cacat.',
		limitation:
			'Hanya bentuk tunggal. Tidak dibahas: dual dan jamak (الْأَكْبَرَانِ، الْأَكَابِرُ), bentuk khusus أَخْيَرُ dan أَشَرُّ, isim tafḍīl dari fi‘il yang tidak memenuhi syarat (dipakai أَشَدُّ ditambah maṣdar), serta فُعْلَى pada posisi naṣb dan jarr (tandanya diperkirakan karena alif maqṣūrah). Pada bentuk (4), contoh di sini memakai bentuk yang tetap (أَكْبَرُ الطُّلَّابِ); bentuk yang menyesuaikan (أَكَابِرُ الطُّلَّابِ, كُبْرَى الْبَنَاتِ) tidak dicontohkan. Dibedakan dari sifat musyabbahah berpola أَفْعَلُ untuk warna dan cacat (أَحْمَرُ), yang feminin-nya فَعْلَاءُ.',
		examples: [
			ex(
				'tf-min-big',
				[
					raf('الْمَسْجِدُ', 'masjid itu', 'topic', 'Mubtada’'),
					raf(
						'أَكْبَرُ',
						'lebih besar',
						'predicate',
						'Khabar · isim tafḍīl, tanpa tanwin karena mamnū‘ min aṣ-ṣarf'
					),
					plain('مِنَ', 'daripada', 'particle', 'Ḥarf jarr · menandai yang dibandingkan'),
					jarr('الْبَيْتِ', 'rumah itu', 'adjunct', 'Majrūr · yang dibandingkan')
				],
				'Masjid itu lebih besar daripada rumah itu.',
				'أَكْبَرُ tanpa الْ dan tanpa muḍāf ilaih, jadi diikuti مِنْ. Ia tidak bertanwin karena sifat berpola أَفْعَلُ tidak menerima tanwin (mamnū‘ min aṣ-ṣarf), berbeda dari مَفْتُوحٌ. الْبَيْتِ majrūr karena مِنْ.'
			),
			ex(
				'tf-min-feminine',
				[
					raf('الْبِنْتُ', 'anak perempuan itu', 'topic', 'Mubtada’ · mu’annath'),
					raf('أَصْغَرُ', 'lebih kecil', 'predicate', 'Khabar · isim tafḍīl, tetap mudzakkar'),
					plain('مِنَ', 'daripada', 'particle', 'Ḥarf jarr · menandai yang dibandingkan'),
					jarr('الْوَلَدِ', 'anak laki-laki itu', 'adjunct', 'Majrūr · yang dibandingkan')
				],
				'Anak perempuan itu lebih kecil daripada anak laki-laki itu.',
				'Meski الْبِنْتُ feminin, أَصْغَرُ tidak berubah: pola tanpa الْ dan tanpa muḍāf ilaih selalu tunggal mudzakkar. Bentuk feminin فُعْلَى muncul bersama الْ (الصُّغْرَى) atau sebagai muḍāf ke isim ma‘rifah (كُبْرَى الْبَنَاتِ).'
			),
			ex(
				'tf-al-masc',
				[
					raf('الْفَصْلُ', 'kelas itu', 'topic', 'Mubtada’'),
					raf(
						'الْأَكْبَرُ',
						'yang terbesar',
						'adjunct',
						'Na‘t isim tafḍīl berالْ · mengikuti الْفَصْلُ (tunggal, mudzakkar, ma‘rifah, marfū‘)'
					),
					raf('قَرِيبٌ', 'dekat', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Kelas yang terbesar itu dekat.',
				'Dengan الْ, isim tafḍīl menjadi na‘t dan menyesuaikan jenis dan jumlah isim yang diterangkan.'
			),
			ex(
				'tf-al-fem',
				[
					raf('الْغُرْفَةُ', 'kamar itu', 'topic', 'Mubtada’ · mu’annath'),
					raf(
						'الْكُبْرَى',
						'yang terbesar',
						'adjunct',
						'Na‘t isim tafḍīl berالْ · feminin فُعْلَى, marfū‘ dengan ḍamma yang tidak tampak',
						'ḍamma muqaddara (tidak tampak)'
					),
					raf('قَرِيبَةٌ', 'dekat', 'predicate', 'Khabar', 'tanwin ḍamm')
				],
				'Kamar yang terbesar itu dekat.',
				'الْغُرْفَةُ mu’annath, maka na‘t-nya memakai bentuk feminin الْكُبْرَى, bukan الْأَكْبَرُ. Alif maqṣūrah tidak dapat memuat ḍamma, jadi tandanya tidak tampak dan hanya diperkirakan.'
			),
			ex(
				'tf-idafah',
				[
					raf('عَلِيٌّ', 'Ali', 'topic', 'Mubtada’', 'tanwin ḍamm'),
					raf('أَكْبَرُ', 'yang tertua', 'predicate', 'Khabar · isim tafḍīl muḍāf, tanpa tanwin'),
					jarr('الطُّلَّابِ', 'para siswa', 'adjunct', 'Muḍāf ilaih · majrūr')
				],
				'Ali adalah yang tertua di antara para siswa.',
				'أَكْبَرُ menjadi muḍāf: tanpa tanwin, diikuti muḍāf ilaih yang majrūr dengan kasra. Bentuk muḍāf ini menyatakan “yang paling” di antara kelompok itu.'
			)
		],
		exercise: {
			question:
				'Mengapa أَصْغَرُ pada الْبِنْتُ أَصْغَرُ مِنَ الْوَلَدِ tidak berubah menjadi bentuk feminin, padahal الْبِنْتُ feminin?',
			answer:
				'Karena أَصْغَرُ tidak memakai الْ dan tidak menjadi muḍāf: dalam pola أَفْعَلُ مِنْ ia selalu tunggal mudzakkar. Bentuk feminin الصُّغْرَى (dengan الْ) atau صُغْرَى (tanpa الْ, sebagai muḍāf) dipakai bila isim tafḍīl berالْ dan menerangkan isim feminin, atau bila ia menjadi muḍāf ke isim ma‘rifah (misalnya كُبْرَى الْبَنَاتِ).',
			reason:
				'Madinah Arabic: isim tafḍīl tanpa الْ dan tanpa muḍāf ilaih tidak berubah; dengan الْ, atau sebagai muḍāf ke isim ma‘rifah, ia boleh menyesuaikan jenis dan jumlah.'
		},
		sources: [
			madinah(86, 2, 'The forms of af‘al of preference: empat bentuk pemakaian'),
			madinah(86, 4, 'Syarat fi‘il asal isim tafḍīl dan feminin فُعْلَى'),
			qatrSource('Bāb at-ta‘ajjub: syarat pembentukan fi‘il ta‘ajjub dan isim tafḍīl'),
			qatrSource('Bāb “mawāni‘ ṣarf al-ism tis‘ah”: sifat berpola أَفْعَلُ, contoh أَحْمَرُ')
		],
		reviewStatus: 'draft'
	}
];
