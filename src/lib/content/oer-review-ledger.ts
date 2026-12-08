/**
 * OER-05 review ledger: which items the OER-05 language review (Fable, independent of the
 * author) changed after a round, which ones it flagged and left, and a note per item where the
 * source supports only part of the claim. docs/data/oer-claim-audit.md is generated from this and
 * from the content itself (see oer-claim-audit.ts). Keys are `<material>:<item id>` for nisbah
 * and masdar, `participle:<id>` for participle tasks, and `<reading id>:<part>` for readings
 * (`baris-N`, `irab-nN`, `gloss-<form>`, `soal-qN`).
 */
export type LedgerChange = { round: string; keys: readonly string[] };

const reading = (id: string, ...parts: string[]) => parts.map((part) => `${id}:${part}`);

export const oerReviewLedger: {
	changed: readonly LedgerChange[];
	flagged: readonly string[];
	notes: Record<string, string>;
} = {
	changed: [
		{
			round: 'putaran 1',
			keys: [
				...reading(
					'formulir-pendaftaran-kursus',
					'baris-1',
					'baris-8',
					'irab-n1',
					'irab-n3',
					'irab-n4',
					'soal-q4'
				),
				...reading('jadwal-kuliah', 'baris-4', 'irab-n1', 'irab-n2', 'soal-q4'),
				...reading(
					'petunjuk-perpustakaan',
					'baris-3',
					'gloss-انْتِهَاءِ',
					'irab-n1',
					'irab-n4',
					'soal-q1',
					'soal-q2'
				),
				...reading('pengumuman-perpustakaan', 'baris-4', 'irab-n3', 'irab-n4', 'gloss-مَفْتُوحَةٌ'),
				...reading('surat-permohonan-janji', 'baris-3', 'irab-n5', 'soal-q3'),
				...reading('berita-penutupan-jalan', 'irab-n1', 'irab-n2', 'irab-n3', 'soal-q1'),
				...reading(
					'pemberitahuan-jadwal-ujian',
					'soal-q2',
					'soal-q3',
					'gloss-الْكُبْرَى',
					'gloss-الْإِدَارَةِ'
				),
				...reading('lowongan-layanan-pelanggan', 'irab-n1', 'soal-q4'),
				'nisbah:nisbah-gender',
				'nisbah:nisbah-agreement',
				'nisbah:nisbah-predicate',
				...[
					'nis-04',
					'nis-08',
					'nis-10',
					'nis-12',
					'nis-13',
					'nis-15',
					'nis-16',
					'nis-17',
					'nis-19',
					'nis-20'
				].map((id) => `nisbah:${id}`),
				'masdar:masdar-vs-verb',
				'masdar:masdar-as-noun',
				'masdar:masdar-document',
				'masdar:masdar-form-ii-iv',
				...['m04', 'm06', 'm10', 'm12', 'm15', 'm24', 'm37', 'm38', 'm40', 'm45', 'm48'].map(
					(id) => `masdar:${id}`
				)
			]
		},
		{
			round: 'putaran 2',
			keys: [
				...reading('pengumuman-perpustakaan', 'soal-q2'),
				...reading('jadwal-kuliah', 'irab-n2'),
				...reading('formulir-pendaftaran-kursus', 'irab-n4'),
				...reading('berita-penutupan-jalan', 'irab-n1', 'irab-n3'),
				...reading('pemberitahuan-jadwal-ujian', 'irab-n4', 'gloss-التَّوْفِيقَ'),
				...reading('surat-permohonan-janji', 'irab-n4'),
				...reading(
					'lowongan-layanan-pelanggan',
					'irab-n3',
					'irab-n5',
					'soal-q4',
					'gloss-مَوْقِعِ الشَّرِكَةِ الْإِلِكْتْرُونِيِّ'
				),
				'nisbah:nisbah-agreement',
				'nisbah:nisbah-predicate',
				'nisbah:nis-10',
				'masdar:masdar-as-noun',
				'masdar:masdar-form-ii-iv',
				'masdar:m40'
			]
		},
		{
			round: 'tinjauan PR',
			keys: [
				...reading('jadwal-kuliah', 'soal-q1'),
				...reading('petunjuk-perpustakaan', 'irab-n1'),
				...reading('formulir-pendaftaran-kursus', 'gloss-الطَّالِبِ'),
				...reading('berita-penutupan-jalan', 'irab-n2'),
				...reading('lowongan-layanan-pelanggan', 'gloss-حَسَبَ')
			]
		}
	],
	flagged: ['participle:part-103'],
	notes: {
		'participle:part-103':
			'Audit 25 Nov 2026: khabar partisip untuk aksi berlangsung, keyakinan rendah; dibiarkan.',
		'nisbah:nisbah-gender':
			'Kerangka “bahasa, bidang, sistem” adalah rumusan proyek; LibreTexts 1.6 menjelaskan nisbah dari tempat, afiliasi dan profesi.',
		'nisbah:nisbah-agreement':
			'Jamak benda tak berakal diikuti sifat feminin tunggal belum dicek ke sumber tingkat bab.',
		'nisbah:nisbah-predicate':
			'Mubtada’ dan khabar marfū‘ bersumber pada Ājurrūmiyyah; pembeda frasa dan kalimat adalah rumusan proyek.',
		'masdar:masdar-vs-verb':
			'Definisi maṣdar bersumber; pernyataan tentang kala dan Form I adalah rumusan proyek.',
		'masdar:masdar-as-noun':
			'Peran mubtada dan fā‘il adalah rumusan proyek; sumber hanya menunjukkan objek dan iḍāfah.',
		'masdar:masdar-document':
			'Pengamatan proyek; halaman sumber tidak membahas judul atau dokumen formal.',
		'masdar:masdar-form-ii-iv':
			'Pola tidak tanpa pengecualian (تَفْعِلَة pada beberapa akar ṣaḥīḥ); bukti hanya dua pasangan di tabel verba.'
	}
};
