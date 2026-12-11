import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
	quranGateLabel,
	quranencEditionNote,
	tasybihClassical,
	tasybihDefinition,
	tasybihGlossary,
	tasybihKinds,
	tasybihOpenPageUrls,
	tasybihQuestions,
	tasybihQuran,
	tasybihReviewNotice,
	tasybihSentences,
	tasybihSources,
	type TasybihKind,
	type TasybihRole
} from './balaghah-tasybih.js';
import { branchLevels } from './jenjang-map.js';
import { roadmap, roadmapReferencePaths } from './roadmap.js';

const registry = JSON.parse(readFileSync('data/sources/registry.json', 'utf8')) as {
	sources: { id: string; copyrightStatus: string }[];
	pages: { id: string; url: string; usedBy: string[]; sourceId: string }[];
};
const key = (url: string) => decodeURIComponent(url).replace(/\/$/, '');

/** Ambil rangka huruf yang sama untuk membandingkan potongan dengan kalimatnya. */
const plain = (text: string) => text.normalize('NFC').replaceAll('ـ', '');

const expectedRoles: Record<TasybihKind, TasybihRole[]> = {
	tamm: ['musyabbah', 'musyabbah-bih', 'adat', 'wajh'],
	'mursal-mujmal': ['musyabbah', 'musyabbah-bih', 'adat'],
	'muakkad-mufassal': ['musyabbah', 'musyabbah-bih', 'wajh'],
	baligh: ['musyabbah', 'musyabbah-bih']
};

