// Build 412: 💡 겨울(12~1월) 마을 울타리 전구 — 겨울에만 그려지고 오류 0
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__winter = true; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; G.p.hp = G.p.maxHp = 1e6;
    await new Promise(q => setTimeout(q, 400)); const on = G.xmasLights; window.__winter = false; G.xmasLights = 0; await new Promise(q => setTimeout(q, 300)); const off = G.xmasLights; window.__winter = true; return { on, off }; });
  console.log(JSON.stringify(r)); check(r.on === 40 && r.off === 0, 'winter lights');
  await page.waitForTimeout(600); await page.screenshot({ path: `${OUT}/b412_lights.png`, clip: { x: 0, y: 200, width: 390, height: 420 } });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
