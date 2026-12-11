import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
	quranGateLabel,
	tasybihClassical,
	tasybihDefinition,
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

	it('menandai contoh klasik dengan rangka huruf dari Wikisource dan sumber yang terdaftar', () => {
		expect(tasybihClassical).toHaveLength(2);
		for (const item of tasybihClassical) {
			expect(item.textNote).toMatch(/Wikisource/);
			expect(item.source.href).toMatch(/^https:\/\/ar\.wikisource\.org\//);
			expect(item.parts.map((part) => part.role)).toContain('musyabbah-bih');
		}
		expect(tasybihDefinition.arabic).toBe('التشبيه: تمثيل الشيء بالشيء');
		// Selisih naskah الحشف dan الخشف tidak dipakai sebagai contoh.
		expect(JSON.stringify(tasybihClassical)).not.toMatch(/الْحَشَفُ|الْخَشَفُ/);
	});
});

describe('KB-08 BL-01 contoh Al-Qur’an (ADR-004 D-2 dan D-3)', () => {
	it('memakai teks Tanzil dan terjemahan QuranEnc persis, tanpa surah utuh', () => {
		expect(tasybihQuran.map((item) => `${item.surah}:${item.ayah}`)).toEqual(['101:5', '55:58']);
		expect(tasybihQuran[0]!.tanzil).toBe('وَتَكُونُ ٱلْجِبَالُ كَٱلْعِهْنِ ٱلْمَنفُوشِ');
		expect(tasybihQuran[0]!.translation).toBe(
			'dan gunung-gunung seperti bulu yang dihambur-hamburkan.'
		);
		expect(tasybihQuran[1]!.tanzil).toBe('كَأَنَّهُنَّ ٱلْيَاقُوتُ وَٱلْمَرْجَانُ');
		expect(tasybihQuran[1]!.translation).toBe('Seakan-akan mereka itu permata yakut dan marjan.');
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
		expect(tasybihQuestions.filter((question) => question.kind === 'guided')).toHaveLength(5);
		expect(tasybihQuestions.filter((question) => question.kind === 'transfer')).toHaveLength(5);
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

	it('memakai kalimat baru pada soal transfer', () => {
		const lessonArabic = new Set(tasybihSentences.map((item) => item.arabic));
		for (const question of tasybihQuestions.filter((item) => item.kind === 'transfer'))
			expect(lessonArabic.has(question.arabic), question.id).toBe(false);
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
