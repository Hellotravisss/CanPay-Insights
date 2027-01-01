import {
  PLACES, formatMoney, provinceName,
  type Place, type ProvinceCode, type TakeHomeTable,
} from './usageRanking';
import { provinceDisplayName } from './provinceNames';
import type { MyRank, Standing } from './incomePlace';

/**
 * The 2026 pay calendar: spread a year's payroll deductions over the 365 days
 * of 2026 and they take the first N days; pay is yours from the next one.
 *
 * Calendar days on purpose, because the picture is a calendar. The calculator's
 * own line (utils/taxDays.ts) counts 260 working days, so the two numbers
 * differ; every card says "spread over 365 days".
 *
 * N is rounded down, so "the first N days went to deductions" is always true.
 * Pure data and wording: lib/payCardCanvas.ts draws it.
 */

export type CardLang = 'en' | 'zh';

export const YEAR = 2026;
export const YEAR_DAYS = 365;

export type PayDays = { days: number; month: number; day: number; net: number; salary: number };

/** Deductions as whole days of the year, and the first day after them (month is 0 to 11). */
export function payDays(table: TakeHomeTable, code: ProvinceCode): PayDays {
  const row = table.rows.find((r) => r.code === code);
  if (!row) throw new Error(`no take-home row for ${code}`);
  const days = Math.floor(((table.salary - row.net) / table.salary) * YEAR_DAYS);
  const d = new Date(Date.UTC(YEAR, 0, 1 + days));
  return { days, month: d.getUTCMonth(), day: d.getUTCDate(), net: row.net, salary: table.salary };
}

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const formatDay = (d: { month: number; day: number }, lang: CardLang): string =>
  lang === 'zh' ? `${d.month + 1} 月 ${d.day} 日` : `${MONTHS_EN[d.month]} ${d.day}`;

export const monthLabel = (m: number, lang: CardLang): string => (lang === 'zh' ? `${m + 1} 月` : MONTHS_EN[m].slice(0, 3));

/* ------------------------------------------------------------------ */
/* Names                                                               */
/* ------------------------------------------------------------------ */

/** Board cities and the ones most likely to join them; a city missing here shows its English name. */
export const CITY_ZH: Record<string, string> = {
  Toronto: '多伦多', Vancouver: '温哥华', Montreal: '蒙特利尔', Calgary: '卡尔加里', Edmonton: '埃德蒙顿', Ottawa: '渥太华',
  Winnipeg: '温尼伯', Mississauga: '密西沙加', Brampton: '宾顿', Hamilton: '哈密尔顿', London: '伦敦（安省）', Markham: '万锦',
  Richmond: '列治文', Surrey: '素里', Burnaby: '本拿比', Coquitlam: '高贵林', Victoria: '维多利亚', Halifax: '哈利法克斯',
  Regina: '里贾纳', Saskatoon: '萨斯卡通', Vaughan: '旺市', 'Richmond Hill': '列治文山', Kitchener: '基奇纳', Waterloo: '滑铁卢',
  Windsor: '温莎', Oakville: '奥克维尔', Burlington: '伯灵顿', Langley: '兰里', Abbotsford: '阿伯茨福德', Kelowna: '基洛纳',
  Laval: '拉瓦尔', Gatineau: '加蒂诺', Oshawa: '奥沙瓦', Barrie: '巴里', Guelph: '圭尔夫', Delta: '三角洲',
};

export const provinceLabelFor = (code: ProvinceCode, lang: CardLang): string =>
  lang === 'en' ? provinceName(code) : code === 'BC' ? 'BC 省' : provinceDisplayName(provinceName(code), 'zh');

