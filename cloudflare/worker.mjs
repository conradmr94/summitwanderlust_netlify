// Runs only for videos (see run_worker_first in wrangler.jsonc). Cloudflare
// serves every other file directly.
import { withByteRange } from './byte-range.mjs';

export default {
  async fetch(request, env) {
    return withByteRange(request, await env.ASSETS.fetch(request));
  },
};
