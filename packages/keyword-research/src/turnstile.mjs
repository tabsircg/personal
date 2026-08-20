const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function clickTurnstileCheckbox(page, pointer) {
  const frames = page.frames();
  const tFrame = frames.find((f) => {
    const u = f.url();
    return u.includes('challenges.cloudflare.com') || u.includes('turnstile');
  });

  if (!tFrame) return false;

  const frameEl = await tFrame.frameElement();
  if (!frameEl) return false;

  const box = await frameEl.boundingBox();
  if (!box || box.width <= 0 || box.height <= 0) return false;

  let targetX = box.x + 38;
  let targetY = box.y + 24;

  const checkboxHandle = await tFrame.$('input[type="checkbox"], .ctp-checkbox, .cb-c, input[type="radio"], [role="checkbox"]');
  if (checkboxHandle) {
    const elBox = await checkboxHandle.boundingBox().catch(() => null);
    if (elBox && elBox.width > 0 && elBox.height > 0) {
      targetX = elBox.x + (elBox.width / 2);
      targetY = elBox.y + (elBox.height / 2);
    }
  }

  if (pointer) {
    await pointer.move(box.x + box.width / 2, box.y + box.height / 2, 450);
    await sleep(250);
    await pointer.click(targetX, targetY);
  } else {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 8 });
    await sleep(150);
    await page.mouse.move(targetX, targetY, { steps: 5 });
    await sleep(120);
    await page.mouse.down();
    await sleep(80);
    await page.mouse.up();
  }

  await sleep(350);
  return true;
}
