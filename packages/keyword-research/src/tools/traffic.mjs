import { executeToolWithNetworkIntercept } from '../network.mjs';
import { COUNTRY_MAP } from '../config.mjs';

function formatCompactNumber(num) {
  if (num === null || num === undefined) return '-';
  if (typeof num !== 'number') return String(num);
  if (num >= 1000000000) return `${Math.round((num / 1000000000) * 10) / 10}B`;
  if (num >= 1000000) return `${Math.round((num / 1000000) * 10) / 10}M`;
  if (num >= 1000) return `${Math.round((num / 1000) * 10) / 10}K`;
  return String(num);
}

function formatCompactCurrency(cents) {
  if (cents === null || cents === undefined || typeof cents !== 'number') return '-';
  const dollars = cents / 100;
  if (dollars >= 1000000000) return `$${Math.round((dollars / 1000000000) * 10) / 10}B`;
  if (dollars >= 1000000) return `$${Math.round((dollars / 1000000) * 10) / 10}M`;
  if (dollars >= 1000) return `$${Math.round((dollars / 1000) * 10) / 10}K`;
  return `$${Math.round(dollars)}`;
}

export async function runWebsiteTrafficChecker(page, pointer, target, limit = 10) {
  const responses = await executeToolWithNetworkIntercept(page, pointer, {
    toolKey: 'traffic',
    inputs: [{ selector: 'input[placeholder*="domain" i], input[placeholder*="Enter domain" i], input[type="text"]', value: target }],
    submitButtonSelector: 'button:has-text("Check traffic")',
    targetEndpoints: ['stGetFreeTrafficOverview']
  });

  const payload = responses.get('stGetFreeTrafficOverview');
  if (!payload || !Array.isArray(payload) || payload[0] !== 'Ok' || !payload[1]) {
    return {
      target,
      monthlyTraffic: '-',
      monthlyTrafficRaw: 0,
      trafficValue: '-',
      trafficValueRaw: 0,
      history: [],
      topPagesCount: 0,
      topPages: [],
      topCountriesCount: 0,
      topCountries: [],
      topKeywordsCount: 0,
      topKeywords: []
    };
  }

  const data = payload[1];
  const monthlyAvg = data.traffic?.trafficMonthlyAvg;
  const costAvg = data.traffic?.costMontlyAvg;

  const rawHistory = data.traffic_history || [];
  const history = rawHistory.map((h) => ({
    date: h.date,
    traffic: h.organic,
    trafficFormatted: formatCompactNumber(h.organic)
  }));

  const rawPages = data.top_pages || [];
  const topPages = rawPages.map((p) => ({
    url: p.url,
    traffic: p.traffic,
    trafficFormatted: formatCompactNumber(p.traffic),
    share: typeof p.share === 'number' ? `${Math.round(p.share * 10) / 10}%` : '-'
  }));

  const rawCountries = data.top_countries || [];
  const topCountries = rawCountries.map((c) => {
    const code = (c.country || '').toLowerCase();
    const name = COUNTRY_MAP[code] || code.toUpperCase();
    return {
      country: code,
      countryName: name,
      share: typeof c.share === 'number' ? `${Math.round(c.share * 10) / 10}%` : '-'
    };
  });

  const rawKeywords = data.top_keywords || [];
  const topKeywords = rawKeywords.map((k) => ({
    keyword: k.keyword,
    position: k.position,
    traffic: k.traffic,
    trafficFormatted: formatCompactNumber(k.traffic)
  }));

  const finalPages = limit && limit > 0 ? topPages.slice(0, limit) : topPages;
  const finalKeywords = limit && limit > 0 ? topKeywords.slice(0, limit) : topKeywords;
  const finalCountries = limit && limit > 0 ? topCountries.slice(0, limit) : topCountries;

  return {
    target,
    monthlyTraffic: formatCompactNumber(monthlyAvg),
    monthlyTrafficRaw: typeof monthlyAvg === 'number' ? monthlyAvg : 0,
    trafficValue: formatCompactCurrency(costAvg),
    trafficValueRaw: typeof costAvg === 'number' ? costAvg : 0,
    history,
    topPagesCount: finalPages.length,
    topPages: finalPages,
    topCountriesCount: finalCountries.length,
    topCountries: finalCountries,
    topKeywordsCount: finalKeywords.length,
    topKeywords: finalKeywords
  };
}
