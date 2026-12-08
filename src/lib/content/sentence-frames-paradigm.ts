/**
 * D-05b (extension): G-04 frames whose verb is a cell of the recorded paradigm table.
 *
 * The Arabic of every verb token is read from `paradigmCell`, never typed here, so a frame cannot
 * carry a form that the table does not show. Nouns are the sample nouns of the project; the
 * accusative and nominative forms the curriculum does not print are authored variants with
 * their source form named. These frames fill the gaps that were listed for the passive of
 * mu‘tal verbs and for the imperfect passive. Everything stays `draft`.
 */
import type { SentenceFrame } from './sentence-frames.js';
import { authored, FAM, n, particle, type Part } from './sentence-frames.js';
import { paradigmCell } from './frame-authoring.js';
import type {
	ParadigmTense,
	ParadigmVoice,
	PersonKey
} from '#lib/domain/grammar/verb-paradigms.js';

/** A verb token from the table cell; `detail` is the teaching note for that token. */
function verb(
	verbId: string,
	voice: ParadigmVoice,
	tense: ParadigmTense,
	person: PersonKey,
	gloss: string,
	detail: string
): Part {
	const cell = paradigmCell(verbId, voice, tense, person);
	return {
		token: {
			arabic: cell.arabic,
			gloss,
			role: 'verb',
			detail,
			mood: cell.mood,
			marker: cell.marker
		},
		slot: cell.meta
	};
}

// Nouns: [arabic, gloss, lexeme id, features, attested source form for an authored variant].
type NounDef = readonly [string, string, string, string, string?];
const talib: NounDef = ['الطَّالِبُ', 'murid itu', 'msa-talib', 'm sg def'];
const ustadh: NounDef = ['الْأُسْتَاذُ', 'guru itu', 'msa-ustadh', 'm sg def'];
const walad: NounDef = ['الْوَلَدُ', 'anak laki-laki itu', 'msa-walad', 'm sg def'];
const agent = ([arabic, gloss, id, features, from]: NounDef): Part =>
	n(arabic, gloss, 'agent', 'Fā‘il', 'raf', 'ḍamma', id, features, from);
const deputy = ([arabic, gloss, id, features, from]: NounDef): Part =>
	n(arabic, gloss, 'deputy', 'Nā’ib al-fā‘il', 'raf', 'ḍamma', id, features, from);
const object = ([arabic, gloss, id, features, from]: NounDef): Part =>
	n(arabic, gloss, 'object', 'Maf‘ūl bih', 'nasb', 'fatḥa', id, features, from);

const kitabO: NounDef = ['الْكِتَابَ', 'buku itu', 'msa-kitab', 'm sg def'];
const kitabS: NounDef = ['الْكِتَابُ', 'buku itu', 'msa-kitab', 'm sg def'];
const baytO: NounDef = ['الْبَيْتَ', 'rumah itu', 'msa-bayt', 'm sg def', 'الْبَيْتِ'];
const baytS: NounDef = ['الْبَيْتُ', 'rumah itu', 'msa-bayt', 'm sg def', 'الْبَيْتِ'];
const risalahO: NounDef = ['الرِّسَالَةَ', 'surat itu', 'msa-risalah', 'f sg def'];
const darsO: NounDef = ['الدَّرْسَ', 'pelajaran itu', 'curr-dars', 'm sg def'];
const darsS: NounDef = ['الدَّرْسُ', 'pelajaran itu', 'curr-dars', 'm sg def'];

const basis = (note: string) =>
	'Kalimat ditulis untuk proyek ini. Fi‘il disalin dari sel tabel konjugasi yang tercatat. ' + note;

