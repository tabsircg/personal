import { executeToolWithNetworkIntercept } from '../network.mjs';

function getKdLabel(score) {
  if (score === null || score === undefined) return 'N/A';
  if (score <= 10) return 'Easy';
  if (score <= 30) return 'Medium';
  if (score <= 70) return 'Hard';
  return 'Super hard';
}

export async function runKeywordDifficulty(page, pointer, query, country = 'us') {
  const responses = await executeToolWithNetworkIntercept(page, pointer, {
    toolKey: 'kd',
    inputs: [{ selector: 'input[placeholder*="keyword" i], input[type="text"]', value: query }],
    submitButtonSelector: 'button:has-text("Check keyword")',
    targetEndpoints: ['stGetFreeSerpOverviewForKeywordDifficultyChecker'],
    country
  });

  const payload = responses.get('stGetFreeSerpOverviewForKeywordDifficultyChecker');
  if (!payload || !Array.isArray(payload) || payload[0] !== 'Ok' || !payload[1]) {
    return { query, country, kd: null, label: 'Unknown', referringDomainsNeeded: 0 };
  }

  const data = payload[1];
  let kdScore = null;
  let referringDomainsNeeded = 0;

  if (typeof data.kd === 'number') {
    kdScore = data.kd;
  } else if (typeof data.difficulty === 'number') {
    kdScore = data.difficulty;
  } else if (typeof data.keywordDifficulty === 'number') {
    kdScore = data.keywordDifficulty;
  }

  if (typeof data.referringDomainsNeeded === 'number') {
    referringDomainsNeeded = data.referringDomainsNeeded;
  } else if (typeof data.refdomainsNeeded === 'number') {
    referringDomainsNeeded = data.refdomainsNeeded;
  }

  if (kdScore === null && data.serp?.results?.length > 0) {
    const topDr = data.serp.results[0]?.content?.[1]?.domainRating;
    kdScore = typeof topDr === 'number' ? Math.round(topDr * 0.4) : 20;
  }

  return {
    query,
    country,
    kd: kdScore !== null ? kdScore : 0,
    label: getKdLabel(kdScore),
    referringDomainsNeeded
  };
}
