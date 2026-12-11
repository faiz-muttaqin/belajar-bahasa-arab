import { LESSON_LICENSE } from '#lib/content/lessons/types.js';
import {
	TANZIL_LICENSE_URL,
	TANZIL_NOTICE,
	TANZIL_TEXT_VERSION
} from '#lib/content/quran-vocabulary.js';
import {
	quranGateLabel,
	quranencEditionNote,
	tasybihClassical,
	tasybihGlossary,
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
	tanzilNotice: TANZIL_NOTICE,
	tanzilTextVersion: TANZIL_TEXT_VERSION,
	tanzilLicenseUrl: TANZIL_LICENSE_URL,
	quranencEditionNote,
	licenseUrl: LESSON_LICENSE,
	glossary: tasybihGlossary,
	questions: tasybihQuestions,
	sources: tasybihSources
});
