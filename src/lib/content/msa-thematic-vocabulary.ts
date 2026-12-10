import {
	MSA_CLASSES,
	MSA_TOPICS,
	type Concreteness,
	type MsaClass,
	type MsaTopic,
	type VocabularyItem
} from '#lib/domain/vocabulary/types.js';
import { analysePluralForm, legacyPluralKind } from '#lib/domain/vocabulary/morphology.js';

/**
 * KB-03: thematic vocabulary that the madrasah books use and the site lacked (numbers, colours, body
 * parts, animals, hobbies and sport, days and months, shopping). The word list follows the themes of
 * the MI and MTs books in docs/research/2026-12-09-kurikulum-bahasa-arab-madrasah-pt.md (sections 2.4,
 * 2.5 and 4.4); the Indonesian glosses are original and every entry is a draft.
 *
 * The displayed Arabic is the Wiktionary head form of the sense, without an editorial case ending. A
 * plural or feminine is shown only when the claim audit confirmed it (msa-thematic-claim-audits.ts).
 * Row: id | Arabic | gloss | topic | word class | concreteness | plural | feminine.
 */
const rows = `
sifr|صِفْر|nol|numbers|numeral|abstract||
wahid|وَاحِد|satu|numbers|numeral|abstract||
ithnan|اِثْنَان|dua|numbers|numeral|abstract||
thalathah|ثَلَاثَة|tiga|numbers|numeral|abstract||
arbaah|أَرْبَعَة|empat|numbers|numeral|abstract||
khamsah|خَمْسَة|lima|numbers|numeral|abstract||
sittah|سِتَّة|enam|numbers|numeral|abstract||
sabaa|سَبْعَة|tujuh|numbers|numeral|abstract||
thamaniyah|ثَمَانِيَة|delapan|numbers|numeral|abstract||
tisah|تِسْعَة|sembilan|numbers|numeral|abstract||
asharah|عَشَرَة|sepuluh|numbers|numeral|abstract||
ishrun|عِشْرُونَ|dua puluh|numbers|numeral|abstract||
alf|أَلْف|seribu|numbers|numeral|abstract|آلَاف|
milyun|مِلْيُون|sejuta|numbers|numeral|abstract|مَلَايِين|
awwal|أَوَّل|pertama|numbers|adjective|abstract||أُولَى
lawn|لَوْن|warna|colors|noun|abstract|أَلْوَان|
ahmar|أَحْمَر|merah|colors|adjective|abstract||حَمْرَاء
azraq|أَزْرَق|biru|colors|adjective|abstract||زَرْقَاء
akhdar|أَخْضَر|hijau|colors|adjective|abstract||خَضْرَاء
asfar|أَصْفَر|kuning|colors|adjective|abstract||صَفْرَاء
aswad|أَسْوَد|hitam|colors|adjective|abstract||سَوْدَاء
abyad|أَبْيَض|putih|colors|adjective|abstract||بَيْضَاء
ramadi|رَمَادِيّ|abu-abu|colors|adjective|abstract||
bunni|بُنِّيّ|cokelat|colors|adjective|abstract||
banafsaji|بَنَفْسَجِيّ|ungu|colors|adjective|abstract||
jism|جِسْم|tubuh|body|noun|concrete|أَجْسَام|
ras|رَأْس|kepala|body|noun|concrete|رُؤُوس|
wajh|وَجْه|wajah|body|noun|concrete|وُجُوه|
ayn|عَيْن|mata|body|noun|concrete|عُيُون|
udhun|أُذُن|telinga|body|noun|concrete|آذَان|
anf|أَنْف|hidung|body|noun|concrete|أُنُوف|
fam|فَم|mulut|body|noun|concrete|أَفْوَاه|
sinn|سِنّ|gigi|body|noun|concrete|أَسْنَان|
lisan|لِسَان|lidah|body|noun|concrete|أَلْسِنَة|
yad|يَد|tangan|body|noun|concrete|أَيْدٍ|
rijl|رِجْل|kaki|body|noun|concrete|أَرْجُل|
isbau|إِصْبَع|jari|body|noun|concrete|أَصَابِع|
batn|بَطْن|perut|body|noun|concrete|بُطُون|
zahr|ظَهْر|punggung|body|noun|concrete|ظُهُور|
qalb|قَلْب|jantung|body|noun|concrete|قُلُوب|
shaar|شَعْر|rambut|body|noun|concrete|أَشْعَار|
unuq|عُنُق|leher|body|noun|concrete|أَعْنَاق|
kataf|كَتِف|bahu|body|noun|concrete|أَكْتَاف|
rukbah|رُكْبَة|lutut|body|noun|concrete|رُكَب|
hayawan|حَيَوَان|hewan|animals|noun|concrete||
kalb|كَلْب|anjing|animals|noun|concrete|كِلَاب|
hisan|حِصَان|kuda|animals|noun|concrete|أَحْصِنَة|
baqarah|بَقَرَة|sapi|animals|noun|concrete||
jamal|جَمَل|unta|animals|noun|concrete|جِمَال|
fil|فِيل|gajah|animals|noun|concrete|فِيَلَة|
asad|أَسَد|singa|animals|noun|concrete|أُسُود|
tair|طَائِر|burung|animals|noun|concrete|أَطْيَار|
dajajah|دَجَاجَة|ayam|animals|noun|concrete||
himar|حِمَار|keledai|animals|noun|concrete|حَمِير|
far|فَأْر|tikus|animals|noun|concrete|فِئْرَان|
hayyah|حَيَّة|ular|animals|noun|concrete||
qird|قِرْد|monyet|animals|noun|concrete|قِرَدَة|
arnab|أَرْنَب|kelinci|animals|noun|concrete|أَرَانِب|
nahlah|نَحْلَة|lebah|animals|noun|concrete||
timsah|تِمْسَاح|buaya|animals|noun|concrete|تَمَاسِيح|
hiwayah|هِوَايَة|hobi|hobbies|noun|abstract||
riyadah|رِيَاضَة|olahraga|hobbies|noun|abstract||
kurah|كُرَة|bola|hobbies|noun|abstract||
sibahah|سِبَاحَة|renang|hobbies|noun|abstract||
qiraah|قِرَاءَة|bacaan|hobbies|noun|abstract||
rasm|رَسْم|gambar|hobbies|noun|abstract|رُسُوم|
musiqa|مُوسِيقَى|musik|hobbies|noun|abstract||
tasswir|تَصْوِير|fotografi|hobbies|noun|abstract||
tabkh|طَبْخ|masakan|hobbies|noun|abstract||
malab|مَلْعَب|lapangan|hobbies|noun|abstract|مَلَاعِب|
fariq|فَرِيق|tim|hobbies|noun|abstract|أَفْرِقَة|
laib|لَاعِب|pemain|hobbies|noun|abstract||
mubarah|مُبَارَاة|pertandingan|hobbies|noun|abstract||
sibaq|سِبَاق|lomba|hobbies|noun|abstract||
thulatha|ثُلَاثَاء|hari Selasa|calendar|noun|abstract||
khamis|خَمِيس|hari Kamis|calendar|noun|abstract||
jumuah|جُمُعَة|hari Jumat|calendar|noun|abstract||
sabt|سَبْت|hari Sabtu|calendar|noun|abstract||
abril|أَبْرِيل|April|calendar|noun|abstract||
disambir|دِيسِمْبِر|Desember|calendar|noun|abstract||
bay|بَيْع|penjualan|shopping|noun|abstract|بُيُوع|
baii|بَائِع|penjual|shopping|noun|abstract|بَاعَة|
bidaah|بِضَاعَة|barang dagangan|shopping|noun|abstract|بَضَائِع|
nuqud|نُقُود|uang|shopping|noun|abstract||
khasm|خَصْم|potongan harga|shopping|noun|abstract||
kis|كِيس|kantong|shopping|noun|abstract|أَكْيَاس|
mablagh|مَبْلَغ|jumlah uang|shopping|noun|abstract|مَبَالِغ|
mahall|مَحَلّ|toko|shopping|noun|abstract|مَحَالّ|
dafi|دَفْع|pembayaran|shopping|noun|abstract||
qaimah|قَائِمَة|daftar|shopping|noun|abstract||
`;

