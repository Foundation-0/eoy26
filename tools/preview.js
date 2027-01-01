// Draw docs/preview-<count>.jpg, the picture shown when the page is shared: the live star field with the current count over it.
// The count is in the name so that apps that cached an older picture fetch the new one. preview.jpg is the same picture, for links shared earlier.
// Needs Playwright with Chromium. Run: node tools/preview.js
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
(async () => {
  const docs = path.join(__dirname, '..', 'docs'), n = require(path.join(docs, 'data/entries.json')).length;
  const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' }); // a still frame at full speed
  await page.goto('file://' + path.join(docs, 'index.html'), { waitUntil: 'load' });
  await page.evaluate(n => {
    [...document.body.children].forEach(e => { if (e.id !== 'warp') e.remove(); });
    document.body.insertAdjacentHTML('beforeend', `<div style="position:fixed;inset:0;display:grid;place-content:center;justify-items:center;text-align:center;font-family:var(--wide);color:#e9f3ff;text-shadow:0 0 14px #05060a,0 0 5px #05060a">
      <div style="font-size:29px">Foundation-0</div><div style="font-size:212px;line-height:1.2;margin:18px 0 6px;text-shadow:-5px 0 rgb(61 123 255/.95),5px 0 rgb(255 84 54/.95)">${n}</div>
      <div style="font-size:42px;line-height:1.35">results in the last<br>week of 2026</div></div>`);
  }, n);
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(docs, `preview-${n}.jpg`), type: 'jpeg', quality: 88 });
  fs.copyFileSync(path.join(docs, `preview-${n}.jpg`), path.join(docs, 'preview.jpg'));
  await browser.close(); console.log(`docs/preview-${n}.jpg and docs/preview.jpg now say ${n}`);
})();
