#!/usr/bin/env node

import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { parseCliArgs } from './src/config.mjs';
import { buildPlan } from './src/planner.mjs';
import { readCache, writeCache } from './src/cache.mjs';
import { launchBrowserSession } from './src/browser.mjs';
import { runSerpChecker } from './src/tools/serp.mjs';
import { runKeywordDifficulty } from './src/tools/kd.mjs';
import { runWebsiteAuthorityChecker } from './src/tools/dr.mjs';
import { runBacklinkChecker } from './src/tools/backlinks.mjs';
import { runKeywordRankChecker } from './src/tools/rank.mjs';
import { runAiTracker } from './src/tools/ai.mjs';
import { runWebsiteTrafficChecker } from './src/tools/traffic.mjs';
import { runKeywordGenerator } from './src/tools/generator.mjs';
import { runBatchOperations } from './src/batch.mjs';
import { formatFullMarkdownReport } from './src/formatter.mjs';
import { renderReport, renderHelp, renderPlan, renderError, TOOL_TITLES } from './src/ui/views.mjs';
import { createStatus } from './src/ui/status.mjs';

function writeOutputs(options, result) {
  const outJsonPath = resolve(process.cwd(), options.out);
  mkdirSync(dirname(outJsonPath), { recursive: true });
  writeFileSync(outJsonPath, JSON.stringify(result, null, 2), 'utf8');

  if (options.md) {
    const mdText = formatFullMarkdownReport(options.command, result);
    const outMdPath = resolve(process.cwd(), options.md);
    mkdirSync(dirname(outMdPath), { recursive: true });
    writeFileSync(outMdPath, mdText, 'utf8');
  }
}

async function main() {
  const startedAt = Date.now();
  const options = parseCliArgs();

  if (options.command === 'help' || !options.command) {
    console.log(renderHelp());
    process.exit(0);
  }

  if (options.plan) {
    console.log(renderPlan(buildPlan(options)));
    process.exit(0);
  }

  if (!options.target && options.command !== 'batch') {
    console.error(renderError('No target query, keyword, or domain specified.'));
    console.log(renderHelp());
    process.exit(1);
  }

  if (options.useCache && options.command !== 'batch') {
    const cachedData = readCache(options.command, options.target, options.country, options.extraTarget);
    if (cachedData) {
      writeOutputs(options, cachedData);
      console.log(
        renderReport(options.command, cachedData, {
          cached: true,
          durationMs: Date.now() - startedAt,
          jsonPath: options.out,
          mdPath: options.md
        })
      );
      return;
    }
  }

  const status = createStatus();
  status.start(`launching browser on :${options.port}`);

  let session;
  try {
    session = await launchBrowserSession(options.port, options.headless);
  } catch (err) {
    status.stop();
    throw err;
  }

  const { browser, page, pointer, cleanup } = session;
  const toolTitle = TOOL_TITLES[options.command] || options.command;
  status.update(`${toolTitle} · ${options.target}`);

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
      case 'traffic':
      case 'traffic-checker':
        result = await runWebsiteTrafficChecker(page, pointer, options.target, options.limit || 10);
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
        result = await runBatchOperations(page, pointer, options.target, {
          ...options,
          onProgress: (index, total, tool, target) =>
            status.update(`batch ${index}/${total} · ${tool} ${target}`)
        });
        break;
      default:
        throw new Error(`Unknown command: ${options.command}`);
    }

    if (result && !result.error && options.useCache && options.command !== 'batch') {
      writeCache(options.command, options.target, options.country, options.extraTarget, result);
    }

    writeOutputs(options, result);
    status.stop();
    console.log(
      renderReport(options.command, result, {
        cached: false,
        durationMs: Date.now() - startedAt,
        jsonPath: options.out,
        mdPath: options.md
      })
    );
  } finally {
    status.stop();
    if (browser) {
      await browser.close().catch(() => {});
    }
    cleanup();
  }
}

main().catch((err) => {
  console.error(renderError('Execution failed', err.message));
  process.exit(1);
});