const wiktionary = (bare: string) => `https://en.wiktionary.org/wiki/${bare}`;

export const msaThematicVocabulary: readonly VocabularyItem[] = rows
	.trim()
	.split('\n')
	.map((line): VocabularyItem => {
		const [id, arabic, meaning, topic, wordClass, concreteness, plural, feminine] = line.split('|');
		if (
			!id ||
			!arabic ||
			!meaning ||
			!Object.hasOwn(MSA_TOPICS, topic ?? '') ||
			!Object.hasOwn(MSA_CLASSES, wordClass ?? '') ||
			(concreteness !== 'abstract' && concreteness !== 'concrete') ||
			(feminine && wordClass !== 'adjective')
		) {
			throw new Error(`Malformed thematic MSA row: ${line}`);
		}
		const kind = plural ? (legacyPluralKind(analysePluralForm(arabic, plural)) ?? 'lexical') : null;
		return {
			id: `msa-${id}`,
			collection: 'msa',
			register: 'msa',
			arabic,
			meaning,
			concreteness: concreteness as Concreteness,
			reviewStatus: 'draft',
			sources: [wiktionary(arabic.replace(/[\u064b-\u065f\u0670\u0640]/gu, ''))],
			msa: {
				wordClass: wordClass as MsaClass,
				topic: topic as MsaTopic,
				attestation: 'curated-draft',
				...(plural && kind ? { plural: { value: plural, kind } } : {}),
				...(feminine ? { feminine } : {})
			}
		};
	});
