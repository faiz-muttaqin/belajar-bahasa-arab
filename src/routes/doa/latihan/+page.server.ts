import { doaPractice } from '#lib/content/doa-practice.js';

// Keep the readings in the build process. The page receives only the questions.
export const load = () => ({ questions: doaPractice() });
