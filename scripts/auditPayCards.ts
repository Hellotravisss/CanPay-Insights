/**
 * audit:paycards: the pictures people save from the rankings page.
 *
 *  1. The date is right: the first N days cost no more than the year's deductions and N + 1 days cost more.
 *  2. A card for someone's own pay range prints no amount of money and no range, in the picture or the caption.
 *  3. No card carries a web address, and none has an em or en dash.
 *  4. Every pair fits the March 1 to April 4 page the comparison draws.
 *  5. Chinese next to Latin letters has a space in the headline and the caption.
 *  6. The Chinese font subset holds every character used, and every listed city has a Chinese name
 *     (a data refresh can add one: add it to CITY_ZH, then python3 scripts/buildCardFont.py).
 *  7. Canada, every metropolitan area and every province match the CRA's own CSV, and every postal prefix leads to one.
 *  8. The rank never flatters: a "top N%" is never smaller than the true share, a "higher than N%" never larger.
 */
import { readFileSync } from 'node:fs';
import { takeHomeTables } from '../lib/takeHomeRanking';
import { BRACKETS, DEFAULT_BRACKET, PLACES, PROVINCES } from '../lib/usageRanking';
import table from '../public/data/income-rank.json';
import { nationalIncome } from '../lib/nationalIncome';
import { rankIncome, shareBelow, type AreaIncome, type Standing } from '../lib/incomePlace';
import { calendarCard, payDays, placeLabelFor, rankCard, versusCard, type CardLang, type PayCard } from '../lib/payCalendar';
import { fitsSpring } from '../lib/payCardCanvas';

const bad: string[] = [];
const tables = takeHomeTables();
const have = new Set(readFileSync(new URL('./cardFontChars.txt', import.meta.url), 'utf8'));
let cards = 0;

function check(card: PayCard, own: boolean) {
  cards++;
  const words = JSON.stringify(card);
  if (/https?:|canpayinsights\.ca|www\./.test(words)) bad.push(`${card.file}: web address`);
  if (/[\u2013\u2014]/.test(words)) bad.push(`${card.file}: dash`);
  if (card.lang === 'zh' && /[\u4e00-\u9fff][A-Za-z]/.test([card.pre, card.caption].flat().join('\n'))) bad.push(`${card.file}: no space between Chinese and Latin letters`);
  if (own && /[$]|\d{2,3}k|\d,\d{3}|\d 万/i.test(words)) bad.push(`${card.file}: shows pay on an own-range card`);
  if (card.lang === 'zh') for (const ch of words) if (/[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]/.test(ch) && !have.has(ch)) bad.push(`${card.file}: font lacks ${ch}`);
}