const frames: SentenceFrame[] = [
	// ---- Aktif dengan fi‘il mu‘tal (keluarga VSO) -----------------------------------------
	authored(
		'pd-sell',
		FAM.vso,
		'verbal',
		'verbal',
		[
			verb('wikt-baa', 'active', 'past', '3ms', 'telah menjual', 'Fi‘il ajwaf, māḍī'),
			agent(talib),
			object(kitabO)
		],
		'Murid itu telah menjual buku itu.',
		'بَاعَ adalah fi‘il ajwaf: huruf ‘illat tengah tampil sebagai alif pada bentuk ketiga maskulin tunggal. Fā‘il marfū‘, objek manṣūb.',
		basis('الطَّالِبُ dan الْكِتَابَ adalah token contoh G-04.')
	),
	authored(
		'pd-build',
		FAM.vso,
		'verbal',
		'verbal',
		[
			verb('wikt-bana', 'active', 'past', '3ms', 'telah membangun', 'Fi‘il nāqiṣ, māḍī'),
			agent(ustadh),
			object(baytO)
		],
		'Guru itu telah membangun rumah itu.',
		'بَنَى adalah fi‘il nāqiṣ: huruf ‘illat akhir berupa alif maqṣūrah pada māḍī ketiga maskulin tunggal. Objek الْبَيْتَ manṣūb.',
		basis('الْبَيْتَ disusun dari الْبَيْتِ (contoh G-03).')
	),
	authored(
		'pd-find',
		FAM.vso,
		'verbal',
		'verbal',
		[
			verb('wikt-wajada', 'active', 'past', '3ms', 'telah menemukan', 'Fi‘il mithāl, māḍī'),
			agent(walad),
			object(kitabO)
		],
		'Anak laki-laki itu telah menemukan buku itu.',
		'وَجَدَ adalah fi‘il mithāl: huruf ‘illat awal (و) masih tampak pada māḍī. Pada muḍāri‘ aktif dan amr verba ini ia gugur (يَجِدُ, جِدْ).',
		basis('Fā‘il dan objek adalah token contoh G-04.')
	),
	authored(
		'pd-write-present',
		FAM.vso,
		'verbal',
		'verbal',
		[
			verb('fiil-kataba', 'active', 'present', '3ms', 'menulis', 'Muḍāri‘ marfū‘'),
			agent(talib),
			object(darsO)
		],
		'Murid itu menulis pelajaran itu (konteks nonlampau).',
		'Fi‘il muḍāri‘ marfū‘ (tidak didahului ‘āmil naṣb atau jazm) yang terletak sebelum fā‘ilnya; fā‘il marfū‘ dan objek manṣūb.',
		basis('Semua token adalah token contoh G-04.')
	),

	// ---- Doer di dalam atau pada fi‘il: tiga orang, dual, jamak, mu‘tal ---------------------
	authored(
		'pd-they-write',
		FAM.vso,
		'verbal',
		'verbal-pronoun',
		[
			verb(
				'fiil-kataba',
				'active',
				'past',
				'3mp',
				'mereka (lk) telah menulis',
				'Māḍī 3 jamak maskulin; wāw jamā‘ah'
			),
			object(risalahO)
		],
		'Mereka (lk) telah menulis surat itu.',
		'Fā‘il-nya adalah wāw jamā‘ah yang bersambung pada fi‘il (setara هُمْ), jadi tidak ada isim yang ditulis sebagai fā‘il. Alif sesudah wāw tidak dibaca.',
		basis('الرِّسَالَةَ adalah token contoh G-04.')
	),
	authored(
		'pd-two-women-read',
		FAM.vso,
		'verbal',
		'verbal-pronoun',
		[
			verb(
				'fiil-qaraa',
				'active',
				'past',
				'3fd',
				'mereka berdua (pr) telah membaca',
				'Māḍī 3 dual feminin'
			),
			object(kitabO)
		],
		'Mereka berdua (pr) telah membaca buku itu.',
		'Dual feminin ketiga: تَ adalah tā’ ta’nīth (penanda feminin, berfatḥa karena bertemu alif) dan alif adalah ḍamīr pelaku dual. Pelaku bersambung pada fi‘il.',
		basis('الْكِتَابَ adalah token contoh G-04.')
	),
	authored(
		'pd-i-sell',
		FAM.vso,
		'verbal',
		'verbal-pronoun',
		[
			verb('wikt-baa', 'active', 'past', '1s', 'aku telah menjual', 'Māḍī 1 tunggal; ajwaf'),
			object(kitabO)
		],
		'Aku telah menjual buku itu.',
		'Pada بَاعَ (ajwaf yā’ī), huruf ‘illat tengah gugur bila ḍamīr raf‘ berharakat (تُ, تَ, تِ, تُمَا, تُمْ, تُنَّ, نَا, نَ) membuat huruf akhir akar bersukūn, dan harakat awal menjadi kasra: بِعْتُ. Tidak demikian pada bentuk lain, misalnya بَاعَتْ (tā’ ta’nīth bersukūn, bukan ḍamīr). Pada ajwaf wāwī pola قَالَ – يَقُولُ harakat awalnya ḍamma (قُلْتُ), sedangkan sebagian ajwaf wāwī seperti خَافَ berkasra (خِفْتُ). Bentuk ini tidak mengikuti pola ṣaḥīḥ; ikuti bentuk tercatat.',
		basis('الْكِتَابَ adalah token contoh G-04.')
	),
	authored(
		'pd-you-f-build',
		FAM.vso,
		'verbal',
		'verbal-pronoun',
		[
			verb(
				'wikt-bana',
				'active',
				'present',
				'2fs',
				'kamu (pr) membangun',
				'Muḍāri‘ 2 tunggal feminin; nāqiṣ'
			),
			object(baytO)
		],
		'Kamu (pr) membangun rumah itu (konteks nonlampau).',
		'Yā’ pada تَبْنِينَ adalah yā’ mukhāṭabah (pelaku, kamu perempuan); huruf ‘illat akhir fi‘il gugur di depannya, dan nūn adalah tanda raf‘ (thubūt nūn). Ejaan yang sama juga merupakan bentuk kalian perempuan (أَنْتُنَّ), tetapi di sana yā’ adalah huruf akar dan nūn adalah nūn an-niswah.',
		basis('الْبَيْتَ disusun dari الْبَيْتِ (contoh G-03).')
	),
	authored(
		'pd-you-all-find',
		FAM.vso,
		'verbal',
		'verbal-pronoun',
		[
			verb(
				'wikt-wajada',
				'active',
				'past',
				'2mp',
				'kalian (lk) telah menemukan',
				'Māḍī 2 jamak maskulin'
			),
			object(kitabO)
		],
		'Kalian (lk) telah menemukan buku itu.',
		'Akhiran تُمْ menandai kalian laki-laki (juga kelompok campuran). Sukūn pada mīm dicetak seperti di tabel; dalam bacaan bersambung sebelum ال ia dibaca (dan dalam teks berharakat ditulis) dengan ḍamma: وَجَدْتُمُ الْكِتَابَ.',
		basis('الْكِتَابَ adalah token contoh G-04.')
	),
	authored(
		'pd-we-sit',
		FAM.vso,
		'verbal',
		'verbal-pronoun',
		[verb('wikt-jalasa', 'active', 'past', '1p', 'kami telah duduk', 'Māḍī 1 jamak; fi‘il lazim')],
		'Kami telah duduk.',
		'Akhiran نَا menandai kami atau kita (satu bentuk untuk keduanya); جَلَسَ lazim, sehingga tidak ada objek.',
		basis('Tidak ada isim lain dalam kalimat ini.')
	),

	// ---- Negasi dengan fi‘il mu‘tal ----------------------------------------------------------
	authored(
		'pd-neg-sell',
		FAM.negation,
		'negation',
		'negation',
		[
			particle('لَمْ', 'tidak (lampau)', 'Harf jazm', 'curr-lam'),
			verb('wikt-baa', 'active', 'jussive', '3ms', 'menjual', 'Muḍāri‘ majzūm, ajwaf'),
			agent(talib),
			object(kitabO)
		],
		'Murid itu tidak menjual buku itu (pada waktu lampau).',
		'Setelah لَمْ, يَبِيعُ menjadi يَبِعْ: huruf ‘illat tengah gugur karena bertemu sukūn jazm. Ini bentuk tercatat, bukan sekadar mengganti ḍamma dengan sukūn. Sukūn dicetak seperti di tabel; dalam bacaan bersambung sebelum ال ia dibaca (dan dalam teks berharakat ditulis) dengan kasra: يَبِعِ الطَّالِبُ.',
		basis('الطَّالِبُ dan الْكِتَابَ adalah token contoh G-04.')
	),
	authored(
		'pd-neg-build',
		FAM.negation,
		'negation',
		'negation',
		[
			particle('لَنْ', 'tidak akan', 'Harf naṣb', 'curr-lan'),
			verb('wikt-bana', 'active', 'subjunctive', '3ms', 'membangun', 'Muḍāri‘ manṣūb, nāqiṣ'),
			agent(ustadh),
			object(baytO)
		],
		'Guru itu tidak akan membangun rumah itu.',
		'Setelah لَنْ, يَبْنِي menjadi يَبْنِيَ: yā’ tetap dan mendapat fatḥa yang tampak.',
		basis('الْأُسْتَاذُ adalah token contoh G-04; الْبَيْتَ disusun dari الْبَيْتِ.')
	),
	authored(
		'pd-neg-find',
		FAM.negation,
		'negation',
		'negation',
		[
			particle('لَمْ', 'tidak (lampau)', 'Harf jazm', 'curr-lam'),
			verb('wikt-wajada', 'active', 'jussive', '3ms', 'menemukan', 'Muḍāri‘ majzūm, mithāl'),
			agent(walad),
			object(kitabO)
		],
		'Anak laki-laki itu tidak menemukan buku itu (pada waktu lampau).',
		'يَجِدْ adalah muḍāri‘ majzūm; huruf و awal sudah gugur sejak muḍāri‘ (يَجِدُ), jadi pada jazm sukūn menggantikan ḍamma. Sukūn dicetak seperti di tabel; dalam bacaan bersambung sebelum ال ia dibaca (dan dalam teks berharakat ditulis) dengan kasra: يَجِدِ الْوَلَدُ.',
		basis('Fā‘il dan objek adalah token contoh G-04.')
	),

	// ---- Aktif dan pasif berpasangan: mu‘tal dan muḍāri‘ --------------------------------------
	authored(
		'pd-active-sell',
		FAM.passive,
		'passive',
		'verbal',
		[
			verb('wikt-baa', 'active', 'past', '3ms', 'telah menjual', 'Fi‘il aktif, ajwaf'),
			agent(talib),
			object(kitabO)
		],
		'Murid itu telah menjual buku itu.',
		'Pada bentuk aktif, الْكِتَابَ adalah objek manṣūb.',
		basis('Pasangan aktif untuk pd-passive-sell.')
	),
	authored(
		'pd-passive-sell',
		FAM.passive,
		'passive',
		'passive',
		[
			verb('wikt-baa', 'passive', 'past', '3ms', 'telah dijual', 'Fi‘il pasif, ajwaf'),
			deputy(kitabS)
		],
		'Buku itu telah dijual.',
		'الْكِتَابُ menjadi nā’ib al-fā‘il yang marfū‘; بَاعَ menjadi بِيعَ: awal berkasra dan alif berganti yā’. Pelaku tidak disebut.',
		basis('Pasangan aktif: pd-active-sell.'),
		{ pairedActiveId: 'pd-active-sell' }
	),
	authored(
		'pd-active-build',
		FAM.passive,
		'passive',
		'verbal',
		[
			verb('wikt-bana', 'active', 'past', '3ms', 'telah membangun', 'Fi‘il aktif, nāqiṣ'),
			agent(ustadh),
			object(baytO)
		],
		'Guru itu telah membangun rumah itu.',
		'Pada bentuk aktif, الْبَيْتَ adalah objek manṣūb.',
		basis('Pasangan aktif untuk pd-passive-build.')
	),
	authored(
		'pd-passive-build',
		FAM.passive,
		'passive',
		'passive',
		[
			verb('wikt-bana', 'passive', 'past', '3ms', 'telah dibangun', 'Fi‘il pasif, nāqiṣ'),
			deputy(baytS)
		],
		'Rumah itu telah dibangun.',
		'الْبَيْتُ menjadi nā’ib al-fā‘il yang marfū‘; بَنَى menjadi بُنِيَ dengan awal ber-ḍamma dan ‘ain berkasra. Pelaku tidak disebut.',
		basis('Pasangan aktif: pd-active-build.'),
		{ pairedActiveId: 'pd-active-build' }
	),
	authored(
		'pd-active-find',
		FAM.passive,
		'passive',
		'verbal',
		[
			verb('wikt-wajada', 'active', 'past', '3ms', 'telah menemukan', 'Fi‘il aktif, mithāl'),
			agent(walad),
			object(kitabO)
		],
		'Anak laki-laki itu telah menemukan buku itu.',
		'Pada bentuk aktif, الْكِتَابَ adalah objek manṣūb.',
		basis('Pasangan aktif untuk pd-passive-find.')
	),
	authored(
		'pd-passive-find',
		FAM.passive,
		'passive',
		'passive',
		[
			verb('wikt-wajada', 'passive', 'past', '3ms', 'telah ditemukan', 'Fi‘il pasif, mithāl'),
			deputy(kitabS)
		],
		'Buku itu telah ditemukan.',
		'الْكِتَابُ menjadi nā’ib al-fā‘il yang marfū‘; وَجَدَ menjadi وُجِدَ. Pelaku tidak disebut.',
		basis('Pasangan aktif: pd-active-find.'),
		{ pairedActiveId: 'pd-active-find' }
	),
	authored(
		'pd-active-write-present',
		FAM.passive,
		'passive',
		'verbal',
		[
			verb('fiil-kataba', 'active', 'present', '3ms', 'menulis', 'Muḍāri‘ aktif'),
			agent(talib),
			object(darsO)
		],
		'Murid itu menulis pelajaran itu (konteks nonlampau).',
		'Pada bentuk aktif, الدَّرْسَ adalah objek manṣūb.',
		basis('Pasangan aktif untuk pd-passive-write-present.')
	),
	authored(
		'pd-passive-write-present',
		FAM.passive,
		'passive',
		'passive',
		[
			verb('fiil-kataba', 'passive', 'present', '3ms', 'ditulis', 'Muḍāri‘ pasif, marfū‘'),
			deputy(darsS)
		],
		'Pelajaran itu ditulis (konteks nonlampau).',
		'الدَّرْسُ menjadi nā’ib al-fā‘il yang marfū‘; يَكْتُبُ menjadi يُكْتَبُ: awal ber-ḍamma dan ‘ain berfatḥa. Pelaku tidak disebut.',
		basis('Pasangan aktif: pd-active-write-present.'),
		{ pairedActiveId: 'pd-active-write-present' }
	)
];

export const paradigmSentenceFrames: readonly SentenceFrame[] = frames;
