export function formatStdoutVerdict(command, data) {
  const lines = [];

  switch (command) {
    case 'generator': {
      lines.push(`## Keyword Generator: "${data.seed || data.target || ''}" (${(data.country || 'us').toUpperCase()})`);
      lines.push('');
      lines.push('| # | Keyword | Difficulty | Volume | Updated |');
      lines.push('| :- | :--- | :--- | :--- | :--- |');
      const kws = Array.isArray(data) ? data : (data.keywords || []);
      kws.slice(0, 10).forEach((kw, i) => {
        lines.push(`| ${i + 1} | ${kw.keyword} | ${kw.difficulty || 'N/A'} | ${kw.volume || '-'} | ${kw.updated || '-'} |`);
      });
      lines.push('');
      break;
    }

    case 'serp': {
      lines.push(`## SERP Top Results: "${data.query}" (${(data.country || 'us').toUpperCase()})`);
      lines.push('');
      lines.push('| Pos | Domain | DR | UR | Backlinks | Traffic | Title |');
      lines.push('| :- | :--- | :- | :- | :- | :- | :--- |');

      const entries = data.entries || [];
      entries.slice(0, 10).forEach((e) => {
        const shortTitle = (e.title || '').length > 35 ? e.title.slice(0, 32) + '...' : e.title;
        lines.push(`| #${e.position} | ${e.domain || '-'} | ${e.dr} | ${e.ur} | ${e.backlinks} | ${e.traffic} | ${shortTitle} |`);
      });
      lines.push('');
      break;
    }

    case 'kd': {
      lines.push(`## Keyword Difficulty: "${data.query}" (${(data.country || 'us').toUpperCase()})`);
      lines.push('');
      lines.push(`- **Score:** ${data.kd}/100 (${data.label})`);
      lines.push(`- **Est. Referring Domains Needed:** ~${data.referringDomainsNeeded}`);
      lines.push('');
      break;
    }

    case 'dr':
    case 'authority': {
      lines.push(`## Website Authority: ${data.domain}`);
      lines.push('');
      lines.push(`- **Domain Rating (DR):** ${data.dr}/100`);
      lines.push(`- **Linking Websites:** ${data.linkingWebsites}`);
      if (data.backlinks) lines.push(`- **Backlinks:** ${data.backlinks}`);
      lines.push('');
      break;
    }

    case 'backlinks': {
      lines.push(`## Backlinks Profile: ${data.target}`);
      lines.push('');
      lines.push(`- **DR:** ${data.dr} | **Total Backlinks:** ${data.backlinks} (${data.backlinksDofollow || 'dofollow'})`);
      lines.push(`- **Referring Domains:** ${data.referringDomains} (${data.domainsDofollow || 'dofollow'})`);
      lines.push('');
      lines.push('| DR | Title | Referring Page | Anchor |');
      lines.push('| :- | :--- | :--- | :--- |');
      (data.topBacklinks || []).slice(0, 5).forEach((b) => {
        const title = (b.title || '').slice(0, 30);
        const ref = (b.referringPage || '').slice(0, 35);
        const anc = (b.anchor || '').slice(0, 25);
        lines.push(`| ${b.dr} | ${title} | ${ref} | ${anc} |`);
      });
      lines.push('');
      break;
    }

    case 'rank': {
      lines.push(`## Keyword Ranking: ${data.domain} on "${data.keyword}"`);
      lines.push('');
      lines.push(`- **Rank Position:** ${data.rank}`);
      if (data.rankingUrl) lines.push(`- **URL:** ${data.rankingUrl}`);
      lines.push(`- **Volume:** ${data.volume} | **Traffic:** ${data.traffic}`);
      lines.push('');
      break;
    }

    case 'traffic':
    case 'traffic-checker': {
      lines.push(`## Website Traffic: ${data.target}`);
      lines.push('');
      lines.push(`- **Est. Monthly Organic Traffic:** ${data.monthlyTraffic}`);
      lines.push(`- **Traffic Value (USD):** ${data.trafficValue} / mo`);
      lines.push('');

      if ((data.topCountries || []).length > 0) {
        lines.push('### Top Countries');
        lines.push('| Country | Share |');
        lines.push('| :--- | :--- |');
        data.topCountries.slice(0, 5).forEach((c) => {
          lines.push(`| ${c.countryName || c.country.toUpperCase()} | ${c.share} |`);
        });
        lines.push('');
      }

      if ((data.topKeywords || []).length > 0) {
        lines.push('### Top Keywords');
        lines.push('| Keyword | Pos | Traffic |');
        lines.push('| :--- | :- | :- |');
        data.topKeywords.slice(0, 5).forEach((k) => {
          lines.push(`| ${k.keyword.slice(0, 30)} | #${k.position} | ${k.trafficFormatted} |`);
        });
        lines.push('');
      }

      if ((data.topPages || []).length > 0) {
        lines.push('### Top Pages');
        lines.push('| Page URL | Traffic | Share |');
        lines.push('| :--- | :- | :- |');
        data.topPages.slice(0, 5).forEach((p) => {
          const shortUrl = p.url.length > 40 ? p.url.slice(0, 37) + '...' : p.url;
          lines.push(`| ${shortUrl} | ${p.trafficFormatted} | ${p.share} |`);
        });
        lines.push('');
      }

      break;
    }

    case 'ai':
    case 'ai-visibility':
    case 'ai-mode':
    case 'ai-overviews': {
      lines.push(`## AI Brand Presence: ${data.brand} (${data.tool})`);
      lines.push('');
      if (data.totalAiCitations) lines.push(`- **Total AI Citations:** ${data.totalAiCitations}`);
      lines.push('');
      lines.push('| Top Topic | AI Responses | Top Citing Domain | Citations |');
      lines.push('| :--- | :- | :--- | :- |');
      const maxRows = Math.max((data.topTopics || []).length, (data.citingDomains || []).length);
      for (let i = 0; i < Math.min(5, maxRows); i++) {
        const t = data.topTopics[i] || { topic: '-', responses: '-' };
        const d = data.citingDomains[i] || { domain: '-', citations: '-' };
        lines.push(`| ${t.topic.slice(0, 25)} | ${t.responses} | ${d.domain.slice(0, 25)} | ${d.citations} |`);
      }
      lines.push('');
      break;
    }

    case 'batch': {
      lines.push(`## Batch Execution Complete: ${data.completed}/${data.total} operations`);
      lines.push('');
      lines.push('| # | Tool | Target | Status | Summary |');
      lines.push('| :- | :- | :--- | :--- | :--- |');
      (data.results || []).forEach((r) => {
        const sum = r.status === 'success' ? 'OK' : (r.error || 'Failed').slice(0, 25);
        lines.push(`| ${r.index} | ${r.tool} | ${r.target.slice(0, 25)} | ${r.status.toUpperCase()} | ${sum} |`);
      });
      lines.push('');
      break;
    }

    default: {
      lines.push(JSON.stringify(data, null, 2).slice(0, 500));
      break;
    }
  }

  return lines.join('\n');
}

export function formatFullMarkdownReport(command, data) {
  const lines = [];
  lines.push(`# Ahrefs Report: ${command.toUpperCase()}`);
  lines.push('');
  lines.push(`- **Generated At:** ${new Date().toISOString()}`);
  lines.push('');
  lines.push(formatStdoutVerdict(command, data));
  lines.push('');
  lines.push('```json');
  lines.push(JSON.stringify(data, null, 2));
  lines.push('```');
  return lines.join('\n');
}
