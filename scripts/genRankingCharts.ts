/**
 * Glass bar charts for the rankings boards: npx tsx scripts/genRankingCharts.ts
 *
 *   public/rankings/2026/<board>-wide.webp   top 8 rows, 1600×1000 (tablet and desktop)
 *   public/rankings/2026/<board>-tall.webp   top 5 rows, 1000×1100 (phones)
 *
 * Rendered by Blender (scripts/blender/rankGlass.py) from the published boards, so a
 * data update only needs this rerun. Needs Blender 4.2+; set BLENDER if it is not at
 * /Applications/Blender.app. The images are decoration: the page keeps every row as text.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { buildBoards, usage, type BoardDef } from '../lib/usageRanking';

export const CHART_BOARDS = ['overtime', 'weekends', 'provinces', 'salary', 'incomes', 'cities'];
const BLENDER = process.env.BLENDER || '/Applications/Blender.app/Contents/MacOS/Blender';
const FONTS = { display: 'scripts/blender/fonts/Fraunces-SemiBold.ttf', bold: 'scripts/blender/fonts/InstrumentSans-Bold.ttf' };
const OUT = 'public/rankings/2026';
const tmp = mkdtempSync(join(tmpdir(), 'rank-glass-'));
mkdirSync(OUT, { recursive: true });

/** names as they fit on the plinth: cities without the province, values without the unit */
const name = (b: BoardDef, label: string) => (b.scope === 'city' ? label.replace(/, [A-Z]{2}$/, '') : label);
const value = (display: string) => display.replace(/ (per million|visits)$/, '');

for (const b of buildBoards(usage).filter((x) => CHART_BOARDS.includes(x.id))) {
  for (const [kind, count, width, height] of [['wide', 8, 1600, 1000], ['tall', 5, 1000, 1100]] as const) {
    const png = join(tmp, `${b.id}-${kind}.png`), spec = join(tmp, `${b.id}-${kind}.json`);
    const rows = b.rows.slice(0, count).map((r) => ({ rank: r.rank, name: name(b, r.label), value: r.value, display: value(r.display) }));
    writeFileSync(spec, JSON.stringify({ out: png, width, height, fonts: FONTS, rows, nameSize: kind === 'tall' ? 0.32 : 0.26 }));
    execFileSync(BLENDER, ['-b', '-P', 'scripts/blender/rankGlass.py', '--', spec], { stdio: 'ignore' });
    await sharp(png).webp({ quality: 82 }).toFile(`${OUT}/${b.id}-${kind}.webp`);
    console.log(`${OUT}/${b.id}-${kind}.webp`);
  }
}
