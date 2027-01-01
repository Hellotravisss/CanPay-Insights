import WORDMARK from './brand/wordmark.json';
import { YEAR, monthLabel, type CalendarCard, type PayCard, type RankCard, type VersusCard, type VersusPanel } from './payCalendar';

/**
 * Draws a pay card on a canvas in the reader's browser, so a chosen pay range
 * never has to leave the device. 1080 × 1440, no QR code and no web address:
 * Xiaohongshu treats both as sending people off the app.
 */

export const CARD_W = 1080;
export const CARD_H = 1440;

const INK = '#15171C', MUTE = '#5E6270', RED = '#C8161A', LINE = '#E3E3EA', PEARL = '#F4F4F8', CUT = '#DDDEE6', CROSS = '#8C909C';
const X = 72, INNER = CARD_W - 2 * X;
/** Subset of Source Han Sans, renamed as its licence asks; scripts/buildCardFont.py makes it. */
const ZH = 'CanPay Card SC';
const SANS = `"Instrument Sans", "${ZH}", "PingFang SC", "Microsoft YaHei", sans-serif`;
const SERIF = 'Fraunces, Georgia, serif';

type Ctx = CanvasRenderingContext2D;

let zhFonts: Promise<unknown> | null = null;
async function loadFonts(lang: string): Promise<void> {
  const jobs: Promise<unknown>[] = [
    document.fonts.load(`600 40px Fraunces`), document.fonts.load(`500 40px "Instrument Sans"`),
    document.fonts.load(`600 40px "Instrument Sans"`), document.fonts.load(`700 40px "Instrument Sans"`),
  ];
  if (lang === 'zh') {
    zhFonts ??= Promise.all([['500', 'medium'], ['900', 'heavy']].map(async ([weight, file]) => {
      const f = await new FontFace(ZH, `url(/fonts/canpay-card-sc-${file}.woff2)`, { weight }).load();
      document.fonts.add(f);
    }));
    // A failed download falls back to the phone's own Chinese font, and is tried again next time.
    jobs.push(zhFonts.catch(() => { zhFonts = null; }));
  }
  await Promise.all(jobs);
}

let logo: Promise<HTMLImageElement> | null = null;
const loadLogo = () => {
  logo ??= new Promise<HTMLImageElement>((ok, fail) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => { logo = null; fail(new Error('logo did not load')); };
    img.src = '/logo.png';
  });
  return logo;
};

