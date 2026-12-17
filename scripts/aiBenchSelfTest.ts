/**
 * Self-test for lib/aiBench.ts. Run: npx tsx scripts/aiBenchSelfTest.ts
 * Uses node:assert only (the repo has no test framework).
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  median,
  rankEntries,
  scoreEntry,
  scoreQuestion,
  validateRound,
  within,
  type Entry,
  type Question,
  type Run,
} from '../lib/aiBench';

let checks = 0;
const check = (name: string, fn: () => void) => {
  try {
    fn();
    checks++;
  } catch (e) {
    console.error(`FAIL: ${name}`);
    throw e;
  }
};

const q = (id: number, key: number, province = 'Alberta'): Question => ({ id, province, annualSalary: 50000, kind: 'plain', text: `q${id}`, key });
const entry = (assistant: string, answers: Record<string, Run[]>, mode: Entry['mode'] = 'strong'): Entry => ({
  assistant, model: `${assistant}-model`, mode, access: 'test', testedOn: '2026-12-01', answers,
});

// median
check('median of three', () => assert.equal(median([31891, 31891, 31880]), 31891));
check('median of three unsorted', () => assert.equal(median([3, 1, 2]), 2));
check('median of two is the mean', () => assert.equal(median([100, 110]), 105));
check('median of none is NaN', () => assert.ok(Number.isNaN(median([]))));
check('median with Infinity', () => assert.equal(median([0, 20, Infinity]), 20));

// question scoring
check('median of three runs scored', () => {
  const s = scoreQuestion(q(1, 31891), [31891, 31891, 31880]);
  assert.equal(s.answer, 31891);
  assert.equal(s.miss, 0);
  assert.equal(s.spread, 11);
  assert.equal(s.agreed, false);
});
check('missing run counts as a refused run', () => {
  const s = scoreQuestion(q(1, 100), [100, 110]);
  assert.equal(s.refusedRuns, 1);
  assert.equal(s.refused, false);
  assert.equal(s.answer, 105);
  assert.equal(s.agreed, false, 'a refused run breaks agreement');
  assert.equal(s.runs.length, 3);
});
check('null run counts as a refused run', () => {
  const s = scoreQuestion(q(1, 100), [100, null, 100]);
  assert.equal(s.refusedRuns, 1);
  assert.equal(s.answer, 100);
});
check('all runs null is a refusal', () => {
  const s = scoreQuestion(q(1, 100), [null, null, null]);
  assert.equal(s.refused, true);
  assert.equal(s.answer, null);
  assert.equal(s.miss, Infinity);
  assert.equal(within(s.miss, 100), false);
});
check('question absent from answers is a refusal', () => {
  const s = scoreQuestion(q(1, 100), undefined);
  assert.equal(s.refused, true);
  assert.equal(s.refusedRuns, 3);
});
check('agreement at spread 10, not at 11', () => {
  assert.equal(scoreQuestion(q(1, 0), [0, 5, 10]).agreed, true);
  assert.equal(scoreQuestion(q(1, 0), [0, 5, 11]).agreed, false);
});

// thresholds
check('within 10 is inclusive', () => {
  assert.equal(within(10, 10), true);
  assert.equal(within(11, 10), false);
});
check('within 100 is inclusive', () => {
  assert.equal(within(100, 100), true);
  assert.equal(within(101, 100), false);
});

// entry scoring
const questions = [q(1, 1000, 'Alberta'), q(2, 1000, 'Ontario'), q(3, 1000, 'Ontario'), q(4, 1000, 'Quebec')];
check('entry thresholds, refusal, worst miss', () => {
  const s = scoreEntry(entry('A', { '1': [1010, 1010, 1010], '2': [1011, 1011, 1011], '3': [1100, 1100, 1100], '4': [null, null, null] }), questions);
  assert.equal(s.total, 4);
  assert.equal(s.within10.count, 1);
  assert.equal(s.within100.count, 3);
  assert.equal(s.within10.share, 0.25);
  assert.equal(s.refusals.length, 1);
  assert.equal(s.refusals[0]?.question.id, 4);
  assert.equal(s.worstMiss?.miss, 100, 'refusal is not the worst miss');
  assert.equal(s.worstMiss?.question.id, 3);
  assert.equal(s.medianMiss, (11 + 100) / 2);
  assert.equal(s.agreement.count, 3);
  assert.equal(s.refusedRuns, 3);
});
check('missing run in an entry', () => {
  const s = scoreEntry(entry('A', { '1': [1000, 1000], '2': [1000, 1000, 1000], '3': [1000, 1000, 1000], '4': [1000, 1000, 1000] }), questions);
  assert.equal(s.within10.count, 4);
  assert.equal(s.agreement.count, 3);
  assert.equal(s.refusedRuns, 1);
  assert.equal(s.refusals.length, 0);
});
check('no composite score field', () => {
  const s = scoreEntry(entry('A', {}), questions);
  for (const k of Object.keys(s)) assert.ok(!/score|composite|accuracy/i.test(k), `unexpected field ${k}`);
});

// ranking and ties
check('ties share a rank, next rank is skipped', () => {
  const all = (v: number): Record<string, Run[]> => ({ '1': [v, v, v], '2': [v, v, v], '3': [1500, 1500, 1500], '4': [1500, 1500, 1500] });
  const a = scoreEntry(entry('A', all(1000)), questions);
  const b = scoreEntry(entry('B', all(1005)), questions);
  const c = scoreEntry(entry('C', { '1': [1000, 1000, 1000] }), questions);
  const r = rankEntries([c, b, a]);
  assert.deepEqual(r.map((x) => x.rank), [1, 1, 3]);
  assert.equal(r[2]?.entry.assistant, 'C');
  assert.equal(r[0]?.entry.assistant, 'A', 'tie order falls back to median miss');
});
check('rank with a single entry', () => {
  const r = rankEntries([scoreEntry(entry('A', {}), questions)]);
  assert.equal(r[0]?.rank, 1);
});

// sample file validates and scores
check('sample.json validates', () => {
  const raw = JSON.parse(readFileSync(path.join(process.cwd(), 'data', 'ai-bench', 'sample.json'), 'utf8')) as unknown;
  const round = validateRound(raw, 'sample.json');
  assert.equal(round.sample, true);
  assert.equal(round.questions.length, 6);
  assert.equal(round.entries.length, 4);
  const ranked = rankEntries(round.entries.map((e) => scoreEntry(e, round.questions)));
  assert.equal(ranked.length, 4);
});
check('validateRound rejects unknown question id', () => {
  assert.throws(() =>
    validateRound({
      round: 1, rulesYear: 2026, publishedOn: '2026-12-29', prompt: 'p',
      answerKey: { source: 's', engineAudit: { rows: 1, passedOn: '2026-12-17' } },
      questions: [{ id: 1, province: 'Alberta', annualSalary: 1, kind: 'plain', text: 't', key: 1 }],
      entries: [{ assistant: 'A', model: 'm', mode: 'strong', access: 'a', testedOn: 'd', answers: { '9': [1] } }],
    }),
  );
});

console.log(`aiBench self-test: ${checks} checks passed`);
