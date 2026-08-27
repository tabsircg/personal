import chalk from 'chalk';
import {
  frame,
  table,
  statRow,
  gauge,
  bar,
  sparkline,
  sectionRule,
  contentWidth,
  clip,
  pad,
  cell,
  spread
} from './primitives.mjs';
import {
  paint,
  glyph,
  label,
  value,
  muted,
  none,
  kdBand,
  competitionPaint,
  difficultyWordPaint,
  rankPaint
} from './theme.mjs';

export const TOOL_TITLES = {
  serp: 'serp checker',
  kd: 'keyword difficulty',
  dr: 'authority checker',
  authority: 'authority checker',
  backlinks: 'backlink checker',
  rank: 'rank checker',
  traffic: 'traffic checker',
  'traffic-checker': 'traffic checker',
  ai: 'ai visibility',
  'ai-visibility': 'ai visibility',
  'ai-mode': 'ai mode tracker',
  'ai-overviews': 'ai overviews tracker',
  generator: 'keyword ideas',
  batch: 'batch runner'
};

const GAUGE_WIDTH = 34;
const BAR_WIDTH = 22;

function metric(raw) {
  if (raw === 0) return '0';
  if (raw == null) return null;
  const text = String(raw).trim();
  if (!text || text === '-' || text === glyph.dash) return null;
  if (text.length > 16) return null;
  return text;
}

function show(raw) {
  const text = metric(raw);
  return text == null ? none() : text;
}

function showValue(raw) {
  const text = metric(raw);
  return text == null ? none() : value(text);
}

function parseCompact(raw) {
  const text = String(raw ?? '').trim().replace(/[,$]/g, '');
  const match = text.match(/^([\d.]+)\s*([KMB])?$/i);
  if (!match) return NaN;
  const multipliers = { K: 1e3, M: 1e6, B: 1e9 };
  const unit = (match[2] || '').toUpperCase();
  return Number(match[1]) * (multipliers[unit] || 1);
}

function hostPath(url) {
  return String(url || '')
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/$/, '');
}

function pathOnly(url) {
  try {
    const parsed = new URL(url);
    return parsed.pathname === '/' ? '/' : parsed.pathname.replace(/\/$/, '');
  } catch {
    return hostPath(url);
  }
}

function quoted(text) {
  return `“${text}”`;
}

function wrapJoin(items, width) {
  const lines = [];
  let current = '';
  let currentWidth = 0;
  for (const item of items) {
    const addition = (current ? 3 : 0) + item.length;
    if (current && currentWidth + addition > width) {
      lines.push(current);
      current = '';
      currentWidth = 0;
    }
    current += (current ? muted(' · ') : '') + item;
    currentWidth += current ? addition : item.length;
  }
  if (current) lines.push(current);
  return lines;
}

function formatDuration(ms) {
  if (ms == null || ms < 100) return null;
  const seconds = ms / 1000;
  if (seconds < 1) return `${seconds.toFixed(2)}s`;
  if (seconds < 10) return `${seconds.toFixed(1)}s`;
  return `${Math.round(seconds)}s`;
}

function outputBadge(jsonPath, mdPath) {
  if (!jsonPath) return null;
  if (mdPath && mdPath === jsonPath.replace(/\.json$/i, '.md')) {
    return muted(jsonPath.replace(/\.json$/i, '.{json,md}'));
  }
  return muted([jsonPath, mdPath].filter(Boolean).join(' · '));
}

function reportMeta(data, meta) {
  const items = [];
  if (data && data.country) items.push(muted(String(data.country).toUpperCase()));
  if (meta.cached != null) items.push(meta.cached ? paint.accent('cached') : muted('live'));
  const duration = formatDuration(meta.durationMs);
  if (duration) items.push(muted(duration));
  return items;
}

