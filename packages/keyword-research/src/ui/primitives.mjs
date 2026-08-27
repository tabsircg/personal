import chalk from 'chalk';
import stringWidth from 'string-width';
import { glyph, label, spacedLabel } from './theme.mjs';

const ANSI_TOKEN = /(\u001b\[[0-9;]*m)/;

export function contentWidth() {
  const columns = process.stdout.columns || 100;
  return Math.max(56, Math.min(columns - 4, 92));
}

export function clip(text, max) {
  if (max <= 0) return '';
  if (stringWidth(text) <= max) return text;
  const tokens = String(text).split(ANSI_TOKEN);
  let out = '';
  let used = 0;
  let sawAnsi = false;
  for (const token of tokens) {
    if (token.startsWith('\u001b[')) {
      out += token;
      sawAnsi = true;
      continue;
    }
    for (const ch of token) {
      const w = stringWidth(ch);
      if (used + w > max - 1) {
        out += '…';
        return sawAnsi ? out + '\u001b[0m' : out;
      }
      out += ch;
      used += w;
    }
  }
  return out;
}

export function pad(text, width, align = 'left') {
  const gap = Math.max(0, width - stringWidth(text));
  if (align === 'right') return ' '.repeat(gap) + text;
  if (align === 'center') {
    const left = Math.floor(gap / 2);
    return ' '.repeat(left) + text + ' '.repeat(gap - left);
  }
  return text + ' '.repeat(gap);
}

export function cell(text, width, align) {
  return pad(clip(text, width), width, align);
}

export function spread(left, right, width) {
  const gap = Math.max(2, width - stringWidth(left) - stringWidth(right));
  return left + ' '.repeat(gap) + right;
}

export function sectionRule(title, width) {
  const heading = spacedLabel(title);
  const head = chalk.dim(glyph.ruleChar.repeat(2)) + ' ' + heading + ' ';
  const rest = Math.max(0, width - stringWidth(head));
  return head + chalk.dim(glyph.ruleChar.repeat(rest));
}

export function hairline(width) {
  return chalk.dim(glyph.ruleChar.repeat(width));
}

export function bar(fraction, width) {
  const clamped = Math.max(0, Math.min(1, fraction));
  const cells = clamped * width;
  let full = Math.floor(cells);
  let eighth = Math.round((cells - full) * 8);
  if (eighth === 8) {
    full += 1;
    eighth = 0;
  }
  let out = glyph.block.repeat(Math.min(full, width));
  if (eighth > 0 && full < width) out += glyph.eighths[eighth];
  if (!out && clamped > 0) out = glyph.eighths[1];
  return out;
}

export function sparkline(values) {
  const nums = values.filter((v) => Number.isFinite(v));
  if (nums.length === 0) return '';
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  if (max === min) return glyph.sparks[3].repeat(values.length);
  return values
    .map((v) => glyph.sparks[Math.min(7, Math.floor(((v - min) / (max - min)) * 7.999))])
    .join('');
}

export function gauge(current, max, width, paintFn) {
  const fraction = Math.max(0, Math.min(1, max > 0 ? current / max : 0));
  const filled = Math.max(1, Math.round(fraction * width));
  const on = glyph.gaugeOn.repeat(filled - 1) + glyph.gaugeCap;
  const off = glyph.ruleChar.repeat(width - filled);
  return paintFn(on) + chalk.dim(off);
}

export function statRow(stats, width, gap = 5) {
  const columns = stats.map((stat) => ({
    label: label(stat.label),
    value: stat.value,
    sub: stat.sub || ''
  }));
  const widths = columns.map((column) =>
    Math.max(stringWidth(column.label), stringWidth(column.value), stringWidth(column.sub))
  );
  const joiner = ' '.repeat(gap);
  const build = (key) =>
    columns.map((column, i) => pad(column[key], widths[i])).join(joiner).trimEnd();
  const lines = [build('label'), build('value')];
  if (columns.some((column) => column.sub)) lines.push(build('sub'));
  return lines.map((line) => clip(line, width));
}

export function table({ columns, rows, width, gap = 2 }) {
  const naturals = columns.map((column, i) => {
    const contentMax = rows.reduce((acc, row) => Math.max(acc, stringWidth(row[i] ?? '')), 0);
    return Math.max(stringWidth(column.label), contentMax);
  });
  const widths = columns.map((column, i) =>
    column.max ? Math.min(naturals[i], column.max) : naturals[i]
  );
  const flexIndex = columns.findIndex((column) => column.flex);
  if (flexIndex >= 0) {
    const fixed = widths.reduce((acc, w, i) => (i === flexIndex ? acc : acc + w), 0);
    const gaps = gap * (columns.length - 1);
    widths[flexIndex] = Math.max(8, Math.min(widths[flexIndex], width - fixed - gaps));
  }
  const used = widths.reduce((acc, w) => acc + w, 0) + gap * (columns.length - 1);
  const joiner = ' '.repeat(gap);
  const lines = [];
  lines.push(
    columns.map((column, i) => pad(label(column.label), widths[i], column.align)).join(joiner)
  );
  lines.push(hairline(Math.min(used, width)));
  for (const row of rows) {
    lines.push(
      columns
        .map((column, i) => cell(row[i] ?? '', widths[i], column.align))
        .join(joiner)
        .trimEnd()
    );
  }
  return lines;
}

export function frame({ tool, meta = [], body = [], footer = [] }) {
  const width = contentWidth();
  const rail = chalk.dim(glyph.rail);
  const lines = [];
  const title = chalk.bold('kwr') + ' ' + chalk.dim(glyph.dot) + ' ' + chalk.dim(tool);
  const right = meta.filter(Boolean).join(chalk.dim(' ' + glyph.dot + ' '));
  lines.push(chalk.dim(glyph.railTop) + '  ' + (right ? spread(title, right, width) : title));
  lines.push(rail);
  for (const line of body) {
    lines.push(line === '' ? rail : rail + '  ' + clip(line, width));
  }
  lines.push(rail);
  const footerText = footer.filter(Boolean).join(chalk.dim(' ' + glyph.dot + ' '));
  lines.push(chalk.dim(glyph.railBottom) + (footerText ? '  ' + clip(footerText, width) : ''));
  return lines.join('\n');
}
