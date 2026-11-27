const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto('https://pixelconnect.co.kr/', { waitUntil: 'networkidle', timeout: 60000 });
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: '지금 어떤 고민이 있으신가요?' }) });
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await section.screenshot({ path: 'tmp/cta-live-reference.png' });
  console.log('Section', await section.evaluate(el => ({ height: el.offsetHeight, padding: getComputedStyle(el).padding, canvas: [...el.querySelectorAll('canvas')].map(e => ({ opacity: getComputedStyle(e).opacity, parent: e.parentElement.className })) })));
  console.log('Wave source', await page.evaluate(async () => {
    const urls = [...document.scripts].map(s => s.src).filter(Boolean);
    const matches = [];
    for (const url of urls) {
      if (!url.includes(location.host)) continue;
      const text = await fetch(url).then(r => r.text());
      const i = text.indexOf('getContext("2d")');
      if (i >= 0) matches.push({ url, code: text.slice(Math.max(0, i - 400), i + 6000) });
    }
    return matches;
  }));
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