describe('KB-08 BL-01 tasybīh: unsur dan jenis', () => {
	it('mendefinisikan empat jenis dari dua unsur yang boleh dibuang', () => {
		const kinds = Object.entries(tasybihKinds);
		expect(kinds.map(([id]) => id).sort()).toEqual(Object.keys(expectedRoles).sort());
		for (const [id, kind] of kinds) {
			const roles = expectedRoles[id as TasybihKind];
			expect(roles.includes('adat'), id).toBe(kind.hasAdat);
			expect(roles.includes('wajh'), id).toBe(kind.hasWajh);
		}
	});

	it('menyajikan setiap jenis dengan paling sedikit satu kalimat dan unsur yang cocok', () => {
		const ids = tasybihSentences.map((item) => item.id);
		expect(new Set(ids).size).toBe(ids.length);
		for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
		for (const kind of Object.keys(tasybihKinds))
			expect(
				tasybihSentences.some((item) => item.kind === kind),
				kind
			).toBe(true);
		for (const item of tasybihSentences) {
			expect(item.parts.map((part) => part.role).sort(), item.id).toEqual(
				[...expectedRoles[item.kind]].sort()
			);
			for (const part of item.parts)
				expect(plain(item.arabic), `${item.id}: ${part.arabic}`).toContain(plain(part.arabic));
		}
	});

	it('memakai kalimat contoh yang unik dan menjelaskan alat berupa huruf, isim dan fi‘il', () => {
		expect(new Set(tasybihSentences.map((item) => item.arabic)).size).toBe(tasybihSentences.length);
		const adat = tasybihSentences.flatMap((item) =>
			item.parts.filter((part) => part.role === 'adat').map((part) => part.arabic)
		);
		expect(adat).toEqual(expect.arrayContaining(['كَـ', 'مِثْلُ', 'يُشْبِهُ', 'كَأَنَّ']));
	});

	it('menandai contoh klasik dengan rangka huruf dari Wikisource, perubahan harakat dan sumber terdaftar', () => {
		expect(tasybihClassical).toHaveLength(2);
		for (const item of tasybihClassical) {
			expect(item.textNote).toMatch(/Wikisource/);
			expect(item.textNote).toMatch(/ditambahkan proyek/);
			expect(item.source.href).toMatch(/^https:\/\/ar\.wikisource\.org\//);
			expect(item.parts.map((part) => part.role)).toContain('musyabbah-bih');
		}
		// Baris kedua tidak memuat yang diserupakan, jadi jenisnya tidak ditetapkan.
		const second = tasybihClassical[1]!;
		expect(second.parts.map((part) => part.role)).not.toContain('musyabbah');
		expect(second.kind).toBeUndefined();
		expect(second.note).toMatch(/tidak ditetapkan/);
		expect(tasybihDefinition.arabic).toBe('التشبيه: تمثيل الشيء بالشيء');
		// Selisih naskah الحشف dan الخشف tidak dipakai sebagai contoh.
		expect(JSON.stringify(tasybihClassical)).not.toMatch(/الْحَشَفُ|الْخَشَفُ/);
	});

	it('menandai adaptasi dari contoh Wikipedia dan memberi glos untuk kata baru', () => {
		const adapted = tasybihSentences.filter((item) => item.adaptedFrom);
		expect(adapted.map((item) => item.id).sort()).toEqual(['mufassal-asad', 'tamm-asad']);
		const glossed = tasybihGlossary.map((word) => word.arabic.replaceAll(/[\u064B-\u0652]/g, ''));
		for (const word of ['الاسد', 'المرآة', 'الثعبان', 'البحيرة', 'القلعة', 'الزرقة', 'التواء'])
			expect(
				glossed.map((item) => item.replace('أ', 'ا')),
				word
			).toContain(word.replace('أ', 'ا'));
		expect(tasybihGlossary.find((word) => word.arabic === 'الْتِوَاء')?.note).toMatch(/Bukan ال/);
	});
});

describe('KB-08 BL-01 contoh Al-Qur’an (ADR-004 D-2 dan D-3)', () => {
	it('memakai teks Tanzil dan terjemahan QuranEnc persis, tanpa surah utuh', () => {
		expect(tasybihQuran.map((item) => `${item.surah}:${item.ayah}`)).toEqual(['101:5', '55:58']);
		expect(tasybihQuran[0]!.tanzil).toBe('وَتَكُونُ ٱلْجِبَالُ كَٱلْعِهْنِ ٱلْمَنفُوشِ');
		expect(tasybihQuran[0]!.translation).toBe(
			'dan gunung-gunung seperti bulu yang dihambur-hamburkan.'
		);
		expect(tasybihQuran[1]!.tanzil).toBe('كَأَنَّهُنَّ ٱلْيَاقُوتُ وَٱلْمَرْجَانُ');
		expect(tasybihQuran[1]!.translation).toBe('Seakan-akan mereka itu permata yakut dan marjan.');
		// Versi QuranEnc disimpan per ayat, bukan per pelajaran.
		for (const item of tasybihQuran) expect(item.quranencVersion).toBe('1.0.1');
		expect(quranencEditionNote).toMatch(/101:5/);
		expect(tasybihSources.quranenc.label).toMatch(
			/Terjemahan Kemenag melalui QuranEnc\.com, versi 1\.0\.1/
		);
		// Persis byte dari file Tanzil Uthmani 1.1 (55|58 dan 101|5), tanpa normalisasi apa pun:
		// pada 55:58 syaddah mendahului fatḥah (U+0651 U+064E).
		expect(tasybihQuran[0]!.tanzil).toBe(
			'\u0648\u064E\u062A\u064E\u0643\u064F\u0648\u0646\u064F \u0671\u0644\u0652\u062C\u0650\u0628\u064E\u0627\u0644\u064F \u0643\u064E\u0671\u0644\u0652\u0639\u0650\u0647\u0652\u0646\u0650 \u0671\u0644\u0652\u0645\u064E\u0646\u0641\u064F\u0648\u0634\u0650'
		);
		expect(tasybihQuran[1]!.tanzil).toBe(
			'\u0643\u064E\u0623\u064E\u0646\u0651\u064E\u0647\u064F\u0646\u0651\u064E \u0671\u0644\u0652\u064A\u064E\u0627\u0642\u064F\u0648\u062A\u064F \u0648\u064E\u0671\u0644\u0652\u0645\u064E\u0631\u0652\u062C\u064E\u0627\u0646\u064F'
		);
		expect(tasybihQuran[1]!.tanzil.normalize('NFC')).not.toBe(tasybihQuran[1]!.tanzil);
		// Satu ayat pendek per butir; tidak ada surah utuh.
		for (const item of tasybihQuran) {
			expect(item.tanzil.split(/\s+/).length).toBeLessThanOrEqual(6);
			expect(item.id).toMatch(/^qs-\d+-\d+$/);
		}
		expect(new Set(tasybihQuran.map((item) => item.surah)).size).toBe(tasybihQuran.length);
	});

	it('tidak menulis terjemahan atau tafsir sendiri dan memberi label menunggu ustadz', () => {
		expect(quranGateLabel).toContain('menunggu tinjauan ustadz');
		for (const item of tasybihQuran) {
			const wajh = item.elements.find((element) => element.role === 'wajh');
			expect(wajh?.text, item.id).toMatch(/tidak disebut/);
			expect(item.note, item.id).toMatch(/ustadz/);
		}
		const quranQuestions = tasybihQuestions.filter((question) => question.id.includes('quran'));
		expect(quranQuestions).toHaveLength(2);
		for (const question of quranQuestions)
			expect(question.sources.map((source) => source.href)).toEqual(
				expect.arrayContaining([tasybihSources.tanzil.href, tasybihSources.quranenc.href])
			);
		// Pilihan jawaban yang bermakna hanya mengutip terjemahan QuranEnc di atas.
		const meaning = tasybihQuestions.find((question) => question.id === 'bl-01-quran-101-5-makna')!;
		expect(meaning.choices[meaning.correct]).toBe('seperti bulu yang dihambur-hamburkan');
		expect(tasybihQuran[0]!.translation).toContain(meaning.choices[meaning.correct]);
	});
});

describe('KB-08 BL-01 latihan makna', () => {
	it('punya sepuluh soal dengan ID stabil, sumber dan tiga pilihan berbeda', () => {
		expect(tasybihQuestions).toHaveLength(10);
		expect(tasybihQuestions.filter((question) => question.kind === 'guided')).toHaveLength(7);
		expect(tasybihQuestions.filter((question) => question.kind === 'transfer')).toHaveLength(3);
		const ids = tasybihQuestions.map((question) => question.id);
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(tasybihQuestions.map((question) => question.arabic)).size).toBe(ids.length);
		for (const question of tasybihQuestions) {
			expect(question.id).toMatch(/^bl-01-[a-z0-9-]+$/);
			expect(new Set(question.choices).size).toBe(3);
			expect(question.sources.length).toBeGreaterThan(0);
			for (const source of question.sources) expect(source.href).toMatch(/^https:\/\//);
		}
		// Jawaban benar tidak selalu di posisi yang sama.
		expect(new Set(tasybihQuestions.map((question) => question.correct)).size).toBe(3);
	});

	it('memakai teks yang belum tampil di halaman hanya pada soal transfer', () => {
		const shown = new Set([
			...tasybihSentences.map((item) => item.arabic),
			...tasybihClassical.map((item) => item.arabic),
			...tasybihQuran.map((item) => item.tanzil)
		]);
		for (const question of tasybihQuestions)
			expect(shown.has(question.arabic), question.id).toBe(question.kind === 'guided');
	});

	it('tidak memakai pengecoh bergaya Qur’an tulisan proyek pada soal terjemahan ayat', () => {
		const meaning = tasybihQuestions.find((question) => question.id === 'bl-01-quran-101-5-makna')!;
		const others = meaning.choices.filter((_, index) => index !== meaning.correct);
		const translations = tasybihQuran.map((item) => item.translation.toLowerCase());
		for (const choice of others)
			for (const translation of translations)
				expect(translation.includes(choice.toLowerCase()), choice).toBe(false);
		expect(others.join(' ')).not.toMatch(/yakut|marjan|telur|bulu/);
	});
});

describe('KB-08 BL-01 cabang Pendalaman dan sumber', () => {
	it('menempatkan pelajaran di cabang opsional jenjang L8, bukan di langkah jalur utama', () => {
		const branch = roadmap.branches.find((item) => item.id === 'branch-balaghah');
		expect(branch).toMatchObject({
			status: 'available',
			reviewStatus: 'draft',
			competencyIds: [],
			links: [{ path: 'belajar/balaghah-tasybih/' }]
		});
		expect(roadmapReferencePaths).toContain('belajar/balaghah-tasybih/');
		expect(branchLevels['branch-balaghah']).toBe('L8');
		const lessonSteps = roadmap.stages.flatMap((stage) => stage.steps);
		expect(JSON.stringify(lessonSteps)).not.toContain('tasybih');
	});

	it('mencatat setiap halaman terbuka yang dikutip di registri, dengan rute halaman ini', () => {
		const pages = new Map(registry.pages.map((page) => [key(page.url), page]));
		for (const { id, url } of tasybihOpenPageUrls) {
			const page = pages.get(key(url));
			expect(page, id).toBeDefined();
			expect(page!.usedBy).toContain('/belajar/balaghah-tasybih/');
		}
	});

	it('mendaftarkan QuranEnc dan Tanzil sebagai sumber terbuka', () => {
		const status = new Map(registry.sources.map((source) => [source.id, source.copyrightStatus]));
		expect(status.get('quranenc-indonesian-affairs')).toBe('open-license');
		expect(status.get('tanzil-uthmani')).toBe('open-license');
	});

	it('tidak memakai tanda pisah panjang atau menyebut hasil tinjauan yang belum ada', () => {
		const text = JSON.stringify([
			tasybihReviewNotice,
			tasybihSentences,
			tasybihClassical,
			tasybihQuran,
			tasybihQuestions
		]);
		expect(text).not.toContain('—');
		expect(tasybihReviewNotice).toContain('menunggu tinjauan ustadz');
		expect(tasybihReviewNotice).toContain('Pendampingan pengajar dianjurkan');
		expect(text).not.toMatch(/disetujui|approved|sudah ditinjau/);
	});
});
