/**
 * Worker entry: OpenNext's generated handler, plus the right language on <html>.
 *
 * Next has one root layout and it says lang="en". Reading the address there would turn
 * every static page dynamic, and a root layout per language would mean moving the whole
 * app folder. The Chinese and French pages were served as English until 2027-01-01;
 * their own layouts only mark a <div>. `next dev` does not pass through here.
 * audit:hygiene checks the result on the live site.
 */
import handler from '../.open-next/worker.js';

const LANG = { zh: 'zh-Hans', fr: 'fr-CA' };

export default {
  async fetch(request, env, ctx) {
    const response = await handler.fetch(request, env, ctx);
    const lang = new URL(request.url).pathname.match(/^\/(zh|fr)(?:\/|$)/)?.[1];
    if (!lang || !response.headers.get('content-type')?.startsWith('text/html')) return response;
    return new HTMLRewriter().on('html', { element: (e) => { e.setAttribute('lang', LANG[lang]); } }).transform(response);
  },
};
