/** Chapter-level citations for the i‘rāb notes of the OER-03 readings. Locators name the chapter or section. */
import type { AnnotationSource } from '#lib/domain/grammar/annotation.js';
import { ajurrumiyyah, qatrUrl } from './annotation-builders.js';

const chapter = (label: string, url: string, locator: string): AnnotationSource => ({
	label,
	url,
	locator
});

export const irabSources = {
	fail: ajurrumiyyah('Bāb al-fā‘il'),
	naibFail: ajurrumiyyah('Bāb al-maf‘ūl alladhī lam yusamma fā‘iluh'),
	mubtada: ajurrumiyyah('Bāb al-mubtada’ wa-l-khabar'),
	kanaInna: ajurrumiyyah(
		'Bāb al-‘awāmil ad-dākhilah ‘alā al-mubtada’ wa-l-khabar: kāna wa-akhawātuhā, inna wa-akhawātuhā'
	),
	naat: ajurrumiyyah('Bāb an-na‘at'),
	atf: ajurrumiyyah('Bāb al-‘aṭf: ma‘ṭūf mengikuti rafa‘, naṣab, khafḍ dan jazm ma‘ṭūf ‘alaih'),
	mafulBih: ajurrumiyyah('Bāb al-maf‘ūl bih'),
	masdar: ajurrumiyyah('Bāb al-maṣdar'),
	zharf: ajurrumiyyah('Bāb ẓarf az-zamān wa ẓarf al-makān'),
	makhfudat: ajurrumiyyah('Bāb makhfūḍāt al-asmā’: khafḍ dengan ḥarf dan dengan iḍāfah'),
	af_al: ajurrumiyyah(
		'Bāb al-af‘āl: al-māḍī maftūḥ al-ākhir, al-amr majzūm, al-muḍāri‘ marfū‘ hingga dimasuki nāṣib (أَنْ، لَامُ كَيْ) atau jāzim (لَا فِي النَّهْيِ)'
	),
	qatrTypes: chapter(
		'Qaṭr an-Nadā (Wikisource Arab)',
		qatrUrl,
		'Fasl “anwā‘ al-i‘rāb arba‘ah”: tanda i‘rāb, mutsanna, jamak sālim dan isim yang diperlakukan khusus'
	),
	qatrTaqdir: chapter(
		'Qaṭr an-Nadā (Wikisource Arab)',
		qatrUrl,
		'Fasl “tuqaddaru jamī‘ al-ḥarakāt”: isim maqṣūr dan manqūṣ serta fi‘il mu‘tal (يَخْشَى، يَدْعُو، يَقْضِي); fatḥah tampak pada naṣab manqūṣ dan fi‘il (لَنْ يَقْضِيَ)'
	),
	qatrMamnu: chapter(
		'Qaṭr an-Nadā (Wikisource Arab)',
		qatrUrl,
		'Fasl “anwā‘ al-i‘rāb arba‘ah”: isim yang tidak menerima tanwin dijarr dengan fatḥah, kecuali dengan ال atau iḍāfah'
	),
	qatrNaat: chapter(
		'Qaṭr an-Nadā (Wikisource Arab)',
		qatrUrl,
		'Bab at-tawābi‘, an-na‘at: mengikuti man‘ūt dalam i‘rāb, ta‘rīf/tankīr, dan tadhkīr/ta’nīth bila me-rafa‘-kan ḍamīr mustatir'
	),
	qatrKhafd: chapter(
		'Qaṭr an-Nadā (Wikisource Arab)',
		qatrUrl,
		'Bāb “yakhfiḍu al-ism”: ḥurūf al-jarr (termasuk حَتَّى) dan khafḍ dengan iḍāfah'
	),
	qatrFail: chapter(
		'Qaṭr an-Nadā (Wikisource Arab)',
		qatrUrl,
		'Bab al-fā‘il: fā‘il marfū‘, tidak menerima tanda mutsanna atau jamak pada fi‘il'
	),
	qatrJawab: chapter(
		'Qaṭr an-Nadā (Wikisource Arab)',
		qatrUrl,
		'Bab asy-syarṭ: jawāb yang tidak layak langsung mengikuti adat syarat disertai فَـ'
	),
	qatrAdad: chapter(
		'Qaṭr an-Nadā (Wikisource Arab)',
		qatrUrl,
		'Bab al-‘adad: tiga sampai sembilan, dan sepuluh bila tidak majemuk, berlawanan jenis dengan yang dihitung (bertā’ marbūṭah bersama kata maskulin)'
	),
	aqilMawsul: chapter(
		'Syarḥ Ibn ‘Aqīl (Wikisource Arab)',
		'https://ar.wikisource.org/wiki/%D8%B4%D8%B1%D8%AD_%D8%A7%D8%A8%D9%86_%D8%B9%D9%82%D9%8A%D9%84/%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF_%D8%A7%D9%84%D8%A3%D9%88%D9%84/%D8%A7%D9%84%D9%85%D9%88%D8%B5%D9%88%D9%84',
		'Bāb al-mawṣūl: مَنْ dan مَا sebagai isim mawṣūl yang satu bentuk untuk semua bilangan dan jenis'
	)
} as const;
