// Build 437: 🐉 레전드(빨강)·신화(보라) 영웅 발밑 기운 — 그 난이도에서만 그려지고 오류 0
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; const out = {}; let n = 0; const f = window.drawDiffAura; window.drawDiffAura = p => { n++; f(p); };
    for (const d of [2, 4, 5]) { G.diff = d; n = 0; await new Promise(q => setTimeout(q, 300)); out[d] = n; } window.drawDiffAura = f; G.cam.x = G.p.x; G.cam.y = G.p.y; return out; });
  console.log(JSON.stringify(r)); check(r[2] === 0 && r[4] > 0 && r[5] > 0, 'aura only legend+');
  await page.screenshot({ path: `${OUT}/b437_aura.png`, clip: { x: 105, y: 330, width: 200, height: 200 } });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
