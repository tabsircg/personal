import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

export const TOOL_URLS = {
  generator: 'https://ahrefs.com/keyword-generator/',
  serp: 'https://ahrefs.com/serp-checker/',
  kd: 'https://ahrefs.com/keyword-difficulty/',
  dr: 'https://ahrefs.com/website-authority-checker/',
  backlinks: 'https://ahrefs.com/backlink-checker/',
  rank: 'https://ahrefs.com/keyword-rank-checker/',
  ai: 'https://ahrefs.com/ai-visibility-checker/',
  'ai-visibility': 'https://ahrefs.com/ai-visibility-checker/',
  'ai-mode': 'https://ahrefs.com/ai-mode-tracker/',
  'ai-overviews': 'https://ahrefs.com/ai-overviews-tracker/',
  traffic: 'https://ahrefs.com/traffic-checker/',
  'traffic-checker': 'https://ahrefs.com/traffic-checker/'
};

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

export function parseCliArgs() {
  const rawArgs = process.argv.slice(2);
  const headfulFromEnv = process.env.CLOAKB_HEADLESS === '0' || process.env.CLOAKB_HEADLESS === 'false';
  const portFromEnv = process.env.CLOAKB_PORT ? Number(process.env.CLOAKB_PORT) : 9337;
  const limitFromEnv = process.env.KEYWORD_LIMIT ? Number(process.env.KEYWORD_LIMIT) : null;

  const options = {
    command: '',
    target: '',
    extraTarget: '',
    seeds: [],
    country: 'us',
    limit: limitFromEnv,
    out: '',
    md: '',
    plan: false,
    useCache: true,
    headless: !headfulFromEnv,
    port: portFromEnv,
    delay: 1500
  };

  const positional = [];

  for (let i = 0; i < rawArgs.length; i++) {
    const arg = rawArgs[i];
    if (arg === '--country' && rawArgs[i + 1]) {
      options.country = rawArgs[i + 1].trim().toLowerCase();
      i++;
    } else if (arg === '--limit' && rawArgs[i + 1]) {
      options.limit = Number(rawArgs[i + 1]) || null;
      i++;
    } else if (arg === '--out' && rawArgs[i + 1]) {
      options.out = rawArgs[i + 1].trim();
      i++;
    } else if (arg === '--md' && rawArgs[i + 1]) {
      options.md = rawArgs[i + 1].trim();
      i++;
    } else if (arg === '--port' && rawArgs[i + 1]) {
      options.port = Number(rawArgs[i + 1]) || 9337;
      i++;
    } else if (arg === '--delay' && rawArgs[i + 1]) {
      options.delay = Number(rawArgs[i + 1]) || 1500;
      i++;
    } else if (arg === '--seeds' && rawArgs[i + 1]) {
      options.seeds = rawArgs[i + 1].split(',').map((s) => s.trim()).filter(Boolean);
      i++;
    } else if (arg === '--seeds-file' && rawArgs[i + 1]) {
      const filePath = resolve(process.cwd(), rawArgs[i + 1]);
      if (existsSync(filePath)) {
        const fileContent = readFileSync(filePath, 'utf8');
        options.seeds = fileContent.split('\n').map((l) => l.trim()).filter(Boolean);
      }
      i++;
    } else if (arg === '--plan') {
      options.plan = true;
    } else if (arg === '--no-cache' || arg === '--force') {
      options.useCache = false;
    } else if (arg === '--headless') {
      options.headless = true;
    } else if (arg === '--headful' || arg === '--no-headless') {
      options.headless = false;
    } else if (arg === '--help' || arg === '-h') {
      options.command = 'help';
    } else if (!arg.startsWith('-')) {
      positional.push(arg);
    }
  }

  const KNOWN_COMMANDS = [
    'help',
    'serp',
    'kd',
    'dr',
    'authority',
    'backlinks',
    'rank',
    'traffic',
    'traffic-checker',
    'ai',
    'ai-visibility',
    'ai-mode',
    'ai-overviews',
    'generator',
    'batch'
  ];

  if (positional.length > 0) {
    const first = positional[0].toLowerCase();
    if (KNOWN_COMMANDS.includes(first)) {
      if (first === 'authority') options.command = 'dr';
      else if (first === 'traffic-checker') options.command = 'traffic';
      else options.command = first;
      positional.shift();
    }
  }

  if (!options.command) {
    if (options.seeds.length > 0) {
      options.command = 'generator';
    } else if (positional.length > 0) {
      options.command = 'kd';
    } else {
      options.command = 'help';
    }
  }

  if (options.command === 'rank') {
    if (positional.length >= 2) {
      options.target = positional[0];
      options.extraTarget = positional.slice(1).join(' ').trim();
    } else if (positional.length === 1) {
      options.target = positional[0];
    }
  } else if (options.command === 'generator') {
    if (options.seeds.length > 0) {
      options.target = options.seeds[0];
    } else if (positional.length > 0) {
      options.seeds = positional.join(' ').split(',').map((s) => s.trim()).filter(Boolean);
      options.target = options.seeds[0] || '';
    }
  } else {
    if (positional.length > 0) {
      options.target = positional.join(' ').trim();
    }
  }

  if (!options.out && options.command !== 'help') {
    const sanitizedTarget = (options.target || 'output')
      .replace(/[^a-z0-9_-]+/gi, '-')
      .replace(/^-+|-+$/g, '')
      .toLowerCase();
    options.out = `temp/${options.command}-${sanitizedTarget || 'result'}.json`;
  }

  if (!options.md && options.out) {
    options.md = options.out.replace(/\.json$/i, '.md');
  }

  return options;
}
