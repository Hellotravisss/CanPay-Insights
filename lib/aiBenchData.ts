import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { validateRound, type Round } from './aiBench';

/**
 * Reads data/ai-bench at build time (the page and the download route are force-static).
 * Real rounds are data/ai-bench/round-N.json. sample.json is used only while none exists.
 */
const DIR = path.join(process.cwd(), 'data', 'ai-bench');

/** Names without extension, in publication order: round-1, round-2 … or ['sample']. */
export function benchFiles(): string[] {
  if (!existsSync(DIR)) return [];
  const names = readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
  const rounds = names
    .filter((n) => /^round-\d+$/.test(n))
    .sort((a, b) => Number(a.slice(6)) - Number(b.slice(6)));
  return rounds.length > 0 ? rounds : names.filter((n) => n === 'sample');
}

/** Raw file text for the download route; null for any name that is not a listed file. */
export function readBenchFile(name: string): string | null {
  if (!benchFiles().includes(name)) return null;
  return readFileSync(path.join(DIR, `${name}.json`), 'utf8');
}

export function loadRounds(): { rounds: { file: string; round: Round }[]; isSample: boolean } {
  const files = benchFiles();
  if (files.length === 0) throw new Error('ai-bench: no data file in data/ai-bench');
  const rounds = files.map((file) => ({ file, round: validateRound(JSON.parse(readFileSync(path.join(DIR, `${file}.json`), 'utf8')), file) }));
  return { rounds, isSample: files.length === 1 && files[0] === 'sample' };
}