function box(c: Ctx, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

/** Sets the largest size up to `size` at which every line fits `max`, and returns it. */
function fit(c: Ctx, lines: string[], font: (s: number) => string, size: number, max: number): number {
  c.font = font(size);
  const widest = Math.max(...lines.map((l) => c.measureText(l).width));
  const s = widest > max ? Math.floor((size * max) / widest) : size;
  c.font = font(s);
  return s;
}

/** Tracked text drawn glyph by glyph (canvas letterSpacing is missing in older Safari); keeps kerning. Returns the width. */
function tracked(c: Ctx, s: string, x: number, y: number, step: number, draw = true): number {
  for (let i = 0; i < s.length; i++) {
    if (draw) c.fillText(s[i], x + c.measureText(s.slice(0, i + 1)).width - c.measureText(s[i]).width + i * step, y);
  }
  return c.measureText(s).width + (s.length - 1) * step;
}

const head = (lang: string, size: number) => (lang === 'zh' ? `900 ${size}px ${SANS}` : `600 ${size}px ${SERIF}`);

function frame(c: Ctx, card: PayCard, mark: HTMLImageElement) {
  c.fillStyle = PEARL;
  c.fillRect(0, 0, CARD_W, CARD_H);
  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = 'high';
  c.drawImage(mark, X, 60, 52, 52);
  const w = WORDMARK.ca, k = 0.32;
  for (const [d, dx, fill] of [[w.brand.d, 0, INK], [w.desc.d, (w.brand.w + 26) * k, RED]] as const) {
    c.save();
    c.translate(X + 66 + dx, 97);
    c.scale(k, k);
    c.fillStyle = fill;
    c.fill(new Path2D(d));
    c.restore();
  }
  c.fillStyle = MUTE;
  c.textAlign = 'right';
  fit(c, [card.tag], (s) => `600 ${s}px ${SANS}`, 32, 500);
  c.fillText(card.tag, CARD_W - X, 97);
  c.textAlign = 'left';

  c.fillStyle = INK;
  fit(c, [card.ask], (s) => `700 ${s}px ${SANS}`, 40, INNER);
  c.fillText(card.ask, X, 1338);
  c.fillStyle = MUTE;
  fit(c, [card.fine], (s) => `500 ${s}px ${SANS}`, 25, INNER);
  c.fillText(card.fine, X, 1384);
}

/** The very large figure and the lines beside it, shrunk together if they would not fit. */
function figure(c: Ctx, lang: string, n: number | string, side: string[], base: number) {
  const num = String(n);
  let size = 318;
  let sideSize = lang === 'zh' ? 80 : 66;
  const total = () => {
    c.font = `600 ${size}px ${SERIF}`;
    const a = tracked(c, num, 0, 0, -0.045 * size, false);
    c.font = head(lang, sideSize);
    return a + (side.length ? 38 + Math.max(...side.map((l) => c.measureText(l).width)) : 0);
  };
  while (total() > INNER && size > 200) { size -= 6; sideSize -= 1; }
  c.fillStyle = INK;
  c.font = `600 ${size}px ${SERIF}`;
  const w = tracked(c, num, X, base, -0.045 * size);
  const lead = sideSize * 1.18;
  const mid = base - size * 0.352; // half the height of the figures
  c.font = head(lang, sideSize);
  side.forEach((l, i) => c.fillText(l, X + w + 38, mid + (i - (side.length - 1) / 2) * lead + sideSize * (lang === 'zh' ? 0.36 : 0.32)));
}

function drawCalendar(c: Ctx, card: CalendarCard) {
  c.fillStyle = INK;
  fit(c, [card.pre], (s) => head(card.lang, s), card.lang === 'zh' ? 54 : 50, INNER);
  c.fillText(card.pre, X, 201);
  figure(c, card.lang, card.days, card.side, 474);

  const cell = 24, step = 28.8, w = 7 * cell + 6 * (step - cell), colGap = (INNER - 4 * w) / 3;
  let y = 568, doy = 0;
  for (let m = 0; m < 12; m++) {
    const first = new Date(Date.UTC(YEAR, m, 1)).getUTCDay();
    const len = new Date(Date.UTC(YEAR, m + 1, 0)).getUTCDate();
    const x = X + (m % 4) * (w + colGap);
    c.fillStyle = MUTE;
    c.font = `600 24px ${SANS}`;
    c.fillText(monthLabel(m, card.lang), x, y - 16);
    for (let d = 0; d < len; d++, doy++) {
      const k = first + d, cx = x + (k % 7) * step, cy = y + Math.floor(k / 7) * step;
      const cut = doy < card.days;
      c.fillStyle = cut ? CUT : RED;
      box(c, cx, cy, cell, cell, 4.8);
      c.fill();
      if (cut) {
        c.strokeStyle = CROSS;
        c.lineWidth = 2.2;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(cx + 7.2, cy + 7.2); c.lineTo(cx + 16.8, cy + 16.8);
        c.moveTo(cx + 16.8, cy + 7.2); c.lineTo(cx + 7.2, cy + 16.8);
        c.stroke();
      }
    }
    if (m % 4 === 3) y += (m === 7 ? 6 : 5) * step + 54; // May and August run to a sixth week
  }

  const line = card.close.map((s) => s.text).join('');
  fit(c, [line], (s) => head(card.lang, s), card.lang === 'zh' ? 56 : 54, INNER);
  let x = X;
  for (const s of card.close) {
    c.fillStyle = s.red ? RED : INK;
    c.fillText(s.text, x, 1240);
    x += c.measureText(s.text).width;
  }
}

/** March 1 to April 4, 2026: five Sunday-to-Saturday weeks. Every province's date on the example salary falls inside. */
const SPRING_FROM = 59, SPRING_DAYS = 35;
export const fitsSpring = (days: number) => days >= SPRING_FROM && days < SPRING_FROM + SPRING_DAYS;

function panel(c: Ctx, card: VersusCard, p: VersusPanel, x: number, darkFrom: number) {
  const top = 654, w = 456, h = 542, pad = 32, inner = w - 2 * pad, zh = card.lang === 'zh';
  c.fillStyle = '#FFFFFF';
  box(c, x, top, w, h, 28);
  c.fill();
  c.strokeStyle = LINE;
  c.lineWidth = 2;
  c.stroke();

  c.fillStyle = INK;
  fit(c, [p.name], (s) => head(card.lang, s), 47, inner);
  c.fillText(p.name, x + pad, top + 76);

  let tx = x + pad;
  for (const [t, red] of (zh ? [[p.date, true], [card.from, false]] : [[card.from, false], [p.date, true]]) as [string, boolean][]) {
    c.fillStyle = red ? RED : MUTE;
    c.font = `${red ? 700 : 600} 30px ${SANS}`;
    c.fillText(t, tx, top + 123);
    tx += c.measureText(t).width;
  }

  const cell = 50.8, step = (inner - cell) / 6;
  c.textAlign = 'center';
  for (let i = 0; i < SPRING_DAYS; i++) {
    const doy = SPRING_FROM + i, cx = x + pad + (i % 7) * step, cy = top + 158 + Math.floor(i / 7) * step;
    const cut = doy < p.days, dark = cut && doy >= darkFrom;
    const label = i === 0 ? monthLabel(2, card.lang).replace(' ', '') : i === 31 ? monthLabel(3, card.lang).replace(' ', '') : String(i < 31 ? i + 1 : i - 30);
    c.fillStyle = !cut ? RED : dark ? INK : '#E6E7ED';
    box(c, cx, cy, cell, cell, 10);
    c.fill();
    c.fillStyle = cut && !dark ? CROSS : '#FFFFFF';
    c.font = `600 ${i % 31 ? 23 : 19}px ${SANS}`;
    c.fillText(label, cx + cell / 2, cy + 33.5);
    if (cut && !dark) {
      c.strokeStyle = CROSS;
      c.lineWidth = 2.6;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(cx + 11, cy + cell - 11);
      c.lineTo(cx + cell - 11, cy + 11);
      c.stroke();
    }
  }

  c.textAlign = 'right';
  c.fillStyle = INK;
  c.font = `600 46px ${SERIF}`;
  c.fillText(p.net, x + w - pad, top + 504);
  c.textAlign = 'left';
  c.fillStyle = MUTE;
  c.font = `500 28px ${SANS}`;
  c.fillText(card.netLabel, x + pad, top + 502);
}

function drawVersus(c: Ctx, card: VersusCard) {
  if (!fitsSpring(card.early.days) || !fitsSpring(card.late.days)) throw new Error('a date falls outside the March page');
  c.fillStyle = INK;
  fit(c, card.pre, (s) => head(card.lang, s), card.lang === 'zh' ? 56 : 52, INNER);
  c.fillText(card.pre[0], X, 226);
  c.fillText(card.pre[1], X, 299);
  figure(c, card.lang, card.diff, card.side, 588);
  panel(c, card, card.early, X, Infinity);
  panel(c, card, card.late, X + 480, card.early.days);
}

/** A hundred squares, highest incomes first: the red one is the reader. */
function drawRank(c: Ctx, card: RankCard) {
  c.fillStyle = INK;
  fit(c, [card.pre], (s) => head(card.lang, s), card.lang === 'zh' ? 58 : 54, INNER);
  c.fillText(card.pre, X, 214);
  figure(c, card.lang, card.figure, card.side, 492);

  const top = 588, cell = 54, step = 63;
  for (let i = 1; i <= 100; i++) {
    c.fillStyle = i < card.cell ? INK : i === card.cell ? RED : CUT;
    box(c, X + ((i - 1) % 10) * step, top + Math.floor((i - 1) / 10) * step, cell, cell, 10);
    c.fill();
  }

  const rx = X + 10 * step + 36, rw = CARD_W - X - rx;
  let y = top + 30;
  for (const [fill, text] of [[INK, card.legend.more], [RED, card.legend.me], [CUT, card.legend.less]]) {
    c.fillStyle = fill;
    box(c, rx, y - 24, 28, 28, 6);
    c.fill();
    c.fillStyle = INK;
    fit(c, [text], (s) => `600 ${s}px ${SANS}`, 30, rw - 44);
    c.fillText(text, rx + 44, y);
    y += 52;
  }
  if (!card.local) return;
  const l = card.local, base = top + 9 * step + cell;
  // A long name goes on two lines, broken where the longer one is shortest.
  c.font = head(card.lang, 46);
  const cuts = [...l.name.matchAll(/[ -]/g)].map((m) => [l.name.slice(0, m.index! + 1).trim(), l.name.slice(m.index! + 1)]);
  const longest = (w: string[]) => Math.max(...w.map((s) => c.measureText(s).width));
  const name = c.measureText(l.name).width <= rw * 1.15 || !cuts.length ? [l.name] : cuts.sort((a, b) => longest(a) - longest(b))[0];
  const up = (name.length - 1) * 48;
  c.fillStyle = LINE;
  c.fillRect(rx, base - 262 - up, rw, 3);
  c.fillStyle = INK;
  fit(c, name, (s) => head(card.lang, s), 46, rw);
  name.forEach((s, i) => c.fillText(s, rx, base - 192 - up + i * 48));
  c.fillStyle = MUTE;
  c.font = `600 32px ${SANS}`;
  c.fillText(l.pre, rx, base - 138);
  c.fillStyle = INK;
  fit(c, [l.figure], (s) => `600 ${s}px ${SERIF}`, l.post ? 100 : 132, rw);
  c.fillText(l.figure, rx - 4, base - (l.post ? 46 : 12));
  if (l.post) { c.fillStyle = MUTE; c.font = `600 32px ${SANS}`; c.fillText(l.post, rx, base); }
}

export async function renderPayCard(card: PayCard): Promise<HTMLCanvasElement> {
  const [mark] = await Promise.all([loadLogo(), loadFonts(card.lang)]);
  const canvas = document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const c = canvas.getContext('2d');
  if (!c) throw new Error('no 2d canvas');
  c.textBaseline = 'alphabetic';
  frame(c, card, mark);
  if (card.kind === 'calendar') drawCalendar(c, card);
  else if (card.kind === 'rank') drawRank(c, card);
  else drawVersus(c, card);
  return canvas;
}
