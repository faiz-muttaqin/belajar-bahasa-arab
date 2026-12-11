/**
 * KB-07b: the map of what is marfū‘, manṣūb, majrūr and tābi‘, with a link to every kaidah that
 * already explains an item. It is a reference, not a second set of rules: each item only names
 * kaidah IDs of the registry (`kaidah-registry.ts`) and, where an example helps, one word of a
 * sentence from the i‘rab bank (`lessons/irab-bank.ts`). An item with no kaidah says so; those
 * gaps are listed in docs/data/kb07b-irab-audit.md.
 *
 * The groups and their members follow the lists of Al-Ājurrūmiyyah (Wikisource Arab), read on
 * 12 December 2026: seven marfū‘āt, a list of manṣūbāt, three majrūrāt and four tawābi‘. The text
 * says "fifteen" manṣūbāt and names fourteen; the list below keeps those names, with ẓarf zamān and ẓarf makān as one item.
 * Status: draft, not reviewed by an ustadz (ADR-004 D-9).
 *
 * Light file: only IDs and text, with no registry import. `irab-map.spec.ts` checks every kaidah ID
 * against the registry and every example against the i‘rab bank.
 */
export type IrabExample = { sentence: string; word: string; translation: string };

export type IrabMapItem = {
	id: string;
	/** Indonesian name; Arabic terms inside are tagged by MixedText on the page. */
	name: string;
	/** Basic sign of the item, in Indonesian. */
	sign: string;
	/** Registry IDs of the kaidah that explain the item; empty means "not covered on this site yet". */
	kaidah: readonly string[];
	example?: IrabExample;
	note?: string;
};

export type IrabMapGroup = {
	id: 'marfuat' | 'manshubat' | 'majrurat' | 'tawabi' | 'mudhari' | 'tanda';
	title: string;
	term: string;
	summary: string;
	items: readonly IrabMapItem[];
};

const ex = (sentence: string, word: string, translation: string): IrabExample => ({
	sentence,
	word,
	translation
});