function serpBody(data, width) {
  const entries = data.entries || [];
  const rows = entries.map((entry) => {
    const dr = metric(entry.dr);
    const domain = entry.domain || hostPath(entry.url);
    const title = entry.title ? muted('  ' + entry.title) : '';
    return [
      muted('#') + entry.position,
      dr == null ? none() : competitionPaint(dr)(chalk.bold(dr)),
      show(entry.ur),
      show(entry.backlinks),
      show(entry.domains),
      show(entry.traffic),
      chalk.bold(domain) + title
    ];
  });
  return [
    value(quoted(data.query)),
    '',
    ...table({
      width,
      columns: [
        { label: '#', align: 'right' },
        { label: 'dr', align: 'right' },
        { label: 'ur', align: 'right' },
        { label: 'backlinks', align: 'right' },
        { label: 'domains', align: 'right' },
        { label: 'traffic', align: 'right' },
        { label: 'result', flex: true }
      ],
      rows
    })
  ];
}

function kdBody(data, width) {
  const band = kdBand(data.kd);
  const score = Number(data.kd);
  const domains = metric(data.referringDomainsNeeded) ?? '0';
  return [
    value(quoted(data.query)),
    '',
    label('difficulty score'),
    `${band.paint(chalk.bold(String(data.kd)))} ${muted('/ 100')}   ${band.paint(glyph.bullet + ' ' + band.name)}`,
    gauge(Number.isFinite(score) ? score : 0, 100, Math.min(GAUGE_WIDTH, width), band.paint),
    '',
    `${value('~' + domains)} ${muted('referring domains needed to rank in the top 10')}`
  ];
}

function drBody(data, width) {
  const score = Number(data.dr);
  return [
    value(data.domain),
    '',
    label('domain rating'),
    `${paint.accent(chalk.bold(String(data.dr)))} ${muted('/ 100')}`,
    gauge(Number.isFinite(score) ? score : 0, 100, Math.min(GAUGE_WIDTH, width), paint.accent),
    '',
    ...statRow(
      [
        { label: 'linking websites', value: showValue(data.linkingWebsites) },
        { label: 'backlinks', value: showValue(data.backlinks) },
        { label: 'dofollow domains', value: showValue(data.dofollowRefdomainsPercent) }
      ],
      width
    )
  ];
}

function backlinksBody(data, width) {
  const lines = [
    value(data.target),
    '',
    ...statRow(
      [
        { label: 'domain rating', value: paint.accent(chalk.bold(String(data.dr ?? glyph.dash))) },
        {
          label: 'backlinks',
          value: showValue(data.backlinks),
          sub: metric(data.backlinksDofollow) ? muted(data.backlinksDofollow) : ''
        },
        {
          label: 'referring domains',
          value: showValue(data.referringDomains),
          sub: metric(data.domainsDofollow) ? muted(data.domainsDofollow) : ''
        }
      ],
      width
    )
  ];
  const backlinks = data.topBacklinks || [];
  if (backlinks.length > 0) {
    lines.push('', sectionRule('top backlinks', width), '');
    backlinks.forEach((link, index) => {
      const dr = metric(link.dr);
      const drCell = pad(dr == null ? glyph.dash : String(dr), 3, 'right');
      lines.push(`${dr == null ? muted(drCell) : value(drCell)}  ${clip(link.title || hostPath(link.referringPage), width - 5)}`);
      const anchor = link.anchor ? muted(' · ') + paint.info(quoted(link.anchor)) : '';
      lines.push(`     ${muted(glyph.hook + ' ' + hostPath(link.referringPage))}${anchor}`);
      if (index < backlinks.length - 1) lines.push('');
    });
  }
  return lines;
}

function rankBody(data, width) {
  const rankText = metric(data.rank);
  const painter = rankPaint(data.rank);
  const lines = [
    value(data.domain) + muted('  ranking for  ') + value(quoted(data.keyword)),
    '',
    label('position'),
    rankText == null ? none() : painter(chalk.bold(rankText))
  ];
  if (data.rankingUrl) {
    lines.push(muted(glyph.hook + ' ' + hostPath(data.rankingUrl)));
  }
  lines.push(
    '',
    ...statRow(
      [
        { label: 'search volume', value: showValue(data.volume) },
        { label: 'est. traffic', value: showValue(data.traffic) }
      ],
      width
    )
  );
  return lines;
}

