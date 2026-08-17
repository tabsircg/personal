import { clickTurnstileCheckbox } from './turnstile.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function dismissResultsModal(page) {
  await page.keyboard.press('Escape');
  await sleep(350);

  const closeButton = await page.$('.ReactModalPortal button[aria-label="Close"], button[class*="modalClose"], [class*="modalWrapper"] button:has-text("×")');
  if (closeButton) {
    await closeButton.click().catch(() => {});
    await sleep(350);
  }
}

export async function searchAndExtractKeywords(page, seed, limit = null, pointer = null) {
  const inputSelector = 'input[placeholder*="keyword" i], input[placeholder*="Enter keyword" i]';
  let input = await page.$(inputSelector);

  if (!input) {
    await dismissResultsModal(page);
    input = await page.$(inputSelector);
  }

  if (input) {
    const box = await input.boundingBox();
    if (box && pointer) {
      await pointer.click(box.x + 35, box.y + box.height / 2);
    } else {
      await input.click({ force: true }).catch(async () => {
        await dismissResultsModal(page);
        await input.click({ force: true });
      });
    }

    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.type(inputSelector, seed, { delay: 40 });
    await sleep(400);
  }

  const submitBtn = await page.$('button:has-text("Find keywords")');
  if (submitBtn) {
    const btnBox = await submitBtn.boundingBox();
    if (btnBox && pointer) {
      await pointer.click(btnBox.x + btnBox.width / 2, btnBox.y + btnBox.height / 2);
    } else {
      await submitBtn.click();
    }
  }

  let turnstileAttempts = 0;

  for (let sec = 1; sec <= 30; sec++) {
    await sleep(1000);

    if (turnstileAttempts < 4) {
      const clicked = await clickTurnstileCheckbox(page, pointer);
      if (clicked) turnstileAttempts++;
    }

    const rawTables = await page.$$eval('table', (tables) => {
      return tables.map((t) => {
        const rows = Array.from(t.querySelectorAll('tbody tr, tr')).map((tr) => {
          return Array.from(tr.querySelectorAll('td, th')).map((cell) => cell.innerText.trim());
        });
        return rows;
      });
    }).catch(() => []);

    const allExtractedRows = [];
    const seenKeywords = new Set();

    for (const tableRows of rawTables) {
      for (const row of tableRows) {
        if (!row || row.length < 2) continue;
        const firstCol = row[0];
        if (!firstCol || firstCol.toLowerCase() === 'keyword') continue;
        if (firstCol.toLowerCase().includes('firehose') || firstCol.toLowerCase().includes('explore')) continue;
        if (seenKeywords.has(firstCol.toLowerCase())) continue;

        seenKeywords.add(firstCol.toLowerCase());
        allExtractedRows.push({
          keyword: firstCol,
          difficulty: row[1] && row[1] !== '' ? row[1] : 'N/A',
          volume: row[2] && row[2] !== '' ? row[2] : '-',
          updated: row[3] || ''
        });
      }
    }

    if (allExtractedRows.length > 0) {
      await dismissResultsModal(page);
      if (limit && limit > 0) {
        return allExtractedRows.slice(0, limit);
      }
      return allExtractedRows;
    }
  }

  await dismissResultsModal(page);
  return [];
}
