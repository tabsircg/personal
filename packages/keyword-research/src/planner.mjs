import { readCache } from './cache.mjs';

export function buildPlan(options) {
  const country = options.country || 'us';
  const target = options.target || (options.seeds && options.seeds[0]) || 'target';

  if (options.command === 'batch') {
    return {
      command: 'batch',
      target: options.target || 'plan.json',
      country,
      cached: false,
      browserNeeded: true,
      totalEtaSec: 40
    };
  }

  const cached = readCache(options.command, target, country, options.extraTarget || '') !== null;
  const toolEtaSec = cached ? 0 : 8;
  const browserOverheadSec = cached ? 0 : 15;

  return {
    command: options.command,
    target,
    country,
    cached,
    browserNeeded: !cached,
    totalEtaSec: toolEtaSec + browserOverheadSec
  };
}
