import { benchFiles, readBenchFile } from '../../../../lib/aiBenchData';

/**
 * /data/ai-bench/round-N.json (or sample.json before round 1 exists).
 * Prerendered at build from data/ai-bench, exactly the files the page lists.
 */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams(): { round: string }[] {
  return benchFiles().map((round) => ({ round }));
}

export async function GET(_req: Request, context: { params: Promise<{ round: string }> }): Promise<Response> {
  const { round } = await context.params;
  const body = readBenchFile(round);
  if (body === null) {
    return new Response(JSON.stringify({ error: 'not found' }), { status: 404, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  }
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