export const placeLabelFor = (p: Place, lang: CardLang): string =>
  !p.cityLabel ? provinceLabelFor(p.code, lang) : lang === 'zh' ? CITY_ZH[p.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')] ?? p.name : p.name;

/** Metropolitan areas in the CRA table that are named differently from a city above, or missing there. */
const AREA_ZH: Record<string, string> = {
  '933': '大温地区', '505': '渥太华地区', '541': '滑铁卢地区', '421': '魁北克市地区', '932': '阿伯茨福德地区', '539': '尼亚加拉地区', '555': '安省伦敦地区',
  '305': '蒙克顿地区', '521': '金斯顿地区', '433': '舍布鲁克地区', '580': '萨德伯里地区', '595': '雷湾地区', '938': '纳奈莫地区', '925': '甘露市地区',
  '810': '莱斯布里奇地区', '830': '红鹿市地区', '990': '白马市地区', '995': '黄刀镇地区', '970': '乔治王子城地区', '105': '夏洛特敦地区',
};
export const areaLabel = (a: { key: string; name?: string }, lang: CardLang): string => {
  if (!a.name) return provinceLabelFor(a.key as ProvinceCode, lang);
  if (lang === 'en') return `the ${a.name} area`;
  const zh = CITY_ZH[a.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')];
  return AREA_ZH[a.key] ?? (zh ? `${zh}地区` : `${a.name} 地区`);
};

export const placeOf = (slug: string): Place | undefined => PLACES.find((p) => p.slug === slug);

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

const deductions = (codes: ProvinceCode[], lang: CardLang): string => {
  const qc = codes.includes('QC');
  const pension = !qc ? 'CPP' : codes.every((c) => c === 'QC') ? 'QPP' : lang === 'zh' ? 'QPP 或 CPP' : 'QPP or CPP';
  if (lang === 'zh') return qc ? `所得税、${pension}、EI 和 QPIP` : `所得税、${pension} 和 EI`;
  return qc ? `income tax, ${pension}, EI and QPIP` : `income tax, ${pension} and EI`;
};

export type CalendarCard = {
  kind: 'calendar'; lang: CardLang; tag: string; pre: string; days: number; side: string[];
  close: { text: string; red?: boolean }[]; ask: string; fine: string; alt: string; file: string; caption: string;
};

export type VersusPanel = { name: string; date: string; days: number; net: string };
export type VersusCard = {
  kind: 'versus'; lang: CardLang; tag: string; pre: string[]; diff: number; side: string[]; from: string; netLabel: string;
  early: VersusPanel; late: VersusPanel; ask: string; fine: string; alt: string; file: string; caption: string;
};

/** `cell` is the reader's square of 100, counted from the highest incomes. */
export type RankCard = {
  kind: 'rank'; lang: CardLang; tag: string; pre: string; figure: string; side: string[]; cell: number;
  legend: { me: string; more: string; less: string }; local: { name: string; pre: string; figure: string; post: string } | null;
  ask: string; fine: string; alt: string; file: string; caption: string;
};

export type PayCard = CalendarCard | VersusCard | RankCard;

/** "top 13%" or "more than 32%", for the middle of a sentence. */
export const standingText = (s: Standing, lang: CardLang): string =>
  lang === 'zh' ? (s.kind === 'top' ? `前 ${s.pct}%` : `高过 ${s.pct}% 的人`) : s.kind === 'top' ? `top ${s.pct}%` : `higher than ${s.pct}%`;

/** Income against every tax filer in Canada. `example` is set when nothing was typed: only then is an amount printed. */
export function rankCard(rank: MyRank, lang: CardLang, example?: number): RankCard {
  const zh = lang === 'zh', { national: n, local, year } = rank, top = n.kind === 'top';
  const eg = example ? formatMoney(example) : '';
  const who = zh ? (eg ? `年薪 ${eg}` : '我') : '';
  const pre = zh
    ? (top ? `加拿大报税人里，${who}${eg ? ' ' : ''}排前` : `${eg ? who : '我的收入'}，高过加拿大`)
    : (top ? (eg ? `${eg} a year is in the top` : 'My income is in the top') : (eg ? `${eg} a year is higher than` : 'My income is higher than'));
  const side = zh ? (top ? [] : ['的报税人']) : ['of Canadian', 'tax filers'];
  const line = zh ? `${pre} ${n.pct}%${side.length ? ' ' : ''}${side.join('')}` : `${pre} ${n.pct}% of Canadian tax filers`;
  const where = local ? areaLabel(local, lang) : '', gap = /^[A-Za-z]/.test(where) ? ' ' : '';
  const near = local ? (zh ? `，在${gap}${where}${standingText(local, 'zh')}` : `, and ${standingText(local, 'en')} in ${where}`) : '';
  return {
    kind: 'rank', lang, tag: zh ? '加拿大' : 'Canada', pre, figure: `${n.pct}%`, side, cell: n.cell,
    legend: zh ? { me: eg ? who : '我', more: '收入更高', less: '收入更低' } : { me: eg || 'Me', more: 'Earn more', less: 'Earn less' },
    local: local ? {
      name: zh ? `在${gap}${where}` : where.replace(/^the /, ''), figure: `${local.pct}%`,
      pre: zh ? (local.kind === 'top' ? '排前' : '高过') : local.kind === 'top' ? 'top' : 'higher than', post: zh && local.kind === 'above' ? '的人' : '',
    } : null,
    ask: zh ? '你排在哪里？' : 'Where do you rank?',
    fine: zh ? `按税务局 ${year} 年报税数据，每格是 1% 的人，包括兼职和退休的` : `CRA tax returns for ${year}. One square is 1% of filers, part-time and retired included`,
    alt: `${line}${near}${zh ? '。' : '.'}`,
    file: 'canpay-income-rank.png',
    caption: `${line}${near}${zh ? '。你排在哪里？' : '. Where do you rank?'}`,
  };
}

/** The salary is printed only on an example card. A card for someone's own range never shows it. */
export function calendarCard(table: TakeHomeTable, place: Place, lang: CardLang, own: boolean): CalendarCard {
  const zh = lang === 'zh';
  const d = payDays(table, place.code);
  const date = formatDay(d, lang);
  const name = placeLabelFor(place, lang);
  const salary = formatMoney(table.salary);
  const less = deductions([place.code], lang);
  return {
    kind: 'calendar', lang, tag: name, days: d.days,
    pre: zh ? `${YEAR} 年，头` : `In ${YEAR}, my first`,
    side: zh ? ['天的工资，', '全被扣走了'] : ['days of pay', 'went straight', 'to deductions'],
    close: zh ? [{ text: date, red: true }, { text: '起，才开始给自己挣钱' }] : [{ text: 'From ' }, { text: date, red: true }, { text: ', it’s mine.' }],
    ask: zh ? '你的省是哪一天？' : 'What’s your date?',
    fine: zh
      ? `${own ? '按我的收入段计算' : `以年薪 ${salary} 为例`}，扣${less}，按全年 365 天平摊`
      : `${own ? 'For my pay range' : `Example: ${salary} salary`}, less ${less}, spread over 365 days`,
    alt: zh
      ? `${name}：${YEAR} 年，头 ${d.days} 天的工资全被扣走了，${date}起才开始给自己挣钱。`
      : `${name}: in ${YEAR}, the first ${d.days} days of pay went to deductions. From ${date}, it’s yours.`,
    file: `canpay-${YEAR}-${place.slug}.png`,
    caption: zh
      ? `${own ? '' : `以年薪 ${salary} 为例，`}${name}，${YEAR} 年头 ${d.days} 天的工资全被扣走了，${date}起才开始给自己挣钱。你的省是哪一天？`
      : `${own ? `In ${YEAR}, my` : `On a ${salary} salary in ${name}, the`} first ${d.days} days of pay went straight to deductions. From ${date}, it’s ${own ? 'mine' : 'yours'}. What’s your date?`,
  };
}

/** Chinese next to Latin letters takes a space: "比 BC 省", not "比BC 省". */
const spaced = (s: string): string => s.replace(/([\u4e00-\u9fff])([A-Za-z])/g, '$1 $2');

/** Two places on the same example salary; the one that gets there first is on the left. */
export function versusCard(table: TakeHomeTable, one: Place, two: Place, lang: CardLang): VersusCard {
  const zh = lang === 'zh';
  const pair = [one, two].map((p) => ({ p, d: payDays(table, p.code) }));
  if (pair[1].d.days < pair[0].d.days || (pair[1].d.days === pair[0].d.days && pair[1].d.net > pair[0].d.net)) pair.reverse();
  const [a, b] = pair;
  const diff = b.d.days - a.d.days;
  const [an, bn] = [placeLabelFor(a.p, lang), placeLabelFor(b.p, lang)];
  const salary = formatMoney(table.salary);
  const days = `${diff} ${diff === 1 ? 'day' : 'days'}`;
  const panel = (x: typeof a, name: string): VersusPanel => ({ name, date: formatDay(x.d, lang), days: x.d.days, net: formatMoney(x.d.net) });
  return {
    kind: 'versus', lang, tag: String(YEAR), diff,
    pre: zh
      ? [`同样年薪 ${salary}，`, spaced(diff ? `${bn}比${an}晚` : `${an}和${bn}差`)]
      : [`Same ${salary} salary.`, diff ? `In ${bn} it takes` : `${an} and ${bn}:`],
    side: zh
      ? (diff ? ['天，才开始', '给自己挣钱'] : ['天，同一天', '开始给自己挣钱'])
      : (diff ? [diff === 1 ? 'more day to' : 'more days to', 'start earning', 'for yourself'] : ['days apart.', 'Pay is yours', 'the same day']),
    from: zh ? '起归自己' : 'Mine from ',
    netLabel: zh ? '一年到手' : 'Kept a year',
    early: panel(a, an), late: panel(b, bn),
    ask: zh ? '你和朋友差几天？' : 'You and a friend: how far apart?',
    fine: zh ? `扣${deductions([a.p.code, b.p.code], lang)}，按全年 365 天平摊` : `After ${deductions([a.p.code, b.p.code], lang)}, spread over 365 days`,
    alt: zh
      ? `同样年薪 ${salary}：${an} ${formatDay(a.d, lang)}起归自己，一年到手 ${formatMoney(a.d.net)}；${bn} ${formatDay(b.d, lang)}起归自己，一年到手 ${formatMoney(b.d.net)}。`
      : `Same ${salary} salary: in ${an} pay is yours from ${formatDay(a.d, lang)} and you keep ${formatMoney(a.d.net)} a year; in ${bn}, from ${formatDay(b.d, lang)} and ${formatMoney(b.d.net)}.`,
    file: `canpay-${YEAR}-${a.p.slug}-vs-${b.p.slug}.png`,
    caption: zh
      ? spaced(diff ? `同样年薪 ${salary}，${bn}比${an}晚 ${diff} 天才开始给自己挣钱。你和朋友差几天？` : `同样年薪 ${salary}，${an}和${bn}同一天开始给自己挣钱。你和朋友差几天？`)
      : (diff ? `Same ${salary} salary: ${bn} takes ${days} more than ${an} to start earning for yourself. How far apart are you and a friend?` : `Same ${salary} salary: ${an} and ${bn} start earning for themselves on the same day. How far apart are you and a friend?`),
  };
}
