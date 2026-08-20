import { executeToolWithNetworkIntercept } from '../network.mjs';

function formatCompactNumber(num) {
  if (num === null || num === undefined) return '-';
  if (typeof num !== 'number') return String(num);
  if (num >= 1000000) return `${Math.round((num / 1000000) * 10) / 10}M`;
  if (num >= 1000) return `${Math.round((num / 1000) * 10) / 10}K`;
  return String(num);
}

export async function runBacklinkChecker(page, pointer, target, limit = 20) {
  const responses = await executeToolWithNetworkIntercept(page, pointer, {
    toolKey: 'backlinks',
    inputs: [{ selector: 'input[placeholder*="domain" i], input[type="text"]', value: target }],
    submitButtonSelector: 'button:has-text("Check backlinks")',
    targetEndpoints: ['stGetFreeBacklinksOverview', 'stGetFreeBacklinksList']
  });

  const overviewPayload = responses.get('stGetFreeBacklinksOverview');
  const listPayload = responses.get('stGetFreeBacklinksList');

  let dr = null;
  let backlinks = '-';
  let backlinksDofollow = '';
  let referringDomains = '-';
  let domainsDofollow = '';

  if (overviewPayload && Array.isArray(overviewPayload) && overviewPayload[1]?.data) {
    const data = overviewPayload[1].data;
    dr = typeof data.domainRating === 'number' ? data.domainRating : null;
    backlinks = formatCompactNumber(data.backlinks);
    if (data.dofollowBacklinks) backlinksDofollow = `${data.dofollowBacklinks}% dofollow`;
    referringDomains = formatCompactNumber(data.refdomains || data.referringDomains);
    if (data.dofollowRefdomains) domainsDofollow = `${data.dofollowRefdomains}% dofollow`;
  }

  const rawBacklinks = listPayload && Array.isArray(listPayload) && listPayload[1]?.backlinks ? listPayload[1].backlinks : [];
  const topBacklinks = rawBacklinks.map((b) => ({
    dr: typeof b.domainRating === 'number' ? b.domainRating : '-',
    title: b.title || '',
    referringPage: b.urlFrom || '',
    anchor: b.anchor || '',
    targetUrl: b.urlTo || ''
  }));

  const finalLinks = limit && limit > 0 ? topBacklinks.slice(0, limit) : topBacklinks;

  return {
    target,
    dr,
    backlinks,
    backlinksDofollow,
    referringDomains,
    domainsDofollow,
    count: finalLinks.length,
    topBacklinks: finalLinks
  };
}