for (const b of BRACKETS) {
  const t = tables[b];
  for (const p of PROVINCES) {
    const d = payDays(t, p.code);
    const cut = t.salary - d.net, perDay = t.salary / 365;
    if (d.days * perDay > cut || (d.days + 1) * perDay <= cut) bad.push(`${b} ${p.code}: ${d.days} days does not match ${cut}`);
    if (Date.UTC(2026, d.month, d.day) - Date.UTC(2026, 0, 1) !== d.days * 864e5) bad.push(`${b} ${p.code}: wrong date`);
  }
}
for (const lang of ['en', 'zh'] as CardLang[]) {
  for (const p of PLACES) {
    if (lang === 'zh' && p.cityLabel && !/[\u4e00-\u9fff]/.test(placeLabelFor(p, 'zh'))) bad.push(`${p.name}: no Chinese name`);
    for (const b of BRACKETS) check(calendarCard(tables[b], p, lang, true), true);
    check(calendarCard(tables[DEFAULT_BRACKET], p, lang, false), false);
    for (const q of PLACES) {
      if (q.code === p.code) continue;
      const v = versusCard(tables[DEFAULT_BRACKET], p, q, lang);
      if (!fitsSpring(v.early.days) || !fitsSpring(v.late.days)) bad.push(`${v.file}: outside the March page`);
      if (v.diff !== v.late.days - v.early.days || v.diff < 0) bad.push(`${v.file}: wrong gap`);
      check(v, false);
    }
  }
}
const national = nationalIncome();
const areas = Object.entries(table.areas).map(([key, v]) => [key, { key, ...v }] as [string, AreaIncome]);
// The published file, added up by area code: an area that crosses a border is listed once per province.
const PRUID: Record<string, string> = { '10': 'NL', '11': 'PE', '12': 'NS', '13': 'NB', '24': 'QC', '35': 'ON', '46': 'MB', '47': 'SK', '48': 'AB', '59': 'BC', '60': 'YT', '61': 'NT', '62': 'NU' };
const published: Record<string, number[]> = {};
for (const line of readFileSync(new URL('./data/cra-itsa-table1.csv', import.meta.url), 'utf8').split('\n')) {
  const m = line.match(/^(\d\d),(\d*),"[^"]*","([^"]*)",(\d+),[^,]+,([\d,]+)$/);
  if (!m) continue;
  const key = m[1] === '99' ? 'CA' : m[2] || (m[3].startsWith('PROVINCE GRAND') ? PRUID[m[1]] : '');
  if (key) published[key] = [Number(m[4]), ...m[5].split(',').map(Number)].map((v, i) => v + (published[key]?.[i] ?? 0));
}
const ours = { CA: national, ...Object.fromEntries(areas) } as Record<string, { n: number; c: number[] }>;
if (Object.keys(published).length !== 166) bad.push(`CRA file: read ${Object.keys(published).length} areas, expected 166`);
for (const k of new Set([...Object.keys(ours), ...Object.keys(published)])) if (!ours[k] || String([ours[k].n, ...ours[k].c]) !== String(published[k])) bad.push(`${k}: differs from the CRA file`);
for (const [fsa, key] of Object.entries(table.fsa)) if (!(key in table.areas)) bad.push(`${fsa}: no area ${key}`);
for (const [fsa, key] of Object.entries({ V6X: '933', V5H: '933', M5V: '535', L5B: '535', T2P: '825', H2X: '462', K1P: '505', J8X: '505', B3H: '205', R3C: '602', V0N: 'BC', X0A: 'NU' })) if ((table.fsa as Record<string, string>)[fsa] !== key) bad.push(`${fsa}: should be ${key}`);
const honest = (s: Standing, below: number) =>
  s.kind === 'top' ? s.pct >= 100 * (1 - below) - 1e-6 && s.pct <= 50 : s.pct <= 100 * below + 1e-6;
let last = -1;
for (const income of [1000, 9000, 25000, 38000, 41000, 45000, 60000, 75000, 100000, 149999, 200000, 250000, 900000]) {
  const all = shareBelow(national, national.brackets, income)!;
  if (all < last) bad.push(`$${income}: a higher income ranks lower`);
  last = all;
  for (const [fsa, rec] of [[null, null], ...areas] as [string | null, AreaIncome | null][]) {
    const r = rankIncome(national, income, fsa, rec)!;
    const near = rec ? shareBelow(rec, national.brackets, income) : null;
    if (!honest(r.national, all) || (r.local && !honest(r.local, near!))) bad.push(`$${income} ${fsa}: rank flatters`);
    for (const lang of ['en', 'zh'] as CardLang[]) {
      check(rankCard(r, lang), true);
      if (!fsa) check(rankCard(r, lang, income), false);
    }
  }
}
if (bad.length) { console.error(`PAY CARDS AUDIT FAIL: ${bad.length}\n  ` + [...new Set(bad)].slice(0, 12).join('\n  ')); process.exit(1); }
console.log(`PAY CARDS AUDIT PASS: ${cards} cards, dates match the take-home tables, ranks never flatter, no pay on own-range cards, no web address.`);
