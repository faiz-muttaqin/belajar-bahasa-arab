/**
 * KA-02: reads the wikitext of a Wiktionary `Appendix:Arabic roots/…` page into draft material.
 *
 * Wiktionary text is CC BY-SA 4.0; the raw wikitext is kept with attribution in
 * `data/third-party/wiktionary-roots/`. This parser only structures it. It does not translate,
 * and it never decides the kind of a word: every draft carries the classifier's candidates.
 */
import { classifyLemma, type LemmaClass, type PatternClass } from './classify.js';

export type DraftVerbForm = {
	/** 'I', 'I2', 'II' … as written in the template (a digit suffix marks a second sense). */
	key: string;
	form: number;
	gloss?: string;
	/** Overrides written in the template, vocalised. */
	explicit: { vn: string[]; ap: string[]; pp: string[] };
	/** Glosses given for the verbal noun, participles. */
	vnGloss?: string;
	apGloss?: string;
	ppGloss?: string;
	/** The template says this participle does not exist (`-`) or is regular (`+`). */
	apPresence?: 'absent' | 'regular';
	ppPresence?: 'absent' | 'regular';
};

export type DraftTerm = {
	lemma: string;
	gloss?: string;
	gender?: string;
	/** Number of leading `*` on the line: 1 is a main term, 2 or more a term derived from it. */
	depth: number;
	/** True for a term the line introduces with the word “plural”. */
	plural: boolean;
};

export type DraftReference = { name: string; params: Record<string, string> };

export type ParsedRootPage = {
	/** Core-meaning lines of the “Root” section, with Wiktionary markup removed. */
	core: string[];
	verbForms: DraftVerbForm[];
	terms: DraftTerm[];
	references: DraftReference[];
};

const ROMAN: Record<string, number> = {
	I: 1,
	II: 2,
	III: 3,
	IV: 4,
	V: 5,
	VI: 6,
	VII: 7,
	VIII: 8,
	IX: 9,
	X: 10
};

/** Splits on `|` outside `[[ ]]` and `{{ }}`. */
export function splitArgs(text: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let current = '';
	for (let i = 0; i < text.length; i++) {
		const two = text.slice(i, i + 2);
		if (two === '{{' || two === '[[') {
			depth++;
			current += two;
			i++;
		} else if (two === '}}' || two === ']]') {
			depth--;
			current += two;
			i++;
		} else if (text[i] === '|' && depth === 0) {
			parts.push(current);
			current = '';
		} else {
			current += text[i];
		}
	}
	parts.push(current);
	return parts;
}

