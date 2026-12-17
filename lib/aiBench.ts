/**
 * AI payroll accuracy leaderboard: types and pure scoring.
 *
 * No I/O here: everything takes data in and returns data out, so
 * scripts/aiBenchSelfTest.ts can check it without a file system or a browser.
 * There is deliberately no composite score: every figure keeps its threshold.
 */

export const RUNS_PER_QUESTION = 3;
/** "right to the pay-cheque level" */
export const WITHIN_TIGHT = 10;
export const WITHIN_LOOSE = 100;
/** runs agree when their spread (max minus min) is at most this */
export const AGREEMENT_SPREAD = 10;

export const KINDS = ['plain', 'rrsp5', 'spouse0'] as const;
export type Kind = (typeof KINDS)[number];
export const MODES = ['strong', 'default'] as const;
export type Mode = (typeof MODES)[number];

/** one run's answer; null (or a missing slot) is a refusal */
export type Run = number | null;

export interface Question {
  id: number;
  province: string;
  annualSalary: number;
  kind: Kind;
  text: string;
  key: number;
}

export interface Entry {
  assistant: string;
  model: string;
  mode: Mode;
  /** true when the run had web search switched on (round 2) */
  web?: boolean;
  access: string;
  testedOn: string;
  answers: Record<string, Run[]>;
}

export interface SystematicMiss {
  title: string;
  detail: string;
  source: { label: string; url: string };
}

export interface Note {
  date: string;
  text: string;
}

export interface Round {
  sample?: boolean;
  round: number;
  rulesYear: number;
  publishedOn: string;
  answerKey: { source: string; engineAudit: { rows: number; passedOn: string } };
  prompt: string;
  runsPerQuestion?: number;
  questions: Question[];
  entries: Entry[];
  systematicMisses: SystematicMiss[];
  notes: Note[];
}

export interface QuestionScore {
  question: Question;
  /** the runs, padded with null up to the expected number of runs */
  runs: Run[];
  numeric: number[];
  refusedRuns: number;
  /** no numeric run at all */
  refused: boolean;
  /** median of the numeric runs, null when refused */
  answer: number | null;
  /** |answer - key|, Infinity when refused (a miss larger than any threshold) */
  miss: number;
  /** max minus min of the numeric runs, null when refused */
  spread: number | null;
  /** every expected run answered and spread <= AGREEMENT_SPREAD */
  agreed: boolean;
}

export interface Tally {
  count: number;
  share: number;
}

export interface EntryScore {
  entry: Entry;
  label: string;
  total: number;
  within10: Tally;
  within100: Tally;
  agreement: Tally;
  /** median of every question's miss, refusals counted as Infinity */
  medianMiss: number;
  /** largest miss among answered questions; refusals are listed separately */
  worstMiss: { miss: number; question: Question } | null;
  refusals: QuestionScore[];
  refusedRuns: number;
  perQuestion: QuestionScore[];
}

export type RankedScore = EntryScore & { rank: number };

export function numericRuns(runs: readonly Run[] | undefined): number[] {
  return (runs ?? []).filter((x): x is number => typeof x === 'number' && Number.isFinite(x));
}

/** median; the mean of the two middle values for an even count; NaN when empty */
export function median(xs: readonly number[]): number {
  if (xs.length === 0) return NaN;
  const s = [...xs].sort((a, b) => (a === b ? 0 : a < b ? -1 : 1));
  const mid = Math.floor(s.length / 2);
  const hi = s[mid] ?? NaN;
  if (s.length % 2 === 1) return hi;
  const lo = s[mid - 1] ?? NaN;
  return (lo + hi) / 2;
}

export function within(miss: number, limit: number): boolean {
  return Number.isFinite(miss) && miss <= limit;
}

export function tally(count: number, total: number): Tally {
  return { count, share: total > 0 ? count / total : 0 };
}

export function entryLabel(e: Pick<Entry, 'assistant' | 'mode' | 'web'>): string {
  const mode = e.mode === 'strong' ? 'strongest mode' : 'default mode';
  return `${e.assistant} (${mode}${e.web ? ' with web' : ''})`;
}

