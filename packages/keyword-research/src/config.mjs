import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

export const TARGET_URL = 'https://ahrefs.com/keyword-generator/';

export const COUNTRY_MAP = {
  us: 'United States',
  uk: 'United Kingdom',
  gb: 'United Kingdom',
  ca: 'Canada',
  au: 'Australia',
  de: 'Germany',
  fr: 'France',
  es: 'Spain',
  it: 'Italy',
  nl: 'Netherlands',
  br: 'Brazil',
  in: 'India',
  mx: 'Mexico',
  jp: 'Japan',
  sg: 'Singapore',
  ae: 'United Arab Emirates',
  sa: 'Saudi Arabia',
  za: 'South Africa',
  nz: 'New Zealand',
  se: 'Sweden',
  ch: 'Switzerland',
  pl: 'Poland',
  tr: 'Turkey',
  id: 'Indonesia',
  ph: 'Philippines'
};

export function resolveCountryName(input) {
  const normalized = (input || 'us').toLowerCase();
  return COUNTRY_MAP[normalized] || input;
}

export function parseConfig() {
  const args = process.argv.slice(2);
  const limitFromEnv = process.env.KEYWORD_LIMIT ? Number(process.env.KEYWORD_LIMIT) : null;
  const headlessFromEnv = process.env.CLOAKB_HEADLESS ? /^(1|true|yes)$/i.test(process.env.CLOAKB_HEADLESS) : true;
  const portFromEnv = process.env.CLOAKB_PORT ? Number(process.env.CLOAKB_PORT) : 9337;

  const config = {
    seeds: [],
    country: 'us',
    out: 'temp/results.json',
    md: '',
    headless: headlessFromEnv,
    port: portFromEnv,
    delay: 2000,
    limit: limitFromEnv
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--seeds' && args[i + 1]) {
      config.seeds = args[i + 1].split(',').map((s) => s.trim()).filter(Boolean);
      i++;
    } else if (arg === '--seed' && args[i + 1]) {
      config.seeds.push(args[i + 1].trim());
      i++;
    } else if (arg === '--seeds-file' && args[i + 1]) {
      const filePath = resolve(process.cwd(), args[i + 1]);
      if (existsSync(filePath)) {
        const fileContent = readFileSync(filePath, 'utf8');
        const lines = fileContent.split('\n').map((l) => l.trim()).filter(Boolean);
        config.seeds.push(...lines);
      }
      i++;
    } else if (arg === '--country' && args[i + 1]) {
      config.country = args[i + 1].trim().toLowerCase();
      i++;
    } else if (arg === '--limit' && args[i + 1]) {
      config.limit = Number(args[i + 1]) || null;
      i++;
    } else if (arg === '--out' && args[i + 1]) {
      config.out = args[i + 1].trim();
      i++;
    } else if (arg === '--md' && args[i + 1]) {
      config.md = args[i + 1].trim();
      i++;
    } else if (arg === '--port' && args[i + 1]) {
      config.port = Number(args[i + 1]) || 9337;
      i++;
    } else if (arg === '--delay' && args[i + 1]) {
      config.delay = Number(args[i + 1]) || 2000;
      i++;
    } else if (arg === '--headful' || arg === '--no-headless') {
      config.headless = false;
    } else if (arg === '--headless') {
      config.headless = true;
    } else if (!arg.startsWith('-') && !config.seeds.length) {
      config.seeds = arg.split(',').map((s) => s.trim()).filter(Boolean);
    }
  }

  if (!config.md && config.out) {
    config.md = config.out.replace(/\.json$/i, '') + '.md';
  }

  return config;
}
