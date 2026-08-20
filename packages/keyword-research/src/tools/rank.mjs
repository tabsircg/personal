import { executeToolWithNetworkIntercept } from '../network.mjs';

function formatCompactNumber(num) {
  if (num === null || num === undefined) return '-';
  if (typeof num !== 'number') return String(num);
  if (num >= 1000000) return `${Math.round((num / 1000000) * 10) / 10}M`;
  if (num >= 1000) return `${Math.round((num / 1000) * 10) / 10}K`;
  return String(num);
}

export async function runKeywordRankChecker(page, pointer, domain, keyword, country = 'us') {
  const responses = await executeToolWithNetworkIntercept(page, pointer, {
    toolKey: 'rank',
    inputs: [
      { index: 0, selector: 'input[placeholder*="keyword" i]', value: keyword },
      { index: 1, selector: 'input[placeholder*="domain" i], input[placeholder*="URL" i]', value: domain }
    ],
    submitButtonSelector: 'button:has-text("Check rankings")',
    targetEndpoints: ['stGetFreeSerpOverviewForKeywordRankChecker'],
    country
  });

  const payload = responses.get('stGetFreeSerpOverviewForKeywordRankChecker');
  if (!payload || !Array.isArray(payload) || payload[0] !== 'Ok' || !payload[1]) {
    return { domain, keyword, country, rank: '-', rankingUrl: '', volume: '-', traffic: '-' };
  }

  const data = payload[1];
  let rank = 'Not in top 100';
  let rankingUrl = '';
  let volume = '-';
  let traffic = '-';

  if (typeof data.position === 'number') rank = `#${data.position}`;
  if (typeof data.rank === 'number') rank = `#${data.rank}`;

  const topPos = data.topPosition?.content?.[1] || data.topPosition;
  if (topPos) {
    if (rank === 'Not in top 100') {
      if (typeof topPos.position === 'number') rank = `#${topPos.position}`;
      if (typeof topPos.rank === 'number') rank = `#${topPos.rank}`;
      if (rank === 'Not in top 100') rank = '#1';
    }

    if (topPos.link && Array.isArray(topPos.link) && topPos.link[1]) {
      const l = topPos.link[1];
      if (l.url && Array.isArray(l.url) && l.url[1]) {
        rankingUrl = l.url[1].url || '';
      } else if (typeof l.url === 'string') {
        rankingUrl = l.url;
      }
    }

    if (topPos.volume !== undefined) volume = formatCompactNumber(topPos.volume);
    if (topPos.traffic !== undefined) traffic = formatCompactNumber(topPos.traffic);
  }

  if (data.volume !== undefined) volume = formatCompactNumber(data.volume);
  if (data.traffic !== undefined) traffic = formatCompactNumber(data.traffic);

  return {
    domain,
    keyword,
    country,
    rank,
    rankingUrl,
    volume,
    traffic
  };
}
