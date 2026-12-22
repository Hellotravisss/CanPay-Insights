/**
 * Share images for the rankings pages: npx tsx scripts/genRankingCovers.ts
 *
 *   rankings-2026-canada      the main page
 *   rankings-2026-<slug>      one per place (province, territory or board city)
 *
 * Each is a rank cover from brandCovers.mjs, built only from the published data:
 * the place's lead finding when it has one, otherwise take-home pay on $60,000.
 * Take-home pay and province boards rank provinces, so a city cover names the
 * province that holds the rank. rankCover throws when a text does not fit.
 */
import { rankCover } from './brandCovers.mjs';
import { takeHomeTables } from '../lib/takeHomeRanking';
import {
  DEFAULT_BRACKET, PLACES, buildBoards, findingParts, formatMoney, leadFinding, placeFindings, usage,
  type Place,
} from '../lib/usageRanking';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = (d: string) => {
  const [, m, day] = d.split('-').map(Number);
  return `${MONTHS[m - 1]} ${day}`;
};

const TAG = '2026 rankings';
const FOOT_PAY = 'Take-home pay after income tax, CPP or QPP, and EI. 2026 rates.';
const FOOT_VISITS = `Calculator visitors, not all Canadians. ${shortDate(usage.window.from)} to ${shortDate(usage.window.to)}, ${usage.window.to.slice(0, 4)}.`;

const table = takeHomeTables()[DEFAULT_BRACKET]; // $60,000
const salary = formatMoney(table.salary);
const boards = buildBoards(usage);

async function placeCover(place: Place) {
  const slug = `rankings-2026-${place.slug}`;
  const top = leadFinding(placeFindings(boards, place));
  if (top) {
    const p = findingParts(top);
    await rankCover(slug, {
      place: place.name, rank: p.rank, ranker: p.who === place.name ? undefined : `${p.who} ranks`, caption: p.caption,
      text: [[p.figure, true], [p.rest]], foot: FOOT_VISITS, tag: TAG,
    });
  } else {
    const row = table.rows.find((r) => r.code === place.code);
    if (!row) throw new Error(`no take-home row for ${place.code}`);
    const own = row.name === place.name;
    await rankCover(slug, {
      place: place.name, rank: row.rank, ranker: own ? undefined : `${row.name} ranks`, caption: `of ${table.rows.length} in take-home pay`,
      text: [[own ? 'Keeps' : `${row.name} keeps`], [formatMoney(row.net), true], [`\nof a ${salary} salary`]], foot: FOOT_PAY, tag: TAG,
    });
  }
  console.log(`public/blog/covers/${slug}.png`);
}

async function mainCover() {
  const first = table.rows[0];
  const last = table.rows[table.rows.length - 1];
  const slug = 'rankings-2026-canada';
  await rankCover(slug, {
    place: 'How does your pay stack up?', rank: first.rank, ranker: `${first.name} ranks`, caption: `of ${table.rows.length} in take-home pay`,
    text: [[`Same ${salary} salary:`], [`\n${formatMoney(first.net - last.net)} more`, true], ['a year than'], [`\nin ${last.name}`]], foot: FOOT_PAY, tag: TAG,
  });
  console.log(`public/blog/covers/${slug}.png`);
}

await mainCover();
for (const place of PLACES) await placeCover(place);
console.log(PLACES.length + 1, 'covers');
