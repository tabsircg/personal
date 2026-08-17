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

  if (pointer) {
    await pointer.move(box.x + box.width / 2, box.y + box.height / 2, 450);
    await sleep(250);
    await pointer.click(box.x + 28, box.y + box.height / 2);
  } else {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 8 });
    await sleep(150);
    await page.mouse.move(box.x + 28, box.y + box.height / 2, { steps: 4 });
    await sleep(120);
    await page.mouse.down();
    await sleep(80);
    await page.mouse.up();
  }

  await sleep(350);
  return true;
}
