import chalk from 'chalk';

export const PALETTE = {
  accent: '#ff9e64',
  green: '#9ece6a',
  yellow: '#e0af68',
  orange: '#ff9e64',
  red: '#f7768e',
  cyan: '#7dcfff'
};

export const paint = {
  accent: chalk.hex(PALETTE.accent),
  good: chalk.hex(PALETTE.green),
  warn: chalk.hex(PALETTE.yellow),
  hot: chalk.hex(PALETTE.orange),
  bad: chalk.hex(PALETTE.red),
  info: chalk.hex(PALETTE.cyan),
  strong: chalk.bold,
  soft: chalk.dim
};

export const glyph = {
  railTop: '┌',
  rail: '│',
  railBottom: '└',
  dot: '·',
  bullet: '●',
  hook: '↳',
  up: '↑',
  down: '↓',
  check: '✓',
  cross: '✗',
  dash: '—',
  ruleChar: '─',
  gaugeOn: '━',
  gaugeCap: '╸',
  eighths: ['', '▏', '▎', '▍', '▌', '▋', '▊', '▉'],
  block: '█',
  sparks: ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█']
};

export function label(text) {
  return chalk.dim(String(text).toUpperCase());
}

export function spacedLabel(text) {
  return chalk.dim(String(text).toUpperCase().split('').join(' '));
}

export function muted(text) {
  return chalk.dim(text);
}

export function value(text) {
  return chalk.bold(text);
}

export function none() {
  return chalk.dim(glyph.dash);
}

export function kdBand(score) {
  const n = Number(score);
  if (!Number.isFinite(n)) return { name: 'unknown', paint: paint.soft };
  if (n <= 10) return { name: 'easy', paint: paint.good };
  if (n <= 30) return { name: 'medium', paint: paint.warn };
  if (n <= 70) return { name: 'hard', paint: paint.hot };
  return { name: 'super hard', paint: paint.bad };
}

export function competitionPaint(dr) {
  const n = Number(dr);
  if (!Number.isFinite(n)) return paint.soft;
  if (n < 20) return paint.good;
  if (n < 50) return paint.warn;
  if (n < 70) return paint.hot;
  return paint.bad;
}

export function difficultyWordPaint(word) {
  const normalized = String(word || '').toLowerCase();
  if (normalized === 'easy') return paint.good;
  if (normalized === 'medium') return paint.warn;
  if (normalized === 'hard') return paint.bad;
  return paint.soft;
}

export function rankPaint(position) {
  const n = Number(String(position).replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(n) || n === 0) return paint.soft;
  if (n <= 3) return paint.good;
  if (n <= 10) return paint.warn;
  return paint.hot;
}
