import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';
import { TARGET_URL } from './config.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function launchBrowserSession(port, headless) {
  const env = {
    ...process.env,
    CLOAKB_PORT: String(port),
    CLOAKB_HEADLESS: headless ? '1' : '0',
    CLOAKB_ANON: '1'
  };

  const proc = spawn('cloakb', [], {
    env,
    detached: true,
    stdio: ['ignore', 'pipe', 'pipe']
  });

  const cleanup = () => {
    try {
      if (proc.pid) process.kill(-proc.pid, 'SIGKILL');
    } catch {}
    try {
      proc.kill('SIGKILL');
    } catch {}
  };

  process.on('exit', cleanup);
  process.on('SIGINT', cleanup);
  process.on('SIGTERM', cleanup);

  let connected = false;
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) {
        connected = true;
        break;
      }
    } catch {
      await sleep(250);
    }
  }

  if (!connected) {
    cleanup();
    throw new Error(`Failed to establish connection to cloakb CDP on port ${port}`);
  }

  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
  const context = browser.contexts()[0] || (await browser.newContext());
  const page = context.pages()[0] || (await context.newPage());
  await page.setViewportSize({ width: 1366, height: 900 });

  return { browser, page, cleanup };
}

export async function navigateToGenerator(page) {
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      await page.goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 15000 });
    } catch {}
    await sleep(1200);
    const cur = page.url();
    if (cur.includes('ahrefs.com/keyword-generator')) {
      const input = await page.$('input[placeholder*="keyword" i], input[placeholder*="Enter keyword" i]');
      if (input) return;
    }
  }
  throw new Error('Failed to load Ahrefs keyword generator after multiple attempts');
}

export async function dismissCookieBanner(page) {
  const cookieBtn = await page.$('button:has-text("Accept All"), button:has-text("Reject All")');
  if (cookieBtn) {
    await cookieBtn.click().catch(() => {});
    await sleep(600);
  }
}

export async function selectCountry(page, countryName) {
  if (!countryName || countryName.toLowerCase() === 'united states') {
    return;
  }

  const countryBtn = await page.$('button:has-text("United States"), button[class*="button"]:has(svg)');
  if (!countryBtn) return;

  await countryBtn.click();
  await sleep(600);

  const searchInput = await page.$('input[placeholder="Search"], input[type="search"]');
  if (searchInput) {
    await searchInput.fill(countryName);
    await sleep(400);

    const countryOption = await page.$(`button:has-text("${countryName}"), [role="option"]:has-text("${countryName}")`);
    if (countryOption) {
      await countryOption.click();
      await sleep(600);
    }
  }
}
