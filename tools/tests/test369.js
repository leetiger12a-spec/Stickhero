// Build 500: 🎉 500번째 업데이트 — 499 이하에서 오면 우편함 「500번째 업데이트 기념 선물」 🏦1500 + 색종이, 300·500을 함께 넘어도 1500, 500 넘은 뒤는 보통 선물
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); if (!localStorage.getItem('stickhero_meta')) localStorage.setItem('stickhero_meta', JSON.stringify({ lastBuild: 499, bank: 0 })); });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(1000);
  const a = await page.evaluate(() => ({ txt: $('bMail').textContent, g499: giftAmt(499), g296: giftAmt(296), g500: giftAmt(500), b: BUILD }));
  await page.evaluate(() => { const d = document.getElementById('dexCard'); if (d) d.classList.remove('show'); }); await page.waitForTimeout(200); await page.screenshot({ path: `${OUT}/b500_mail.png` });
  await page.click('#bMail', { force: true }); await page.waitForTimeout(300);
  const r = await page.evaluate(() => ({ bank: bankGold(), cfx: document.querySelectorAll('.cfx').length }));
  console.log(JSON.stringify(a), JSON.stringify(r)); check(a.b >= 600 && a.txt.includes('600번째') && a.txt.includes('2000') && a.g499 === 2000 && a.g296 === 2000 && a.g500 === 2000, 'mail 600')   /* Build 600: 600을 함께 넘으면 큰 쪽(2000) */;
  check(r.bank >= 1500 && r.cfx > 10, 'gift 1500 + confetti');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
