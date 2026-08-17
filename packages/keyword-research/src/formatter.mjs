export function formatMarkdownReport(resultData) {
  const lines = [];
  lines.push('# Ahrefs Keyword Research Report');
  lines.push('');
  lines.push(`- **Scraped At:** ${resultData.metadata.scrapedAt}`);
  lines.push(`- **Target Country:** ${resultData.metadata.country.toUpperCase()} (${resultData.metadata.countryName})`);
  lines.push(`- **Total Seeds Processed:** ${resultData.results.length}`);
  if (resultData.metadata.limit) {
    lines.push(`- **Result Limit per Seed:** Top ${resultData.metadata.limit}`);
  }
  lines.push('');

  for (const item of resultData.results) {
    lines.push(`## Seed: \`${item.seed}\` (${item.count} keywords)`);
    lines.push('');
    if (!item.keywords || item.keywords.length === 0) {
      lines.push('*No keyword suggestions found or search returned empty.*');
      lines.push('');
      continue;
    }

    lines.push('| # | Keyword | Difficulty (KD) | Volume | Updated |');
    lines.push('| :--- | :--- | :--- | :--- | :--- |');
    item.keywords.forEach((kw, i) => {
      lines.push(`| ${i + 1} | ${kw.keyword} | ${kw.difficulty || 'N/A'} | ${kw.volume || '-'} | ${kw.updated || '-'} |`);
    });
    lines.push('');
  }

  return lines.join('\n');
}