export function scoreQuestion(question: Question, runs: readonly Run[] | undefined, expectedRuns = RUNS_PER_QUESTION): QuestionScore {
  const given: Run[] = [...(runs ?? [])];
  while (given.length < expectedRuns) given.push(null);
  const numeric = numericRuns(given);
  const refusedRuns = given.length - numeric.length;
  const refused = numeric.length === 0;
  const answer = refused ? null : median(numeric);
  const miss = answer === null ? Infinity : Math.abs(answer - question.key);
  const spread = numeric.length ? Math.max(...numeric) - Math.min(...numeric) : null;
  const agreed = refusedRuns === 0 && spread !== null && spread <= AGREEMENT_SPREAD;
  return { question, runs: given, numeric, refusedRuns, refused, answer, miss, spread, agreed };
}

export function scoreEntry(entry: Entry, questions: readonly Question[], expectedRuns = RUNS_PER_QUESTION): EntryScore {
  const perQuestion = questions.map((q) => {
    const runs: Run[] | undefined = entry.answers[String(q.id)];
    return scoreQuestion(q, runs, expectedRuns);
  });
  const total = perQuestion.length;
  let worstMiss: EntryScore['worstMiss'] = null;
  for (const s of perQuestion) {
    if (s.refused) continue;
    if (worstMiss === null || s.miss > worstMiss.miss) worstMiss = { miss: s.miss, question: s.question };
  }
  return {
    entry,
    label: entryLabel(entry),
    total,
    within10: tally(perQuestion.filter((s) => within(s.miss, WITHIN_TIGHT)).length, total),
    within100: tally(perQuestion.filter((s) => within(s.miss, WITHIN_LOOSE)).length, total),
    agreement: tally(perQuestion.filter((s) => s.agreed).length, total),
    medianMiss: median(perQuestion.map((s) => s.miss)),
    worstMiss,
    refusals: perQuestion.filter((s) => s.refused),
    refusedRuns: perQuestion.reduce((a, s) => a + s.refusedRuns, 0),
    perQuestion,
  };
}

const cmp = (a: number, b: number) => (a === b ? 0 : a < b ? -1 : 1);

/**
 * Ranked by share within $10 (the main ranking). Entries with the same share
 * share a rank (1, 1, 3). Order inside a tie: within $100, then median miss,
 * then label, so the display is stable; the rank itself ignores those.
 */
export function rankEntries(scores: readonly EntryScore[]): RankedScore[] {
  const sorted = [...scores].sort(
    (a, b) =>
      cmp(b.within10.share, a.within10.share) ||
      cmp(b.within100.share, a.within100.share) ||
      cmp(Number.isNaN(a.medianMiss) ? Infinity : a.medianMiss, Number.isNaN(b.medianMiss) ? Infinity : b.medianMiss) ||
      a.label.localeCompare(b.label),
  );
  const out: RankedScore[] = [];
  sorted.forEach((s, i) => {
    const prev = out[i - 1];
    const rank = prev && prev.within10.share === s.within10.share ? prev.rank : i + 1;
    out.push({ ...s, rank });
  });
  return out;
}

export function provinceMedians(score: EntryScore): { province: string; n: number; medianMiss: number }[] {
  const by = new Map<string, number[]>();
  for (const s of score.perQuestion) {
    const list = by.get(s.question.province) ?? [];
    list.push(s.miss);
    by.set(s.question.province, list);
  }
  return [...by.entries()]
    .map(([province, misses]) => ({ province, n: misses.length, medianMiss: median(misses) }))
    .sort((a, b) => a.province.localeCompare(b.province));
}

/* ---------- runtime validation of a round file (pure: takes parsed JSON) ---------- */

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

