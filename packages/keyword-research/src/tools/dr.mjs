import { executeToolWithNetworkIntercept } from '../network.mjs';

function formatCompactNumber(num) {
  if (num === null || num === undefined) return '-';
  if (typeof num !== 'number') return String(num);
  if (num >= 1000000) return `${Math.round((num / 1000000) * 10) / 10}M`;
  if (num >= 1000) return `${Math.round((num / 1000) * 10) / 10}K`;
  return String(num);
}

export async function runWebsiteAuthorityChecker(page, pointer, domain) {
  const responses = await executeToolWithNetworkIntercept(page, pointer, {
    toolKey: 'dr',
    inputs: [{ selector: 'input[placeholder*="domain" i], input[type="text"]', value: domain }],
    submitButtonSelector: 'button:has-text("Check Authority")',
    targetEndpoints: ['stGetFreeWebsiteOverview']
  });

  const payload = responses.get('stGetFreeWebsiteOverview');
  if (!payload || !Array.isArray(payload) || payload[0] !== 'Ok' || !payload[1]) {
    return { domain, dr: null, linkingWebsites: '-' };
  }

  const data = payload[1];
  return {
    domain,
    dr: typeof data.domainRating === 'number' ? data.domainRating : null,
    linkingWebsites: formatCompactNumber(data.refdomains || data.referringDomains),
    backlinks: formatCompactNumber(data.backlinks),
    dofollowRefdomainsPercent: data.dofollowRefdomains ? `${data.dofollowRefdomains}%` : ''
  };
}