export const irabMapGroups: readonly IrabMapGroup[] = [
	{
		id: 'marfuat',
		title: 'Marfū‘āt: yang dirafa‘kan',
		term: 'الْمَرْفُوعَاتُ',
		summary:
			'Tujuh jenis menurut Al-Ājurrūmiyyah. Tanda dasar ḍamma (tanwin ḍamm pada nakirah); tanda cabang wāw, alif dan nūn.',
		items: [
			{
				id: 'fail',
				name: 'Fā‘il: pelaku sesudah fi‘il',
				sign: 'ḍamma',
				kaidah: ['g04.verbal', 'g04.agreement-plural'],
				example: ex(
					'قَرَأَ الطَّالِبُ الْكِتَابَ فِي الْمَكْتَبَةِ.',
					'الطَّالِبُ',
					'Murid itu membaca buku itu di perpustakaan.'
				)
			},
			{
				id: 'naib-fail',
				name: 'Nā’ib al-fā‘il: pengganti pelaku pada kalimat pasif',
				sign: 'ḍamma',
				kaidah: ['g04.passive']
			},
			{
				id: 'mubtada',
				name: 'Mubtada’: pokok kalimat nominal',
				sign: 'ḍamma',
				kaidah: ['g01.mubtada-khabar', 'g04.nominal'],
				example: ex('الْبَابُ كَبِيرٌ.', 'الْبَابُ', 'Pintu itu besar.')
			},
			{
				id: 'khabar',
				name: 'Khabar: kabar tentang mubtada’',
				sign: 'ḍamma atau tanwin ḍamm',
				kaidah: ['g04.nominal', 'g04.khabar-types'],
				example: ex('الْبَابُ كَبِيرٌ.', 'كَبِيرٌ', 'Pintu itu besar.')
			},
			{
				id: 'ism-kana',
				name: 'Ism kāna dan saudaranya',
				sign: 'ḍamma',
				kaidah: ['g04.nawasikh', 'g04.kana-sisters'],
				example: ex('كَانَ الْبَابُ مَفْتُوحًا.', 'الْبَابُ', 'Pintu itu dahulu terbuka.')
			},
			{
				id: 'khabar-inna',
				name: 'Khabar inna dan saudaranya',
				sign: 'ḍamma atau tanwin ḍamm',
				kaidah: ['g04.nawasikh', 'g04.inna-sisters'],
				example: ex('إِنَّ الْبَيْتَ كَبِيرٌ.', 'كَبِيرٌ', 'Sesungguhnya rumah itu besar.')
			},
			{
				id: 'tabi-marfu',
				name: 'Tābi‘ dari yang marfū‘ (lihat tawābi‘)',
				sign: 'mengikuti kata sebelumnya',
				kaidah: ['g03.naat-agreement', 'g05.coordination']
			}
		]
	},
	{
		id: 'manshubat',
		title: 'Manṣūbāt: yang dinaṣabkan',
		term: 'الْمَنْصُوبَاتُ',
		summary:
			'Daftar Al-Ājurrūmiyyah menyebut empat belas nama (teksnya berkata lima belas); di sini ẓarf zamān dan ẓarf makān digabung menjadi satu butir, sehingga ada tiga belas butir. Tanda dasar fatḥa (tanwin fatḥ pada nakirah); tanda cabang alif, kasra dan yā’.',
		items: [
			{
				id: 'maful-bih',
				name: 'Maf‘ūl bih: objek langsung',
				sign: 'fatḥa',
				kaidah: ['g04.verbal', 'g04.two-objects'],
				example: ex(
					'قَرَأَ الطَّالِبُ الْكِتَابَ فِي الْمَكْتَبَةِ.',
					'الْكِتَابَ',
					'Murid itu membaca buku itu di perpustakaan.'
				)
			},
			{
				id: 'masdar',
				name: 'Maṣdar sebagai maf‘ūl muṭlaq',
				sign: 'fatḥa',
				kaidah: [],
				note: 'Kaidah maṣdar yang ada (G-02 dan KB-05a) membahas maṣdar sebagai kata benda, bukan sebagai maf‘ūl muṭlaq.'
			},
			{
				id: 'zharf',
				name: 'Ẓarf zamān dan ẓarf makān',
				sign: 'fatḥa',
				kaidah: ['g03.zharf-makan-zaman']
			},
			{
				id: 'hal',
				name: 'Ḥāl: keadaan',
				sign: 'tanwin fatḥ',
				kaidah: ['g05.hal-types', 'g05.adjuncts'],
				example: ex('جَاءَ الْمُعَلِّمُ فَرِحًا.', 'فَرِحًا', 'Guru itu datang dengan senang.')
			},
			{
				id: 'tamyiz',
				name: 'Tamyīz: penjelas yang samar',
				sign: 'tanwin fatḥ',
				kaidah: ['g05.adjuncts', 'g05.tamyiz-numbers'],
				example: ex('اشْتَرَيْتُ عِشْرِينَ قَلَمًا.', 'قَلَمًا', 'Saya membeli dua puluh pena.')
			},
			{
				id: 'mustatsna',
				name: 'Mustatsnā: yang dikecualikan',
				sign: 'tanwin fatḥ pada kalimat positif lengkap',
				kaidah: ['g05.istitsna-edge', 'g05.adjuncts'],
				example: ex(
					'كَتَبَ الطُّلَّابُ الدَّرْسَ إِلَّا طَالِبًا.',
					'طَالِبًا',
					'Para murid menulis pelajaran itu kecuali seorang murid.'
				)
			},
			{
				id: 'ism-la',
				name: 'Ism lā nāfiyah li-l-jins',
				sign: 'fatḥa tanpa tanwin',
				kaidah: ['g04.la-jins'],
				example: ex('لَا كِتَابَ فِي الْحَقِيبَةِ.', 'كِتَابَ', 'Tidak ada buku sama sekali di dalam tas.')
			},
			{
				id: 'munada',
				name: 'Munādā: yang diseru',
				sign: 'mabnī pada ḍamma bila mufrad ‘alam atau nakirah maqṣūdah; manṣūb bila nakirah ghayr maqṣūdah, muḍāf atau syibh muḍāf',
				kaidah: ['g04.munada'],
				example: ex('يَا طَالِبُ الْبَابُ مَفْتُوحٌ.', 'طَالِبُ', 'Hai murid, pintu itu terbuka.')
			},
			{
				id: 'khabar-kana',
				name: 'Khabar kāna dan saudaranya',
				sign: 'tanwin fatḥ',
				kaidah: ['g04.nawasikh', 'g04.kana-sisters'],
				example: ex('كَانَ الْبَابُ مَفْتُوحًا.', 'مَفْتُوحًا', 'Pintu itu dahulu terbuka.')
			},
			{
				id: 'ism-inna',
				name: 'Ism inna dan saudaranya',
				sign: 'fatḥa',
				kaidah: ['g04.nawasikh', 'g04.inna-sisters'],
				example: ex('إِنَّ الْبَيْتَ كَبِيرٌ.', 'الْبَيْتَ', 'Sesungguhnya rumah itu besar.')
			},
			{
				id: 'maful-ajlih',
				name: 'Maf‘ūl min ajlih: alasan perbuatan',
				sign: 'fatḥa',
				kaidah: []
			},
			{
				id: 'maful-maah',
				name: 'Maf‘ūl ma‘ah: yang menyertai',
				sign: 'fatḥa',
				kaidah: []
			},
			{
				id: 'tabi-manshub',
				name: 'Tābi‘ dari yang manṣūb (lihat tawābi‘)',
				sign: 'mengikuti kata sebelumnya',
				kaidah: ['g03.naat-agreement', 'g05.coordination']
			}
		]
	},
	{
		id: 'majrurat',
		title: 'Majrūrāt: yang dijarrkan',
		term: 'الْمَجْرُورَاتُ',
		summary:
			'Tiga jenis menurut Al-Ājurrūmiyyah (yang menyebutnya makhfūḍāt). Tanda dasar kasra (tanwin kasr pada nakirah); tanda cabang yā’ dan fatḥa.',
		items: [
			{
				id: 'bi-harf',
				name: 'Majrūr oleh ḥarf jarr',
				sign: 'kasra',
				kaidah: ['g03.idafah-jar'],
				example: ex(
					'قَرَأَ الطَّالِبُ الْكِتَابَ فِي الْمَكْتَبَةِ.',
					'الْمَكْتَبَةِ',
					'Murid itu membaca buku itu di perpustakaan.'
				)
			},
			{
				id: 'bi-idafah',
				name: 'Majrūr oleh iḍāfah: muḍāf ilaih',
				sign: 'kasra',
				kaidah: ['g01.idafah', 'g03.idafah-jar', 'g03.idafah-nasb-marifah'],
				example: ex('فَتَحَ الْمُعَلِّمُ بَابَ الْمَدْرَسَةِ.', 'الْمَدْرَسَةِ', 'Guru itu membuka pintu sekolah.')
			},
			{
				id: 'tabi-majrur',
				name: 'Tābi‘ dari yang majrūr (lihat tawābi‘)',
				sign: 'mengikuti kata sebelumnya',
				kaidah: ['g03.naat-agreement', 'g05.coordination']
			}
		]
	},
	{
		id: 'tawabi',
		title: 'Tawābi‘: yang mengikuti',
		term: 'التَّوَابِعُ',
		summary:
			'Empat jenis. Tābi‘ tidak punya kasus sendiri: ia memakai kasus kata sebelumnya, apa pun kasusnya.',
		items: [
			{
				id: 'naat',
				name: 'Na‘t: sifat',
				sign: 'mengikuti man‘ūt',
				kaidah: ['g01.nat-manut', 'g03.naat-agreement'],
				example: ex('كَتَبَ الْمُعَلِّمُ دَرْسًا جَدِيدًا.', 'جَدِيدًا', 'Guru itu menulis pelajaran yang baru.')
			},
			{
				id: 'athaf',
				name: '‘Aṭf: penghubung dengan huruf',
				sign: 'mengikuti ma‘ṭūf ‘alaih',
				kaidah: ['g05.coordination'],
				example: ex(
					'قَرَأَ الطَّالِبُ الْكِتَابَ وَالدَّرْسَ.',
					'الدَّرْسَ',
					'Murid itu membaca buku dan pelajaran itu.'
				)
			},
			{
				id: 'tawkid',
				name: 'Tawkīd: penegasan',
				sign: 'mengikuti yang ditegaskan',
				kaidah: []
			},
			{
				id: 'badal',
				name: 'Badal: pengganti',
				sign: 'mengikuti yang digantikan',
				kaidah: []
			}
		]
	},
	{
		id: 'mudhari',
		title: 'Muḍāri‘: marfū‘, manṣūb dan majzūm',
		term: 'إِعْرَابُ الْمُضَارِعِ',
		summary:
			'Fi‘il muḍāri‘ tidak majrūr. Ia marfū‘ bila tidak didahului pemaṣab atau pejazm, manṣūb setelah pemaṣab dan majzūm setelah pejazm.',
		items: [
			{
				id: 'mudhari-marfu',
				name: 'Muḍāri‘ marfū‘',
				sign: 'ḍamma; nūn pada af‘āl khamsah',
				kaidah: ['g04.negation']
			},
			{
				id: 'mudhari-manshub',
				name: 'Muḍāri‘ manṣūb: setelah أَنْ, lām kay dan لَنْ',
				sign: 'fatḥa; nūn gugur pada af‘āl khamsah',
				kaidah: ['g04.an-li-nasb', 'g04.lan-mansub', 'g04.af-al-khamsah']
			},
			{
				id: 'mudhari-majzum',
				name: 'Muḍāri‘ majzūm: setelah لَمْ, لَا larangan dan syarat',
				sign: 'sukūn; huruf ‘illah atau nūn gugur',
				kaidah: ['g04.lam-majzum', 'g04.la-nahiyah', 'g05.conditions']
			},
			{
				id: 'amr',
				name: 'Fi‘il amr',
				sign: 'mabnī: sukūn, nūn gugur atau huruf ‘illah gugur',
				kaidah: ['g04.amr']
			}
		]
	},
	{
		id: 'tanda',
		title: 'Tanda cabang dan kata yang tidak berubah',
		term: 'عَلَامَاتُ الْإِعْرَابِ',
		summary:
			'Tanda dasar tidak selalu tampak. Kaidah berikut menjelaskan tanda cabang, isim yang tidak menerima tanwin, isim maqṣūr dan manqūṣ, dan kata mabnī.',
		items: [
			{
				id: 'tiga-kasus',
				name: 'Tiga kasus dan tanda dasarnya',
				sign: 'ḍamma, fatḥa, kasra',
				kaidah: ['g03.perubahan-irab']
			},
			{
				id: 'asma',
				name: 'Al-asmā’ al-khamsa (Al-Ājurrūmiyyah dan Madinah Arabic menyebut enam isim, dengan هَنٌ)',
				sign: 'wāw, alif, yā’',
				kaidah: ['g03.asma-khamsa']
			},
			{
				id: 'mutsanna-jamak',
				name: 'Mutsanna dan jamak mudzakkar sālim',
				sign: 'alif, wāw, yā’',
				kaidah: ['g03.jumlah-dan-gender']
			},
			{
				id: 'jamak-muannath',
				name: 'Jamak mu’annath sālim',
				sign: 'ḍamma, kasra (naṣb memakai kasra)',
				kaidah: ['g03.muannath-salim']
			},
			{
				id: 'mamnu',
				name: 'Jamak taksir dan mamnū‘ min aṣ-ṣarf',
				sign: 'fatḥa pada jarr tanpa tanwin',
				kaidah: ['g03.jamak-taksir-mamnu']
			},
			{
				id: 'maqshur',
				name: 'Isim maqṣūr dan manqūṣ',
				sign: 'tanda tersirat',
				kaidah: ['g03.maqshur-manqush']
			},
			{
				id: 'mabni',
				name: 'Kata mabnī: ḍamīr dan isim isyārah',
				sign: 'tetap; kedudukan disebut menurut tempat',
				kaidah: ['g03.kata-mabni']
			}
		]
	}
];

export const irabMapItems: readonly IrabMapItem[] = irabMapGroups.flatMap((group) => group.items);
