/**
 * Pulls every sentence on our public pages that describes what CanPay does
 * or does not do (collects, stores, sends, costs, promises). Shared by
 * scripts/liveClaims.mjs (the gate) and its --bootstrap mode.
 */
export const CLAIM_PAGES = [
  '/', '/zh', '/privacy', '/fr/confidentialite', '/about', '/terms', '/refunds', '/widget', '/payroll-calculator',
  '/research/pay-calculator-behaviour', '/affiliate-disclosure', '/data', '/link-to-canpay',
  '/contact', '/llms.txt', '/rankings/canada-2026', '/zh/rankings/canada-2026',
];

const KW = new RegExp(
  [
    String.raw`\bnever\b`, String.raw`\bno\b`, String.raw`\bnot\b`, String.raw`\bonly\b`, String.raw`\bfree\b`,
    String.raw`\bwe (collect|record|store|keep|use|send|delete|share|sell|update|answer|refund|change)`,
    String.raw`\bstored?\b`, 'cookie', String.raw`\bdelet`, String.raw`\bretain`, String.raw`\bdays?\b`, 'languages',
    'anonymous', String.raw`\bstays?\b`, String.raw`\bleaves?\b`, 'third', String.raw`\bIP\b`, 'fingerprint',
    String.raw`\bopt`, 'notelemetry', String.raw`\bverified\b`, String.raw`\bchecked\b`, String.raw`\bevery\b`,
    String.raw`\bwithin\b`, String.raw`\brefund`, 'licen[cs]e', 'attribut',
    // Third parties we name as users of the widget: true only while they still embed it.
    String.raw`\bused by\b`,
    // "…an engine that reproduces the CRA's T4032 tables" is a claim about accuracy (2026-10-26).
    'reproduc',
    // French
    String.raw`\bjamais\b`, String.raw`\baucun`, String.raw`\bne\b`, 'gratuit', 'conserv', 'témoin', 'transm',
    String.raw`\bseulement\b`, String.raw`\bjours?\b`, 'anonyme', 'licence',
    // Chinese
    '免费', '不会', '从不', '只', '存', '发送', '注册', '语言', '匿名', '隐私',
  ].join('|'),
  'i',
);

export const norm = (s) => s.replace(/\s+/g, ' ').replace(/\s+([.,;:!?])/g, '$1').trim();

export const MAX_SENTENCE = 600;

/** Sentences to check; `.tooLong` holds keyword sentences over MAX_SENTENCE (the page must split them). */
export async function claimSentences(base, path) {
  const r = await fetch(base + path, { headers: { 'User-Agent': 'Mozilla/5.0 canpay-claims-audit', Accept: 'text/html' } });
  let raw = await r.text();
  let text = raw;
  if (!path.endsWith('.txt')) {
    raw = raw.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/g, '');
    const main = raw.match(/<main[\s\S]*?<\/main>/);
    text = (main ? main[0] : raw)
      .replace(/<(br|\/p|\/li|\/h\d|\/div|\/td|\/th|\/tr|\/dt|\/dd)[^>]*>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&#x2F;/g, '/');
  }
  const out = new Set();
  // A sentence over the cap used to be dropped without a word: on 2026-11-10 a French privacy
  // sentence grew to 616 characters and stopped being checked. Report them instead.
  const tooLong = new Set();
  for (const line of text.split('\n')) {
    // llms.txt article links are titles added by the article routine, not
    // statements about CanPay; skipping them keeps that routine from failing the gate.
    if (path.endsWith('.txt') && /^\s*- \[/.test(line)) continue;
    for (const s of line.split(/(?<=[.!?。！？])\s+/)) {
      const t = norm(s);
      if (t.length >= 25 && t.length <= MAX_SENTENCE && KW.test(t)) out.add(t);
      else if (t.length > MAX_SENTENCE && KW.test(t)) tooLong.add(t);
    }
  }
  const list = [...out];
  list.tooLong = [...tooLong];
  return list;
}
