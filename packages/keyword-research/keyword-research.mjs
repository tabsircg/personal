#!/usr/bin/env node

import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { parseConfig, resolveCountryName } from './src/config.mjs';
import { launchBrowserSession, navigateToGenerator, dismissCookieBanner, selectCountry } from './src/browser.mjs';
import { searchAndExtractKeywords } from './src/extractor.mjs';
import { formatMarkdownReport } from './src/formatter.mjs';
import { VisualPointer } from './src/pointer.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const config = parseConfig();

  if (!config.seeds.length) {
    console.error('Error: No seed keywords specified.');
    console.error('Usage: keyword-research --seeds "seed one,seed two" --country us --limit 10 --out temp/results.json');
    process.exit(1);
  }

  const countryName = resolveCountryName(config.country);
  console.log(`Starting keyword research for ${config.seeds.length} seed(s)...`);
  console.log(`Target Country: ${config.country.toUpperCase()} (${countryName})`);
  if (config.limit) console.log(`Limit: Top ${config.limit} results per seed`);
  console.log(`Output: ${config.out}`);

  const { browser, page, cleanup } = await launchBrowserSession(config.port, config.headless);

  try {
    const pointer = new VisualPointer(page);
    await pointer.install();

    await navigateToGenerator(page);
    await pointer.ensureOverlay();
    await dismissCookieBanner(page);
    await selectCountry(page, countryName);

    const fullDataset = {
      metadata: {
        scrapedAt: new Date().toISOString(),
        country: config.country,
        countryName,
        seeds: config.seeds,
        limit: config.limit
      },
      results: []
    };

    for (let i = 0; i < config.seeds.length; i++) {
      const seed = config.seeds[i];
      console.log(`\n[${i + 1}/${config.seeds.length}] Searching seed: "${seed}"`);

      const keywords = await searchAndExtractKeywords(page, seed, config.limit, pointer);
      console.log(`Extracted ${keywords.length} keywords for "${seed}"`);

      fullDataset.results.push({
        seed,
        country: config.country,
        count: keywords.length,
        keywords
      });

      if (i < config.seeds.length - 1) {
        await sleep(config.delay);
      }
    }

    const outJsonPath = resolve(process.cwd(), config.out);
    mkdirSync(dirname(outJsonPath), { recursive: true });
    writeFileSync(outJsonPath, JSON.stringify(fullDataset, null, 2), 'utf8');
    console.log(`\nStructured JSON written to: ${outJsonPath}`);

    if (config.md) {
      const mdContent = formatMarkdownReport(fullDataset);
      const outMdPath = resolve(process.cwd(), config.md);
      mkdirSync(dirname(outMdPath), { recursive: true });
      writeFileSync(outMdPath, mdContent, 'utf8');
      console.log(`Markdown report written to: ${outMdPath}`);
      console.log('\n' + mdContent);
    }
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    cleanup();
  }
}

main().catch((err) => {
  console.error('Keyword research execution failed:', err.message);
  process.exit(1);
});
