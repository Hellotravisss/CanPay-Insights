/**
 * Run a script against an EARLIER tax year:  node scripts/runForYear.mjs 2026 scripts/auditPension.ts [args]
 *
 * constants.ts holds one year, the current one. Some answer keys and published
 * pages belong to a past year for good: CRA PDOC cases dated 2026, the frozen
 * 2026 rankings, articles about 2026. They must keep agreeing with the engine as
 * it was that year, not with this year's. This bundles the script and swaps
 * constants.ts for tests/years/constants-<year>.ts, a frozen copy of the file as
 * last deployed that year. The engine code itself is the current one, on purpose:
 * a formula change that breaks a past year is a bug worth seeing.
 */
import { build } from 'esbuild';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const [year, script, ...args] = process.argv.slice(2);
const snapshot = resolve(`tests/years/constants-${year}.ts`);
if (!script || !existsSync(snapshot)) {
  console.error(`runForYear: need <year> <script>; no snapshot at ${snapshot}`);
  process.exit(1);
}
const current = resolve('constants.ts');
let swapped = 0;
// Inside the project, so packages left external still resolve.
const dir = mkdtempSync(join(resolve('node_modules'), '.run-for-year-'));
const out = join(dir, 'run.mjs');
let status = 1;
try {
  await build({
    entryPoints: [script], outfile: out, bundle: true, platform: 'node', format: 'esm', packages: 'external',
    jsx: 'automatic', logLevel: 'error',
    plugins: [{
      name: 'past-year-constants',
      setup(b) {
        b.onResolve({ filter: /(^|\/)constants$/ }, async (a) => {
          if (a.pluginData === 'seen') return;
          const r = await b.resolve(a.path, { resolveDir: a.resolveDir, importer: a.importer, kind: a.kind, pluginData: 'seen' });
          if (r.path !== current) return r;
          swapped++;
          return { path: snapshot };
        });
      },
    }],
  });
  // A run that never touched constants.ts would pass while testing this year's engine.
  if (!swapped) throw new Error(`${script} never imports constants.ts; nothing was switched to ${year}`);
  status = spawnSync(process.execPath, ['--import', 'tsx', out, ...args], { stdio: 'inherit' }).status ?? 1;
} catch (e) {
  console.error(`runForYear: ${e.message}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
process.exit(status);
