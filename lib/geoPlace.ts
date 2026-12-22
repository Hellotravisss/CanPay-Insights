import { isProvinceCode, type ProvinceCode } from './usageRanking';

/** The visitor's approximate province (and city name) from our own edge route; null outside Canada or when unknown. */
export async function geoPlace(signal: AbortSignal): Promise<{ code: ProvinceCode; city?: string } | null> {
  const r = await fetch('/api/geo', { signal });
  const g: unknown = r.ok ? await r.json() : null;
  if (!g || typeof g !== 'object') return null;
  const { country, region, city } = g as Record<string, unknown>;
  if (country !== 'CA' || typeof region !== 'string') return null;
  const code = region.toUpperCase();
  if (!isProvinceCode(code)) return null;
  let tz = '';
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
  } catch {
    tz = '';
  }
  // Some providers place Albertans in Vancouver: trust the Alberta clock.
  if (code === 'BC' && tz === 'America/Edmonton') return { code: 'AB' };
  return { code, city: typeof city === 'string' ? city : undefined };
}