export function validateRound(x: unknown, file = 'round'): Round {
  const fail = (msg: string): never => {
    throw new Error(`ai-bench ${file}: ${msg}`);
  };
  const str = (o: Record<string, unknown>, k: string, where: string): string => {
    const v = o[k];
    return typeof v === 'string' && v.length > 0 ? v : fail(`${where}.${k} must be a non-empty string`);
  };
  const num = (o: Record<string, unknown>, k: string, where: string): number => {
    const v = o[k];
    return typeof v === 'number' && Number.isFinite(v) ? v : fail(`${where}.${k} must be a number`);
  };
  if (!isRecord(x)) return fail('not an object');

  const ak = x.answerKey;
  if (!isRecord(ak)) return fail('answerKey missing');
  const audit = ak.engineAudit;
  if (!isRecord(audit)) return fail('answerKey.engineAudit missing');

  if (!Array.isArray(x.questions) || x.questions.length === 0) return fail('questions must be a non-empty array');
  const ids = new Set<number>();
  const questions: Question[] = x.questions.map((q, i) => {
    const w = `questions[${i}]`;
    if (!isRecord(q)) return fail(`${w} not an object`);
    const id = num(q, 'id', w);
    if (!Number.isInteger(id) || ids.has(id)) fail(`${w}.id must be a unique integer`);
    ids.add(id);
    const kind = q.kind;
    if (typeof kind !== 'string' || !(KINDS as readonly string[]).includes(kind)) fail(`${w}.kind must be one of ${KINDS.join(', ')}`);
    return { id, province: str(q, 'province', w), annualSalary: num(q, 'annualSalary', w), kind: kind as Kind, text: str(q, 'text', w), key: num(q, 'key', w) };
  });

  if (!Array.isArray(x.entries)) return fail('entries must be an array');
  const entries: Entry[] = x.entries.map((e, i) => {
    const w = `entries[${i}]`;
    if (!isRecord(e)) return fail(`${w} not an object`);
    const mode = e.mode;
    if (typeof mode !== 'string' || !(MODES as readonly string[]).includes(mode)) fail(`${w}.mode must be one of ${MODES.join(', ')}`);
    if (e.web !== undefined && typeof e.web !== 'boolean') fail(`${w}.web must be a boolean`);
    if (!isRecord(e.answers)) return fail(`${w}.answers must be an object`);
    const answers: Record<string, Run[]> = {};
    for (const [k, v] of Object.entries(e.answers)) {
      if (!ids.has(Number(k))) fail(`${w}.answers has unknown question id ${k}`);
      if (!Array.isArray(v)) return fail(`${w}.answers.${k} must be an array`);
      answers[k] = v.map((r) => (r === null || (typeof r === 'number' && Number.isFinite(r)) ? r : fail(`${w}.answers.${k} holds a value that is not a number or null`)));
    }
    return {
      assistant: str(e, 'assistant', w), model: str(e, 'model', w), mode: mode as Mode,
      ...(typeof e.web === 'boolean' ? { web: e.web } : {}),
      access: str(e, 'access', w), testedOn: str(e, 'testedOn', w), answers,
    };
  });

  const misses = x.systematicMisses ?? [];
  if (!Array.isArray(misses)) return fail('systematicMisses must be an array');
  const systematicMisses: SystematicMiss[] = misses.map((m, i) => {
    const w = `systematicMisses[${i}]`;
    if (!isRecord(m) || !isRecord(m.source)) return fail(`${w} needs title, detail and source`);
    return { title: str(m, 'title', w), detail: str(m, 'detail', w), source: { label: str(m.source, 'label', `${w}.source`), url: str(m.source, 'url', `${w}.source`) } };
  });

  const rawNotes = x.notes ?? [];
  if (!Array.isArray(rawNotes)) return fail('notes must be an array');
  const notes: Note[] = rawNotes.map((n, i) => {
    if (!isRecord(n)) return fail(`notes[${i}] not an object`);
    return { date: str(n, 'date', `notes[${i}]`), text: str(n, 'text', `notes[${i}]`) };
  });

  const runs = x.runsPerQuestion;
  if (runs !== undefined && (typeof runs !== 'number' || !Number.isInteger(runs) || runs < 1)) fail('runsPerQuestion must be a positive integer');

  return {
    ...(x.sample === true ? { sample: true } : {}),
    round: num(x, 'round', 'round'),
    rulesYear: num(x, 'rulesYear', 'round'),
    publishedOn: str(x, 'publishedOn', 'round'),
    answerKey: { source: str(ak, 'source', 'answerKey'), engineAudit: { rows: num(audit, 'rows', 'engineAudit'), passedOn: str(audit, 'passedOn', 'engineAudit') } },
    prompt: str(x, 'prompt', 'round'),
    ...(typeof runs === 'number' ? { runsPerQuestion: runs } : {}),
    questions,
    entries,
    systematicMisses,
    notes,
  };
}
