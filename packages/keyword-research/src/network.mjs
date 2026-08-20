import { navigateToTool, selectCountry } from './browser.mjs';
import { clickTurnstileCheckbox } from './turnstile.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function executeToolWithNetworkIntercept(page, pointer, options) {
  const {
    toolKey,
    inputs = [],
    submitButtonSelector,
    targetEndpoints = [],
    country = 'us',
    timeoutMs = 30000
  } = options;

  await navigateToTool(page, toolKey);
  await selectCountry(page, country);

  const capturedResponses = new Map();

  const responseHandler = async (res) => {
    const url = res.url();
    const req = res.request();
    const method = req.method();

    if (method === 'POST' || method === 'GET') {
      for (const endpoint of targetEndpoints) {
        if (url.includes(endpoint)) {
          try {
            const json = await res.json();
            capturedResponses.set(endpoint, json);
          } catch {}
        }
      }
    }
  };

  page.on('response', responseHandler);

  try {
    const allVisibleInputs = await page.$$('input[type="text"], input[type="search"], input:not([type="hidden"])');

    for (let i = 0; i < inputs.length; i++) {
      const inputConfig = inputs[i];
      let targetEl = null;

      if (inputConfig.selector) {
        targetEl = await page.$(inputConfig.selector);
      }

      if (!targetEl && typeof inputConfig.index === 'number' && allVisibleInputs[inputConfig.index]) {
        targetEl = allVisibleInputs[inputConfig.index];
      } else if (!targetEl && allVisibleInputs[i]) {
        targetEl = allVisibleInputs[i];
      }

      if (targetEl) {
        const box = await targetEl.boundingBox();
        if (box && pointer && box.width > 0 && box.height > 0) {
          await pointer.click(box.x + 35, box.y + box.height / 2).catch(() => {});
        } else {
          await targetEl.click({ force: true }).catch(() => {});
        }
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await targetEl.type(inputConfig.value, { delay: 35 });
        await sleep(300);
      }
    }

    const submitBtn = await page.$(submitButtonSelector);
    if (!submitBtn) {
      throw new Error(`Submit button not found (${submitButtonSelector}) on URL: ${page.url()}`);
    }

    const btnBox = await submitBtn.boundingBox();
    if (btnBox && pointer && btnBox.width > 0 && btnBox.height > 0) {
      await pointer.click(btnBox.x + btnBox.width / 2, btnBox.y + btnBox.height / 2).catch(() => {});
    } else {
      await submitBtn.click({ force: true }).catch(() => {});
    }

    let turnstileAttempts = 0;
    const startTime = Date.now();

    while (Date.now() - startTime < timeoutMs) {
      await sleep(800);

      const allCaptured = targetEndpoints.every((ep) => capturedResponses.has(ep));
      if (allCaptured) {
        await page.keyboard.press('Escape').catch(() => {});
        return capturedResponses;
      }

      if (turnstileAttempts < 4) {
        const clicked = await clickTurnstileCheckbox(page, pointer);
        if (clicked) {
          turnstileAttempts++;
          await sleep(1000);
        }
      }
    }

    await page.keyboard.press('Escape').catch(() => {});
    return capturedResponses;
  } finally {
    page.off('response', responseHandler);
  }
}
