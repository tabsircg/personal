import { executeToolWithNetworkIntercept } from '../network.mjs';

function formatCompactNumber(num) {
  if (num === null || num === undefined) return '-';
  if (typeof num !== 'number') return String(num);
  if (num >= 1000000) return `${Math.round((num / 1000000) * 10) / 10}M`;
  if (num >= 1000) return `${Math.round((num / 1000) * 10) / 10}K`;
  return String(num);
}

export async function runSerpChecker(page, pointer, query, country = 'us', limit = 10) {
  const responses = await executeToolWithNetworkIntercept(page, pointer, {
    toolKey: 'serp',
    inputs: [{ selector: 'input[placeholder*="keyword" i], input[type="text"]', value: query }],
    submitButtonSelector: 'button:has-text("Check SERP")',
    targetEndpoints: ['stGetFreeSerpOverview'],
    country
  });

  const payload = responses.get('stGetFreeSerpOverview');
  if (!payload || !Array.isArray(payload) || payload[0] !== 'Ok' || !payload[1]?.serp?.results) {
    return { query, country, count: 0, entries: [] };
  }

  const results = payload[1].serp.results;
  const entries = [];

  for (let i = 0; i < results.length; i++) {
    const item = results[i];
    const content = item.content;
    if (!content || !Array.isArray(content)) continue;

    const contentType = content[0];
    const data = content[1];

    if (contentType === 'organic' && data) {
      let title = '';
      let url = '';
      if (data.link && Array.isArray(data.link) && data.link[1]) {
        title = data.link[1].title || '';
        if (data.link[1].url && Array.isArray(data.link[1].url) && data.link[1].url[1]) {
          url = data.link[1].url[1].url || '';
        }
      }

      let domain = '';
      if (url) {
        try {
          domain = new URL(url).hostname.replace(/^www\./i, '');
        } catch {}
      }

      entries.push({
        position: entries.length + 1,
        title,
        url,
        domain,
        dr: typeof data.domainRating === 'number' ? data.domainRating : '-',
        ur: typeof data.urlRating === 'number' ? data.urlRating : '-',
        backlinks: formatCompactNumber(data.backlinks),
        domains: formatCompactNumber(data.refdomains),
        traffic: formatCompactNumber(data.traffic),
        keywords: formatCompactNumber(data.keywords)
      });
    }
  }

  const finalEntries = limit && limit > 0 ? entries.slice(0, limit) : entries;
  return {
    query,
    country,
    count: finalEntries.length,
    entries: finalEntries
  };
}
