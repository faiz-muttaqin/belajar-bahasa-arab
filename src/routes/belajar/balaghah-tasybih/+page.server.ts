import {
	quranGateLabel,
	quranencTranslationVersion,
	tanzilTextVersion,
	tasybihClassical,
	tasybihDefinition,
	tasybihKinds,
	tasybihQuestions,
	tasybihQuran,
	tasybihReviewNotice,
	tasybihRoleLabels,
	tasybihSentences,
	tasybihSources,
	tasybihVariantNote
} from '#lib/content/balaghah-tasybih.js';

// Halaman statis kecil: semua data dibaca saat prerender dan tidak ada server di produksi.
export const load = () => ({
	notice: tasybihReviewNotice,
	definition: tasybihDefinition,
	roles: tasybihRoleLabels,
	kinds: tasybihKinds,
	sentences: tasybihSentences,
	classical: tasybihClassical,
	variantNote: tasybihVariantNote,
	quran: tasybihQuran,
	quranGateLabel,
	tanzilTextVersion,
	quranencTranslationVersion,
	questions: tasybihQuestions,
	sources: tasybihSources
});