function trendLine(history, width) {
  const values = history.map((point) => point.traffic).filter((n) => Number.isFinite(n));
  if (values.length < 2) return null;
  const spark = sparkline(values);
  const first = values[0];
  const last = values[values.length - 1];
  const pct = first > 0 ? ((last - first) / first) * 100 : 0;
  const rising = pct >= 0;
  const deltaPaint = rising ? paint.good : paint.bad;
  const arrow = rising ? glyph.up : glyph.down;
  const delta = deltaPaint(`${arrow} ${rising ? '+' : ''}${pct.toFixed(1)}%`);
  const months = history
    .map((point) => new Date(point.date))
    .filter((date) => !Number.isNaN(date.getTime()));
  let span = '';
  if (months.length >= 2) {
    const formatMonth = (date) =>
      date.toLocaleString('en-US', { month: 'short' }).toLowerCase();
    span = muted(`${formatMonth(months[0])} – ${formatMonth(months[months.length - 1])}`);
  }
  return spread(`${paint.accent(spark)}  ${delta}`, span, width);
}

function trafficBody(data, width) {
  const lines = [
    value(data.target),
    '',
    ...statRow(
      [
        { label: 'monthly organic traffic', value: showValue(data.monthlyTraffic) },
        { label: 'traffic value', value: showValue(data.trafficValue), sub: muted('per month') }
      ],
      width
    )
  ];
  const trend = trendLine(data.history || [], width);
  if (trend) {
    lines.push('', sectionRule('six month trend', width), '', trend);
  }
  const countries = data.topCountries || [];
  if (countries.length > 0) {
    lines.push('', sectionRule('top countries', width), '');
    const shares = countries.map((country) => parseFloat(country.share) || 0);
    const maxShare = Math.max(...shares, 1);
    countries.forEach((country, i) => {
      const name = cell(country.countryName || String(country.country).toUpperCase(), 20);
      const filled = pad(bar(shares[i] / maxShare, BAR_WIDTH), BAR_WIDTH);
      lines.push(`${name}  ${paint.accent(filled)}  ${pad(muted(country.share), 6, 'right')}`);
    });
  }
  const keywords = data.topKeywords || [];
  if (keywords.length > 0) {
    lines.push('', sectionRule('top keywords', width), '');
    lines.push(
      ...table({
        width,
        columns: [
          { label: 'pos', align: 'right' },
          { label: 'keyword', flex: true },
          { label: 'traffic', align: 'right' }
        ],
        rows: keywords.map((keyword) => [
          rankPaint(keyword.position)('#' + keyword.position),
          keyword.keyword,
          showValue(keyword.trafficFormatted)
        ])
      })
    );
  }
  const pages = data.topPages || [];
  if (pages.length > 0) {
    lines.push('', sectionRule('top pages', width), '');
    lines.push(
      ...table({
        width,
        columns: [
          { label: 'page', flex: true },
          { label: 'traffic', align: 'right' },
          { label: 'share', align: 'right' }
        ],
        rows: pages.map((page) => [
          chalk.bold(pathOnly(page.url)),
          show(page.trafficFormatted),
          muted(page.share || glyph.dash)
        ])
      })
    );
  }
  return lines;
}

function prettyModel(name) {
  return String(name)
    .replace(/_Keywords$/i, ' · keywords')
    .replace(/^Chatgpt$/i, 'ChatGPT')
    .replace(/^GoogleAIOverviews/, 'Google AI Overviews')
    .replace(/^GoogleAIMode/, 'Google AI Mode');
}

function aiBody(data, width) {
  const lines = [value(data.brand), '', label('total ai citations')];
  const total = metric(data.totalAiCitations);
  lines.push(total == null ? none() : paint.accent(chalk.bold(total)));
  const models = (data.citationsByModel || [])
    .map((entry) => ({
      name: prettyModel(entry.model),
      display: metric(entry.count),
      count: parseCompact(entry.count)
    }))
    .filter((entry) => Number.isFinite(entry.count))
    .sort((a, b) => b.count - a.count);
  if (models.length > 0) {
    lines.push('', sectionRule('citations by model', width), '');
    const nameWidth = Math.min(
      32,
      Math.max(...models.map((model) => model.name.length))
    );
    const maxCount = Math.max(...models.map((model) => model.count));
    for (const model of models) {
      const filled = pad(bar(model.count / maxCount, BAR_WIDTH), BAR_WIDTH);
      lines.push(
        `${cell(model.name, nameWidth)}  ${paint.accent(filled)}  ${pad(value(model.display), 7, 'right')}`
      );
    }
  }
  const topics = [...new Set((data.topTopics || []).map((topic) => topic.topic).filter(Boolean))];
  if (topics.length > 0) {
    lines.push('', sectionRule('top topics', width), '');
    lines.push(...wrapJoin(topics, width));
  }
  const domains = data.citingDomains || [];
  if (domains.length > 0) {
    lines.push('', sectionRule('top citing domains', width), '');
    lines.push(
      ...table({
        width,
        columns: [
          { label: 'domain', flex: true },
          { label: 'citations', align: 'right' }
        ],
        rows: domains.map((domain) => [chalk.bold(domain.domain), showValue(domain.citations)])
      })
    );
  }
  return lines;
}

