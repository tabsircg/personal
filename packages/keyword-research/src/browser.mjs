import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';
import { TOOL_URLS, resolveCountryName } from './config.mjs';
import { VisualPointer } from './pointer.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function launchBrowserSession(port = 9337, headless = false) {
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
    } catch {}
    await sleep(250);
  }

  if (!connected) {
    cleanup();
    throw new Error(`Failed to connect to cloakb CDP on port ${port}`);
  }

  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
  const context = browser.contexts()[0] || (await browser.newContext());
  const page = context.pages()[0] || (await context.newPage());
  await page.setViewportSize({ width: 1366, height: 900 });
  await sleep(1500);

  const pointer = new VisualPointer(page);
  await pointer.install();

  return { browser, page, pointer, cleanup };
}

export async function navigateToTool(page, toolKey) {
  const targetUrl = TOOL_URLS[toolKey] || TOOL_URLS.generator;

  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
    } catch {}
    await sleep(1000);

    const currentUrl = page.url();
    if (currentUrl.includes('ahrefs.com/')) {
      const input = await page.$('input[type="text"], input[type="search"], input[placeholder*="keyword" i], input[placeholder*="domain" i], input[placeholder*="Enter domain" i], input[placeholder*="brand" i], input[placeholder*="URL" i]');
      if (input) break;
    }
  }

  await dismissCookieBanner(page);
  await page.keyboard.press('Escape').catch(() => {});
  await sleep(300);
}

export async function dismissCookieBanner(page) {
  try {
    const cookieBtn = await page.$('button:has-text("Accept All"), button:has-text("Reject All")');
    if (cookieBtn) {
      await cookieBtn.click({ force: true }).catch(() => {});
      await sleep(300);
    }
  } catch {}
}

export async function selectCountry(page, countryCodeOrName) {
  const targetCountry = resolveCountryName(countryCodeOrName);
  if (!targetCountry || targetCountry.toLowerCase() === 'united states') {
    return;
  }

  const countryBtn = await page.$('button:has-text("United States"), button[class*="button"]:has(svg)');
  if (!countryBtn) return;

  await countryBtn.click({ force: true }).catch(() => {});
  await sleep(400);

  const searchInput = await page.$('input[placeholder="Search"], input[type="search"]');
  if (searchInput) {
    await searchInput.fill(targetCountry).catch(() => {});
    await sleep(300);

    const countryOption = await page.$(`button:has-text("${targetCountry}"), [role="option"]:has-text("${targetCountry}")`);
    if (countryOption) {
      await countryOption.click({ force: true }).catch(() => {});
      await sleep(400);
    }
  }
}
