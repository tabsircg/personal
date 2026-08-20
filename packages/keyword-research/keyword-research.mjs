#!/usr/bin/env node

import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { parseCliArgs } from './src/config.mjs';
import { generatePlan } from './src/planner.mjs';
import { readCache, writeCache } from './src/cache.mjs';
import { launchBrowserSession } from './src/browser.mjs';
import { runSerpChecker } from './src/tools/serp.mjs';
import { runKeywordDifficulty } from './src/tools/kd.mjs';
import { runWebsiteAuthorityChecker } from './src/tools/dr.mjs';
import { runBacklinkChecker } from './src/tools/backlinks.mjs';
import { runKeywordRankChecker } from './src/tools/rank.mjs';
import { runAiTracker } from './src/tools/ai.mjs';
import { runKeywordGenerator } from './src/tools/generator.mjs';
import { runBatchOperations } from './src/batch.mjs';
import { formatStdoutVerdict, formatFullMarkdownReport } from './src/formatter.mjs';

function printHelp() {
  console.log(`
kwr — Ahrefs Free SEO Tools Suite CLI

Usage:
  kwr <command> <target> [options]

Commands:
  serp <keyword>                Top Google results with DR, UR, backlinks, traffic
  kd <keyword>                  Keyword Difficulty (0-100 score + referring domains)
  dr <domain>                   Website Authority Checker (Domain Rating + linking sites)
  backlinks <domain|url>        Backlink profile & top 20 backlinks
  rank <domain> <keyword>       Google ranking position for domain on keyword
  ai <brand>                    AI brand visibility & model citation breakdown
  generator <seed>              Free keyword ideas & volume
  batch <plan.json>             Execute JSON operation list in single browser session

Options:
  --country <code>              Target country code (default: us)
  --limit <N>                   Limit output rows (default: 10)
  --out <path>                  Output JSON file path (default: temp/<cmd>-<target>.json)
  --md <path>                   Output Markdown report path (default: temp/<cmd>-<target>.md)
  --plan                        Dry-run estimation without launching browser
  --no-cache                    Bypass disk cache
  --headless                    Run browser headless in background
  --headful                     Run browser visible (default during development)
`);
}

async function main() {
  const options = parseCliArgs();

  if (options.command === 'help' || !options.command) {
    printHelp();
    process.exit(0);
  }

  if (options.plan) {
    const planText = generatePlan(options);
    console.log(planText);
    process.exit(0);
  }

  if (!options.target && options.command !== 'batch') {
    console.error('Error: No target query, keyword, or domain specified.');
    printHelp();
    process.exit(1);
  }

  if (options.useCache && options.command !== 'batch') {
    const cachedData = readCache(options.command, options.target, options.country, options.extraTarget);
    if (cachedData) {
      const outJsonPath = resolve(process.cwd(), options.out);
      mkdirSync(dirname(outJsonPath), { recursive: true });
      writeFileSync(outJsonPath, JSON.stringify(cachedData, null, 2), 'utf8');

      if (options.md) {
        const mdText = formatFullMarkdownReport(options.command, cachedData);
        const outMdPath = resolve(process.cwd(), options.md);
        mkdirSync(dirname(outMdPath), { recursive: true });
        writeFileSync(outMdPath, mdText, 'utf8');
      }

      console.log(formatStdoutVerdict(options.command, cachedData));
      return;
    }
  }

  const { browser, page, pointer, cleanup } = await launchBrowserSession(options.port, options.headless);

  try {
    let result = null;

    switch (options.command) {
      case 'serp':
        result = await runSerpChecker(page, pointer, options.target, options.country, options.limit || 10);
        break;
      case 'kd':
        result = await runKeywordDifficulty(page, pointer, options.target, options.country);
        break;
      case 'dr':
      case 'authority':
        result = await runWebsiteAuthorityChecker(page, pointer, options.target);
        break;
      case 'backlinks':
        result = await runBacklinkChecker(page, pointer, options.target, options.limit || 20);
        break;
      case 'rank':
        result = await runKeywordRankChecker(page, pointer, options.target, options.extraTarget, options.country);
        break;
      case 'ai':
      case 'ai-visibility':
      case 'ai-mode':
      case 'ai-overviews':
        result = await runAiTracker(page, pointer, options.target, options.command, options.limit || 10);
        break;
      case 'generator': {
        const kws = await runKeywordGenerator(page, pointer, options.target, options.country, options.limit);
        result = { seed: options.target, country: options.country, count: kws.length, keywords: kws };
        break;
      }
      case 'batch':
        result = await runBatchOperations(page, pointer, options.target, options);
        break;
      default:
        throw new Error(`Unknown command: ${options.command}`);
    }

    if (result && !result.error && options.useCache && options.command !== 'batch') {
      writeCache(options.command, options.target, options.country, options.extraTarget, result);
    }

    const outJsonPath = resolve(process.cwd(), options.out);
    mkdirSync(dirname(outJsonPath), { recursive: true });
    writeFileSync(outJsonPath, JSON.stringify(result, null, 2), 'utf8');

    if (options.md) {
      const mdText = formatFullMarkdownReport(options.command, result);
      const outMdPath = resolve(process.cwd(), options.md);
      mkdirSync(dirname(outMdPath), { recursive: true });
      writeFileSync(outMdPath, mdText, 'utf8');
    }

    console.log(formatStdoutVerdict(options.command, result));
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    cleanup();
  }
}

main().catch((err) => {
  console.error('Execution error:', err.message);
  process.exit(1);
});
