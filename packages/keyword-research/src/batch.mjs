import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runKeywordGenerator } from './tools/generator.mjs';
import { runSerpChecker } from './tools/serp.mjs';
import { runKeywordDifficulty } from './tools/kd.mjs';
import { runWebsiteAuthorityChecker } from './tools/dr.mjs';
import { runBacklinkChecker } from './tools/backlinks.mjs';
import { runKeywordRankChecker } from './tools/rank.mjs';
import { runAiTracker } from './tools/ai.mjs';
import { runWebsiteTrafficChecker } from './tools/traffic.mjs';
import { readCache, writeCache } from './cache.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function runBatchOperations(page, pointer, batchFilePath, options = {}) {
  const absPath = resolve(process.cwd(), batchFilePath);
  const content = readFileSync(absPath, 'utf8');
  const operations = JSON.parse(content);

  if (!Array.isArray(operations)) {
    throw new Error('Batch file must contain a JSON array of operations');
  }

  const results = [];
  const delay = options.delay || 1500;
  const useCache = options.useCache !== false;

  for (let i = 0; i < operations.length; i++) {
    const op = operations[i];
    const tool = (op.tool || op.command || '').toLowerCase();
    const target = op.target || op.query || op.domain || op.seed || op.brand || '';
    const country = op.country || options.country || 'us';
    const limit = op.limit || options.limit || null;

    if (typeof options.onProgress === 'function') {
      options.onProgress(i + 1, operations.length, tool, target);
    }

    let opResult = null;

    try {
      if (useCache) {
        opResult = readCache(tool, target, country, op.extra || '');
      }

      if (!opResult) {
        switch (tool) {
          case 'serp':
            opResult = await runSerpChecker(page, pointer, target, country, limit || 10);
            break;
          case 'kd':
            opResult = await runKeywordDifficulty(page, pointer, target, country);
            break;
          case 'dr':
          case 'authority':
            opResult = await runWebsiteAuthorityChecker(page, pointer, target);
            break;
          case 'backlinks':
            opResult = await runBacklinkChecker(page, pointer, target, limit || 20);
            break;
          case 'rank':
            opResult = await runKeywordRankChecker(page, pointer, op.domain || target, op.keyword || op.extra || '', country);
            break;
          case 'traffic':
          case 'traffic-checker':
            opResult = await runWebsiteTrafficChecker(page, pointer, target, limit || 10);
            break;
          case 'ai':
          case 'ai-visibility':
          case 'ai-mode':
          case 'ai-overviews':
            opResult = await runAiTracker(page, pointer, target, tool, limit || 10);
            break;
          case 'generator':
            opResult = await runKeywordGenerator(page, pointer, target, country, limit);
            break;
          default:
            opResult = { error: `Unsupported tool: ${tool}` };
        }

        if (useCache && opResult && !opResult.error) {
          writeCache(tool, target, country, op.extra || '', opResult);
        }
      }

      results.push({ index: i + 1, tool, target, status: 'success', data: opResult });
    } catch (err) {
      results.push({ index: i + 1, tool, target, status: 'error', error: err.message });
    }

    if (i < operations.length - 1) {
      await sleep(delay);
    }
  }

  return {
    batchFile: batchFilePath,
    total: operations.length,
    completed: results.length,
    results
  };
}