/** Plain text of a wikitext fragment: links, qualifiers and label templates are flattened. */
export function plainText(wikitext: string): string {
	let out = wikitext;
	for (let pass = 0; pass < 4; pass++) {
		out = out
			.replace(/\[\[(?:[^[\]|]*\|)?([^[\]|]*)\]\]/gu, '$1')
			.replace(/\{\{(?:n-g|ng|non-gloss|gloss|gl)\|([^{}|]*)(?:\|[^{}]*)?\}\}/gu, '$1')
			.replace(/\{\{(?:l|m|m\+|l-self|w|cog)\|[a-z-]+\|([^{}|]*)(?:\|[^{}]*)?\}\}/gu, '$1')
			.replace(/\{\{(?:qualifier|q|i|lb)\|([^{}]*)\}\}/gu, (_m, args: string) => {
				const items = splitArgs(args).filter(
					(item) => !/^(ar|en)$/u.test(item) && !item.includes('=')
				);
				return `(${items.join(', ')})`;
			})
			.replace(/\{\{[^{}]*\}\}/gu, '');
	}
	return out
		.replace(/'''?/gu, '')
		.replace(/<[^>]+>/gu, '')
		.replace(/\s+/gu, ' ')
		.trim();
}

function templateBody(wikitext: string, name: string): string | undefined {
	const found = new RegExp(`\\{\\{${name}(?=[|\\s])`, 'u').exec(wikitext);
	if (!found) return undefined;
	const start = found.index;
	let depth = 0;
	for (let i = start; i < wikitext.length; i++) {
		const two = wikitext.slice(i, i + 2);
		if (two === '{{') {
			depth++;
			i++;
		} else if (two === '}}') {
			depth--;
			i++;
			if (depth === 0) return wikitext.slice(start + name.length + 2, i - 1);
		}
	}
	return undefined;
}

function glossOf(value: string | undefined): string | undefined {
	const text = value ? plainText(value) : '';
	return text && text !== '+' && text !== '-' ? text : undefined;
}

function heads(value: string | undefined): string[] {
	if (!value) return [];
	return value
		.split(/[,،]/u)
		.map((item) => item.trim())
		.filter(Boolean);
}

export function parseVerbForms(wikitext: string): DraftVerbForm[] {
	const body = templateBody(wikitext, 'ar-verb forms');
	if (body === undefined) return [];
	const named = new Map<string, string>();
	for (const arg of splitArgs(body).slice(1)) {
		const eq = arg.indexOf('=');
		if (eq === -1) continue;
		named.set(arg.slice(0, eq).trim(), arg.slice(eq + 1).trim());
	}
	const keys = new Set<string>();
	for (const key of named.keys()) {
		const [stem] = key.split('-');
		if (stem && /^(?:X|IX|IV|V?I{0,3})\d*$/u.test(stem) && ROMAN[stem.replace(/\d+$/u, '')])
			keys.add(stem);
	}
	return [...keys]
		.map((key) => {
			const presence = (value: string | undefined) =>
				value === '-' ? ('absent' as const) : value === '+' ? ('regular' as const) : undefined;
			const ap = named.get(`${key}-ap`);
			const pp = named.get(`${key}-pp`);
			return {
				key,
				form: ROMAN[key.replace(/\d+$/u, '')] as number,
				gloss: glossOf(named.get(key)),
				explicit: {
					vn: heads(named.get(`${key}-vn-head`)),
					ap: presence(ap) ? [] : heads(named.get(`${key}-ap-head`)),
					pp: presence(pp) ? [] : heads(named.get(`${key}-pp-head`))
				},
				vnGloss: glossOf(named.get(`${key}-vn`)),
				apGloss: glossOf(presence(ap) ? undefined : ap),
				ppGloss: glossOf(presence(pp) ? undefined : pp),
				apPresence: presence(ap),
				ppPresence: presence(pp)
			};
		})
		.sort((a, b) => a.form - b.form || a.key.localeCompare(b.key));
}

export function parseTerms(wikitext: string): DraftTerm[] {
	const terms: DraftTerm[] = [];
	for (const line of wikitext.split('\n')) {
		const marker = /^(\*+)\s*(.*)$/u.exec(line);
		if (!marker || !line.includes('{{l|ar|')) continue;
		const depth = (marker[1] as string).length;
		let plural = false;
		let first = true;
		let cursor = 0;
		const rest = marker[2] as string;
		for (const match of rest.matchAll(/\{\{l\|ar\|((?:[^{}]|\{\{[^{}]*\}\})*)\}\}/gu)) {
			const before = rest.slice(cursor, match.index);
			if (/plural/iu.test(before)) plural = true;
			else if (!first && /[;]/u.test(before)) plural = false;
			cursor = (match.index ?? 0) + match[0].length;
			const [lemma, ...args] = splitArgs(match[1] as string);
			const params = new Map<string, string>();
			for (const arg of args) {
				const eq = arg.indexOf('=');
				if (eq > 0) params.set(arg.slice(0, eq).trim(), arg.slice(eq + 1).trim());
			}
			if (!lemma?.trim()) continue;
			terms.push({
				lemma: lemma.trim(),
				gloss: params.has('t') ? plainText(params.get('t') as string) : undefined,
				gender: params.get('g'),
				depth,
				plural
			});
			first = false;
		}
	}
	return terms;
}

/** Terms of `{{col|ar|…|term<t:gloss><g:m>|* derived<t:…>}}` lists. */
export function parseColTerms(wikitext: string): DraftTerm[] {
	const terms: DraftTerm[] = [];
	let from = 0;
	for (;;) {
		const found = /\{\{col\|ar\|/u.exec(wikitext.slice(from));
		if (!found) break;
		const start = from + found.index;
		const body = templateBody(wikitext.slice(start), 'col') ?? '';
		from = start + 6;
		for (const arg of splitArgs(body).slice(2)) {
			if (/^[a-z]+=/u.test(arg.trim())) continue;
			const item = /^\s*(\*+)?\s*([^<]+?)\s*((?:<[^>]*(?:\{\{[^{}]*\}\}[^>]*)*>)*)\s*$/u.exec(arg);
			if (!item) continue;
			const tag = (name: string) =>
				new RegExp(`<${name}:((?:[^<>{}]|\\{\\{[^{}]*\\}\\})*)>`, 'u').exec(item[3] ?? '')?.[1];
			const gloss = tag('t');
			terms.push({
				lemma: (item[2] as string).trim(),
				gloss: gloss ? plainText(gloss) : undefined,
				gender: tag('g'),
				depth: (item[1] ?? '').length + 1,
				plural: /-p$/u.test(tag('g') ?? '') || /^مَعْلُومَات/u.test(item[2] as string)
			});
		}
	}
	return terms;
}

export function parseReferences(wikitext: string): DraftReference[] {
	const refs: DraftReference[] = [];
	for (const match of wikitext.matchAll(/\{\{R:ar:([^|}]+)((?:\|[^}]*)?)\}\}/gu)) {
		const params: Record<string, string> = {};
		for (const arg of (match[2] as string).split('|').filter(Boolean)) {
			const eq = arg.indexOf('=');
			if (eq > 0) params[arg.slice(0, eq).trim()] = arg.slice(eq + 1).trim();
		}
		refs.push({ name: (match[1] as string).trim(), params });
	}
	return refs;
}

/** The numbered lines under “Root”, before “Derived terms”. */
export function parseCore(wikitext: string): string[] {
	const start = wikitext.indexOf('{{ar-root-head}}');
	if (start === -1) return [];
	const end = wikitext.indexOf('====', start);
	return wikitext
		.slice(start, end === -1 ? undefined : end)
		.split('\n')
		.filter((line) => /^#+\s/u.test(line))
		.map((line) => plainText(line.replace(/^#+\s*/u, '')))
		.filter(Boolean);
}

export function parseRootPage(wikitext: string): ParsedRootPage {
	return {
		core: parseCore(wikitext),
		verbForms: parseVerbForms(wikitext),
		terms: [...parseTerms(wikitext), ...parseColTerms(wikitext)],
		references: parseReferences(wikitext)
	};
}

/**
 * Regular verbal noun, active and passive participle of derived forms II to X of a sound root.
 * These are the shapes Wiktionary's verb template generates; whether a word is attested is not
 * implied. Weak roots are not derived here.
 */
const REGULAR: Record<number, { vn?: string; ap: string; pp?: string }> = {
	1: { ap: 'فَاعِل', pp: 'مَفْعُول' },
	2: { vn: 'تَفْعِيل', ap: 'مُفَعِّل', pp: 'مُفَعَّل' },
	3: { vn: 'مُفَاعَلَة', ap: 'مُفَاعِل', pp: 'مُفَاعَل' },
	4: { vn: 'إِفْعَال', ap: 'مُفْعِل', pp: 'مُفْعَل' },
	5: { vn: 'تَفَعُّل', ap: 'مُتَفَعِّل', pp: 'مُتَفَعَّل' },
	6: { vn: 'تَفَاعُل', ap: 'مُتَفَاعِل', pp: 'مُتَفَاعَل' },
	7: { vn: 'اِنْفِعَال', ap: 'مُنْفَعِل', pp: 'مُنْفَعَل' },
	8: { vn: 'اِفْتِعَال', ap: 'مُفْتَعِل', pp: 'مُفْتَعَل' },
	10: { vn: 'اِسْتِفْعَال', ap: 'مُسْتَفْعِل', pp: 'مُسْتَفْعَل' }
};

export function fillPattern(pattern: string, root: string): string {
	const radicals = [...root];
	return [...pattern]
		.map((char) => {
			const index = ['ف', 'ع', 'ل'].indexOf(char);
			return index === -1 ? char : (radicals[index] as string);
		})
		.join('');
}

export type DraftBranch = {
	lemma: string;
	role: 'vn' | 'ap' | 'pp' | 'term';
	form?: number;
	gloss?: string;
	/** `explicit`: written in the template. `regular`: the template's default shape. */
	derivation: 'explicit' | 'regular' | 'listed';
	pattern?: string;
	classification: Pick<PatternClass, 'status' | 'kinds' | 'verbForm'>;
	needsReview: boolean;
	note?: string;
};

const WEAK = /[ويءأإؤئى]/u;

/** Form VIII assimilates its ت to some first radicals (اِصْطِبَار, اِزْدِهَار); not derived here. */
const assimilates = (root: string, form: number) => form === 8 && /^[صضطظزدذث]/u.test(root);

/** Draft branches for one root: the derivatives of each verb form and the listed terms. */
export function draftBranches(root: string, page: ParsedRootPage): DraftBranch[] {
	const branches: DraftBranch[] = [];
	const sound = root.length === 3 && !WEAK.test(root);
	const push = (branch: Omit<DraftBranch, 'classification' | 'needsReview' | 'pattern'>) => {
		const cls: Pick<LemmaClass, 'status' | 'kinds' | 'verbForm' | 'needsReview'> &
			Partial<Pick<LemmaClass, 'normalized'>> = sound
			? classifyLemma(branch.lemma, root)
			: { status: 'tidak-dikenal', kinds: [], needsReview: true };
		branches.push({
			...branch,
			pattern: cls.normalized || undefined,
			classification: { status: cls.status, kinds: cls.kinds, verbForm: cls.verbForm },
			needsReview: cls.needsReview,
			note: sound ? branch.note : 'akar lemah: pola dan jenis diisi manual'
		});
	};
	for (const form of page.verbForms) {
		const regular = REGULAR[form.form];
		const slots = [
			['vn', form.explicit.vn, regular?.vn, form.vnGloss, undefined],
			['ap', form.explicit.ap, regular?.ap, form.apGloss, form.apPresence],
			['pp', form.explicit.pp, regular?.pp, form.ppGloss, form.ppPresence]
		] as const;
		for (const [role, explicit, regularPattern, gloss, presence] of slots) {
			if (presence === 'absent') continue;
			if (explicit.length) {
				for (const lemma of explicit)
					push({ lemma, role, form: form.form, gloss, derivation: 'explicit' });
			} else if (
				regularPattern &&
				sound &&
				assimilates(root, form.form) === false &&
				!/\d$/u.test(form.key) &&
				(form.form !== 1 || presence === 'regular')
			) {
				push({
					lemma: fillPattern(regularPattern, root),
					role,
					form: form.form,
					gloss,
					derivation: 'regular'
				});
			}
		}
	}
	for (const term of page.terms)
		push({
			lemma: term.lemma,
			role: 'term',
			gloss: term.gloss,
			derivation: 'listed',
			note: term.plural ? 'bentuk jamak yang tercantum di Wiktionary' : undefined
		});
	return branches;
}
