import { readCache } from './cache.mjs';

export function generatePlan(options) {
  const steps = [];
  const country = options.country || 'us';
  const target = options.target || (options.seeds && options.seeds[0]) || 'target';

  if (options.command === 'batch') {
    steps.push({
      step: 1,
      tool: 'Batch Runner',
      action: `Execute operations from ${options.target || 'plan.json'}`,
      cached: false,
      etaSec: 25
    });
  } else {
    const isCached = readCache(options.command, target, country) !== null;
    steps.push({
      step: 1,
      tool: (options.command || 'TOOL').toUpperCase(),
      query: target,
      cached: isCached,
      etaSec: isCached ? 0 : 8
    });
  }

  const browserOverheadSec = steps.every((s) => s.cached) ? 0 : 15;
  const totalEtaSec = steps.reduce((acc, s) => acc + s.etaSec, 0) + browserOverheadSec;

  const lines = [];
  lines.push('# Planned Operation (Dry Run)');
  lines.push('');
  lines.push(`- **Command:** \`kwr ${options.command} ${target}\``);
  lines.push(`- **Target Country:** ${country.toUpperCase()}`);
  lines.push(`- **Estimated Wall Clock Time:** ~${totalEtaSec} seconds`);
  lines.push(`- **Browser Session Required:** ${browserOverheadSec > 0 ? 'Yes (1 session)' : 'No (Cached)'}`);
  lines.push('');
  lines.push('| Step | Tool | Query / Target | Cache Status | Estimated Time |');
  lines.push('| :--- | :--- | :--- | :--- | :--- |');

  for (const s of steps) {
    const act = s.query ? `\`${s.query}\`` : s.action;
    lines.push(`| ${s.step} | ${s.tool} | ${act} | ${s.cached ? 'HIT (0s)' : 'MISS'} | ~${s.etaSec}s |`);
  }

  return lines.join('\n');
}