function generatorBody(data, width) {
  const keywords = Array.isArray(data) ? data : data.keywords || [];
  const seed = Array.isArray(data) ? '' : data.seed || data.target || '';
  const lines = [];
  if (seed) {
    lines.push(value(quoted(seed)) + muted(`  ${keywords.length} ideas`), '');
  }
  lines.push(
    ...table({
      width,
      columns: [
        { label: '#', align: 'right' },
        { label: 'keyword', flex: true },
        { label: 'difficulty' },
        { label: 'volume', align: 'right' },
        { label: 'updated', align: 'right' }
      ],
      rows: keywords.map((keyword, index) => {
        const word = metric(keyword.difficulty);
        const painter = difficultyWordPaint(word);
        return [
          muted(String(index + 1)),
          keyword.keyword,
          word == null ? none() : painter(glyph.bullet + ' ' + word.toLowerCase()),
          show(keyword.volume),
          muted(metric(keyword.updated) ?? glyph.dash)
        ];
      })
    })
  );
  return lines;
}

export function summarize(tool, data) {
  if (!data || data.error) return data?.error || 'no data';
  switch (tool) {
    case 'kd':
      return `kd ${data.kd} · ${kdBand(data.kd).name} · ~${data.referringDomainsNeeded} rd needed`;
    case 'serp':
      return `${(data.entries || []).length} results`;
    case 'dr':
    case 'authority':
      return `dr ${data.dr} · ${metric(data.linkingWebsites) ?? '?'} linking sites`;
    case 'backlinks':
      return `dr ${data.dr} · ${metric(data.backlinks) ?? '?'} backlinks · ${metric(data.referringDomains) ?? '?'} domains`;
    case 'rank':
      return `${metric(data.rank) ?? 'not found'}${data.rankingUrl ? ' · ' + pathOnly(data.rankingUrl) : ''}`;
    case 'traffic':
    case 'traffic-checker':
      return `${metric(data.monthlyTraffic) ?? '?'}/mo · ${metric(data.trafficValue) ?? '?'} value`;
    case 'ai':
    case 'ai-visibility':
    case 'ai-mode':
    case 'ai-overviews':
      return `${metric(data.totalAiCitations) ?? '?'} citations`;
    case 'generator': {
      const count = Array.isArray(data) ? data.length : (data.keywords || []).length;
      return `${count} ideas`;
    }
    default:
      return 'done';
  }
}

function batchBody(data, width) {
  const failed = (data.results || []).filter((result) => result.status !== 'success').length;
  const headline =
    value(`${data.completed}/${data.total}`) +
    muted(' operations') +
    (failed > 0 ? '  ' + paint.bad(`${failed} failed`) : '');
  const lines = [headline, ''];
  const toolWidth = Math.max(4, ...(data.results || []).map((result) => result.tool.length));
  for (const result of data.results || []) {
    const ok = result.status === 'success';
    const mark = ok ? paint.good(glyph.check) : paint.bad(glyph.cross);
    const summary = ok ? muted(summarize(result.tool, result.data)) : paint.bad(clip(result.error || 'failed', 40));
    lines.push(
      `${mark}  ${pad(result.tool, toolWidth)}  ${cell(chalk.bold(result.target), 26)}  ${summary}`
    );
  }
  return lines;
}

const BODY_BUILDERS = {
  serp: serpBody,
  kd: kdBody,
  dr: drBody,
  authority: drBody,
  backlinks: backlinksBody,
  rank: rankBody,
  traffic: trafficBody,
  'traffic-checker': trafficBody,
  ai: aiBody,
  'ai-visibility': aiBody,
  'ai-mode': aiBody,
  'ai-overviews': aiBody,
  generator: generatorBody,
  batch: batchBody
};

