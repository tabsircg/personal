import { executeToolWithNetworkIntercept } from '../network.mjs';

function formatVolumeLabel(label) {
  if (!label) return '-';
  if (typeof label === 'number') return String(label);
  const str = String(label);
  if (str === 'MoreThanOneHundredThousand') return '>100K';
  if (str === 'MoreThanTenThousand') return '>10K';
  if (str === 'MoreThanOneThousand') return '>1K';
  if (str === 'MoreThanOneHundred') return '>100';
  if (str === 'LessThanOneHundred') return '<100';
  return str;
}

export async function runKeywordGenerator(page, pointer, seed, country = 'us', limit = null) {
  const responses = await executeToolWithNetworkIntercept(page, pointer, {
    toolKey: 'generator',
    inputs: [{ selector: 'input[placeholder*="keyword" i], input[type="text"]', value: seed }],
    submitButtonSelector: 'button:has-text("Find keywords")',
    targetEndpoints: ['stGetFreeKeywordIdeas'],
    country
  });

  const payload = responses.get('stGetFreeKeywordIdeas');
  if (!payload || !Array.isArray(payload) || payload[0] !== 'Ok' || !payload[1]) {
    return [];
  }

  const allIdeas = payload[1].allIdeas?.results || [];
  const extracted = allIdeas.map((item) => ({
    keyword: item.keyword,
    difficulty: item.difficultyLabel || 'N/A',
    volume: formatVolumeLabel(item.volumeLabel),
    updated: item.updatedAt ? new Date(item.updatedAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) : '-'
  }));

  if (limit && limit > 0) {
    return extracted.slice(0, limit);
  }

  return extracted;
}
