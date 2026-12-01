/**
 * G-05: chapter-level references for the deeper treatment of each clause group.
 *
 * The texts are public domain (Qaṭr an-Nadā, Al-Ājurrūmiyyah, Sharḥ Ibn ‘Aqīl on the Alfiyyah)
 * or CC BY-SA 4.0 (Arabic Wikipedia). A locator names the chapter or the opening words of the
 * passage that was read; it is not proof of any example sentence, which the project wrote itself.
 * What was and was not found in each text is recorded in docs/data/g05-clause-audit.md.
 */
import { ajurrumiyyahUrl, qatrUrl } from './annotation-builders.js';

export type ClauseReference = { name: string; url: string; locator: string };

const qatr = (locator: string): ClauseReference => ({
	name: 'Qaṭr an-Nadā wa Ball aṣ-Ṣadā (Wikisource Arab)',
	url: qatrUrl,
	locator
});
const ajurrumiyyah = (locator: string): ClauseReference => ({
	name: 'Al-Ājurrūmiyyah (Wikisource Arab)',
	url: ajurrumiyyahUrl,
	locator
});
const ibnAqil: ClauseReference = {
	name: 'Sharḥ Ibn ‘Aqīl ‘alā Alfiyyat Ibn Mālik, jilid I (Wikisource Arab)',
	url: 'https://ar.wikisource.org/wiki/%D8%B4%D8%B1%D8%AD_%D8%A7%D8%A8%D9%86_%D8%B9%D9%82%D9%8A%D9%84/%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF_%D8%A7%D9%84%D8%A3%D9%88%D9%84/%D8%A7%D9%84%D9%85%D9%88%D8%B5%D9%88%D9%84',
	locator: 'Bab al-mawṣūl; dibuka dengan bait Alfiyyah “mawṣūl al-asmā’ alladhī al-unthā allatī”'
};
const halWikipedia: ClauseReference = {
	name: 'Wikipedia Arab, “ḥāl (naḥw)” (CC BY-SA 4.0)',
	url: 'https://ar.wikipedia.org/wiki/%D8%AD%D8%A7%D9%84_(%D9%86%D8%AD%D9%88)',
	locator: 'Bagian “anwā‘ al-ḥāl”: al-ḥāl al-mufrad dan al-ḥāl al-jumlah beserta rābiṭ-nya'
};

const qatrNawasikh = qatr(
	'Bāb an-nawāsikh li-ḥukm al-mubtada’ wa-l-khabar: “wa-lākinna li-l-istidrāk” dan “fa-ammā lākin mukhaffafatan fa-tuhmal”'
);
const qatrInna = qatr(
	'Bāb an-nawāsikh li-ḥukm al-mubtada’ wa-l-khabar: “ath-thānī inna wa-anna li-t-ta’kīd”'
);
const qatrJarr = qatr('Bāb “yakhfiḍu al-ism immā bi-ḥarfin …”: khafḍ dengan harf jarr dan iḍāfah');
const qatrMabni = qatr(
	'Pembuka “al-kalimah qawl mufrad”: pembagian isim mu‘rab dan mabnī, termasuk “ka-aḥada ‘ashara wa-akhawātihi fī luzūm al-fatḥ”'
);
const qatrAdad = qatr(
	'Bāb al-‘adad: “min thalāthah ilā tis‘ah yu’annath ma‘a l-mudhakkar wa-yudhakkar ma‘a l-mu’annath”'
);
const qatrHal = qatr('Bāb al-ḥāl: “wa-huwa waṣf faḍlah fī jawāb kayfa”');
const qatrTamyiz = qatr(
	'Sesudah bāb al-ḥāl: “wa-t-tamyīz huwa ism faḍlah nakirah …” (bilangan, “aḥada ‘ashara kawkaban” dan tamyīz kam khabariyyah)'
);
const qatrIstitsna = qatr(
	'Sesudah bāb al-ḥāl dan tamyīz: “wa-l-mustathnā bi-illā min kalāmin tāmmin mūjab”'
);

export const clauseReferences: Record<string, readonly ClauseReference[]> = {
	coordination: [
		qatr(
			'Bāb at-tawābi‘: “wa-‘aṭf an-nasaq bi-l-wāw wa-hiya li-muṭlaq al-jam‘, wa-l-fā’ li-t-tartīb …”'
		),
		ajurrumiyyah('Bāb al-‘aṭf')
	],
	'relative-clauses': [
		qatr(
			'Bagian al-ism ḍarbān: “thumma l-mawṣūl wa-huwa alladhī wa-allatī …”, dengan syarat ṣilah: “jumlah khabariyyah dhāt ḍamīr ṭibq li-l-mawṣūl yusammā ‘ā’idan”'
		),
		ibnAqil
	],
	conditions: [
		qatr(
			'Bagian jazm fi‘il muḍāri‘: “wa-yajzimu fi‘layni in wa-idh-mā …”, “wa-yusammā al-awwal sharṭan wa-th-thānī jawāban wa-jazā’an”, serta penghubung فَـ bila jawāb tidak layak langsung mengikuti partikel'
		)
	],
	reasons: [
		qatrInna,
		ajurrumiyyah('Bāb al-‘awāmil ad-dākhilah ‘alā al-mubtada’ wa-l-khabar (inna wa-akhawātuhā)'),
		qatrJarr
	],
	contrast: [
		qatrNawasikh,
		ajurrumiyyah('Bāb al-‘awāmil ad-dākhilah ‘alā al-mubtada’ wa-l-khabar (inna wa-akhawātuhā)')
	],
	adjuncts: [
		qatrHal,
		qatrTamyiz,
		qatrIstitsna,
		ajurrumiyyah('Bāb al-ḥāl, bāb at-tamyīz dan bāb al-istitsnā’')
	],
	'istitsna-edge': [
		qatrIstitsna,
		ajurrumiyyah('Bāb al-istitsnā’: kalām tāmm manfī dan kalām nāqiṣ')
	],
	'lakin-lakinna': [
		qatrNawasikh,
		ajurrumiyyah('Bāb al-‘awāmil ad-dākhilah ‘alā al-mubtada’ wa-l-khabar (inna wa-akhawātuhā)')
	],
	'tamyiz-numbers': [
		qatrTamyiz,
		qatrAdad,
		qatrMabni,
		ajurrumiyyah('Bāb at-tamyīz: “ishtaraytu ‘ishrīna ghulāman”')
	],
	'hal-types': [qatrHal, ajurrumiyyah('Bāb al-ḥāl'), halWikipedia]
};
