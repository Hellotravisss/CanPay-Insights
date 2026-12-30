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
 */
import { readFileSync } from 'node:fs';
import { takeHomeTables } from '../lib/takeHomeRanking';
import { BRACKETS, DEFAULT_BRACKET, PLACES, PROVINCES } from '../lib/usageRanking';
import { calendarCard, payDays, placeLabelFor, versusCard, type CardLang, type PayCard } from '../lib/payCalendar';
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
if (bad.length) { console.error(`PAY CARDS AUDIT FAIL: ${bad.length}\n  ` + [...new Set(bad)].slice(0, 12).join('\n  ')); process.exit(1); }
console.log(`PAY CARDS AUDIT PASS: ${cards} cards, dates match the take-home tables, no pay on own-range cards, no web address.`);
