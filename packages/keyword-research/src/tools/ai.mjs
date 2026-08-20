import { executeToolWithNetworkIntercept } from '../network.mjs';

function formatCompactNumber(num) {
  if (num === null || num === undefined) return '-';
  if (typeof num !== 'number') return String(num);
  if (num >= 1000000) return `${Math.round((num / 1000000) * 10) / 10}M`;
  if (num >= 1000) return `${Math.round((num / 1000) * 10) / 10}K`;
  return String(num);
}

export async function runAiTracker(page, pointer, brand, toolKey = 'ai', limit = 10) {
  const toolName = toolKey === 'ai' ? 'ai-visibility' : toolKey;
  const btnText = toolName === 'ai-mode' ? 'Check AI Mode' : (toolName === 'ai-overviews' ? 'Check AI Overviews' : 'Check AI visibility');

  const responses = await executeToolWithNetworkIntercept(page, pointer, {
    toolKey: toolName,
    inputs: [{ selector: 'input[placeholder*="brand" i], input[type="text"]', value: brand }],
    submitButtonSelector: `button:has-text("${btnText}")`,
    targetEndpoints: ['stGetFreeAIVisibilityOverview']
  });

  const payload = responses.get('stGetFreeAIVisibilityOverview');
  if (!payload || !Array.isArray(payload) || payload[0] !== 'Ok' || !payload[1]) {
    return { brand, tool: toolName, totalAiCitations: '-', citationsByModel: [], topTopics: [], citingDomains: [] };
  }

  const data = payload[1];
  const modelBreakdown = (data.citationsByModel || []).map((m) => ({
    model: Array.isArray(m.model) ? m.model[0] : m.model,
    count: formatCompactNumber(m.count)
  }));

  const rawTopics = data.topTopics || data.topics || data.top_topics || data.topicList || [];
  const topTopics = rawTopics.map((t) => ({
    topic: t.topic || t.name || (typeof t === 'string' ? t : '-'),
    responses: formatCompactNumber(t.count || t.citations || t.responses || t.aiResponses || t.ai_responses)
  }));

  const rawDomains = data.citingDomains || data.domains || data.citing_domains || data.refdomains || [];
  const citingDomains = rawDomains.map((d) => ({
    domain: d.domain || d.name || (typeof d === 'string' ? d : '-'),
    citations: formatCompactNumber(d.count || d.citations || d.citedCount || d.total)
  }));

  const finalTopics = limit && limit > 0 ? topTopics.slice(0, limit) : topTopics;
  const finalDomains = limit && limit > 0 ? citingDomains.slice(0, limit) : citingDomains;

  return {
    brand,
    tool: toolName,
    totalAiCitations: formatCompactNumber(data.totalAiCitations),
    citationsByModel: modelBreakdown,
    topTopicsCount: finalTopics.length,
    topTopics: finalTopics,
    citingDomainsCount: finalDomains.length,
    citingDomains: finalDomains
  };
}