export function renderReport(command, data, meta = {}) {
  const width = contentWidth();
  const builder = BODY_BUILDERS[command];
  const body = builder
    ? builder(data, width)
    : [clip(JSON.stringify(data), width * 4)];
  return frame({
    tool: TOOL_TITLES[command] || command,
    meta: reportMeta(data, meta),
    body,
    footer: [outputBadge(meta.jsonPath, meta.mdPath)]
  });
}

const COMMAND_HELP = [
  ['serp <keyword>', 'top google results with dr, ur, backlinks, traffic'],
  ['kd <keyword>', 'keyword difficulty score + referring domains needed'],
  ['dr <domain>', 'domain rating + linking websites'],
  ['backlinks <domain|url>', 'backlink profile + top referring pages'],
  ['rank <domain> <keyword>', 'google ranking position for a domain'],
  ['traffic <domain|url>', 'monthly organic traffic, countries, top pages'],
  ['ai <brand>', 'ai citations by model (also ai-mode, ai-overviews)'],
  ['generator <seed>', 'keyword ideas with volume + difficulty'],
  ['batch <plan.json>', 'run an operation list in one browser session']
];

const OPTION_HELP = [
  ['--country <code>', 'target country code', 'us'],
  ['--limit <n>', 'max rows in output', '10'],
  ['--out <path>', 'json output path', 'temp/<cmd>-<target>.json'],
  ['--md <path>', 'markdown report path', 'temp/<cmd>-<target>.md'],
  ['--plan', 'dry-run estimate, no browser', ''],
  ['--no-cache', 'bypass the 1h disk cache', ''],
  ['--headless', 'run browser in background', 'default'],
  ['--headful', 'run browser visible', ''],
  ['--port <n>', 'cdp port for isolation', '9337']
];

export function renderHelp() {
  const width = contentWidth();
  const body = [];
  body.push(label('usage'));
  body.push(`kwr ${paint.accent('<command>')} ${muted('<target> [options]')}`);
  body.push('', sectionRule('commands', width), '');
  const commandWidth = Math.max(...COMMAND_HELP.map(([usage]) => usage.length));
  for (const [usage, description] of COMMAND_HELP) {
    const [name, ...args] = usage.split(' ');
    const styled = paint.accent(name) + (args.length ? ' ' + muted(args.join(' ')) : '');
    body.push(`${pad(styled, commandWidth)}  ${description}`);
  }
  body.push('', sectionRule('options', width), '');
  const optionWidth = Math.max(...OPTION_HELP.map(([flag]) => flag.length));
  for (const [flag, description, fallback] of OPTION_HELP) {
    const suffix = fallback ? muted(`  ${glyph.dot} ${fallback}`) : '';
    body.push(`${pad(value(flag), optionWidth)}  ${description}${suffix}`);
  }
  body.push('', sectionRule('examples', width), '');
  body.push(muted('$ ') + 'kwr serp ' + quoted('mvp development service'));
  body.push(muted('$ ') + 'kwr traffic ahrefs.com --limit 10');
  body.push(muted('$ ') + 'kwr rank tabsircg.com ' + quoted('hire next.js developer'));
  return frame({ tool: 'ahrefs free seo tools', body });
}

export function renderPlan(plan) {
  const width = contentWidth();
  const labelWidth = 9;
  const row = (name, text) => `${pad(label(name), labelWidth)}  ${text}`;
  const body = [
    value(`kwr ${plan.command} ${quoted(plan.target)}`) + muted(`  ${String(plan.country).toUpperCase()}`),
    '',
    row('cache', plan.cached ? paint.good('hit — served instantly') : muted('miss — live browser run')),
    row('browser', plan.browserNeeded ? `required ${muted('· 1 session')}` : muted('not needed')),
    row('estimate', value(`~${plan.totalEtaSec}s`) + muted(' wall clock'))
  ];
  return frame({ tool: 'plan · dry run', body });
}

export function renderError(message, hint = '') {
  const lines = [`${paint.bad(glyph.cross)} ${chalk.bold(message)}`];
  if (hint) lines.push(`  ${muted(hint)}`);
  return lines.join('\n');
}
