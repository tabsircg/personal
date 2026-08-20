import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createHash } from 'node:crypto';

const DEFAULT_TTL_MS = 60 * 60 * 1000;
const CACHE_DIR = resolve(process.cwd(), 'temp/.cache');

function getCacheKey(tool, query, country = 'us', extra = '') {
  const normalized = `${tool}:${(query || '').trim().toLowerCase()}:${(country || 'us').toLowerCase()}:${(extra || '').trim().toLowerCase()}`;
  return createHash('sha256').update(normalized).digest('hex');
}

export function readCache(tool, query, country = 'us', extra = '', ttlMs = DEFAULT_TTL_MS) {
  try {
    const key = getCacheKey(tool, query, country, extra);
    const filePath = join(CACHE_DIR, `${key}.json`);

    if (!existsSync(filePath)) {
      return null;
    }

    const raw = readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);

    if (!parsed || !parsed.timestamp || !parsed.data) {
      return null;
    }

    if (Date.now() - parsed.timestamp > ttlMs) {
      return null;
    }

    return parsed.data;
  } catch {
    return null;
  }
}

export function writeCache(tool, query, country = 'us', extra = '', data = null) {
  if (!data) return;

  try {
    mkdirSync(CACHE_DIR, { recursive: true });
    const key = getCacheKey(tool, query, country, extra);
    const filePath = join(CACHE_DIR, `${key}.json`);

    const payload = {
      timestamp: Date.now(),
      key: `${tool}:${query}:${country}:${extra}`,
      data
    };

    writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf8');
  } catch {}
}
