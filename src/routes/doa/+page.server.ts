import { error } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { checkSupplications } from '#lib/content/doa-dzikir-check.js';
import { rootFamilyBySlug } from '#lib/content/root-families/index.js';
import { SUPPLICATION_GROUP_LABELS, type SupplicationGroup } from '#lib/domain/dalil/types.js';
import {
	dalilLocator,
	findHadith,
	hadithHref,
	hadithLabel,
	quranReferenceHref,
	quranReferenceLabel,
	pendingRoots,
	sourceGrades
} from '#lib/domain/dalil/validate.js';
import { supplications } from '#lib/content/doa-dzikir.js';

const GROUPS: SupplicationGroup[] = ['harian', 'sesudah-shalat', 'pagi-petang'];

// The check runs while the site is built. A reading that no longer matches its source stops the
// build instead of reaching the page (fail-closed). Only the display data below goes to the page.
export const load = () => {
	const { sources, issues, shown } = checkSupplications();
	const broken = [...issues.entries()].filter(([, list]) => list.length > 0);
	if (broken.length)
		error(
			500,
			`Bacaan doa tidak cocok dengan sumbernya: ${broken.map(([, l]) => l[0]).join('; ')}`
		);

	const readings = shown.map((entry) => {
		const dalil = entry.dalil.map((d) => {
			if (d.kind === 'quran')
				return {
					kind: 'quran' as const,
					key: dalilLocator(d),
					label: quranReferenceLabel(d),
					href: quranReferenceHref(d.surah),
					role: d.role,
					grades: [] as { name: string; grade: string }[],
					gradeKnown: true
				};
			const grades = [...sourceGrades(findHadith(sources, d.book, d.number))];
			return {
				kind: 'hadith' as const,
				key: dalilLocator(d),
				label: hadithLabel(d.book, d.number),
				href: hadithHref(d.book, d.number),
				role: d.role,
				grades,
				gradeKnown: grades.length > 0
			};
		});
		return {
			id: entry.id,
			group: entry.group,
			alsoIn: entry.alsoIn ?? [],
			display: entry.display ?? 'teks',
			occasion: entry.occasion,
			title: entry.title,
			arabic: entry.arabic,
			translation: entry.translation,
			note: entry.note,
			ustadz: entry.ustadz,
			ustadzRefs: (entry.ustadzRefs ?? []).map((ref) => ({
				label: hadithLabel(ref.book, ref.number),
				href: hadithHref(ref.book, ref.number),
				grades: [...sourceGrades(findHadith(sources, ref.book, ref.number))]
			})),
			dalil,
			words: entry.words.map((word) => ({
				...word,
				rootHref:
					word.rootFamilySlug && rootFamilyBySlug(word.rootFamilySlug)
						? resolve(`akar/${word.rootFamilySlug}/`)
						: undefined
			}))
		};
	});

	// Hadiths whose source records no grade: listed for the ustadz, never given a grade here.
	const ungraded = readings.flatMap((r) =>
		r.dalil
			.filter((d) => d.kind === 'hadith' && !d.gradeKnown)
			.map((d) => ({ id: r.id, title: r.title, label: d.label }))
	);
	const ustadzPoints = readings.flatMap((r) =>
		r.ustadz ? [{ id: r.id, title: r.title, point: r.ustadz, refs: r.ustadzRefs }] : []
	);
	return {
		groups: GROUPS.map((id) => ({
			id,
			label: SUPPLICATION_GROUP_LABELS[id],
			readings: readings.filter((r) => r.group === id)
		})),
		ungraded,
		ustadzPoints,
		pending: [...pendingRoots(supplications).entries()].map(([root, uses]) => ({ root, uses }))
	};
};
