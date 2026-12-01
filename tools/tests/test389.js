// Build 525: ⏳ 탑 긴 층 — 버티는 시간 1.5배, 보상 1.7배, 특별 층 14종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(800); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { window.__towerRule = null; SH.tower(12); const t0 = SH.G.st.timer; window.__towerRule = 'long'; SH.tower(12); const G = SH.G; G.p.hp = G.p.maxHp = 1e9; const t1 = G.st.timer;
    const g0 = G.gold; G.enemies.length = 0; stageClear(G.p.x, G.p.y); return { rule: G.st.rule, t0, t1, prize: G.gold - g0, n: Object.keys(TOWER_RULES).length }; });
  console.log(JSON.stringify(r)); check(r.rule === 'long' && r.t1 === Math.round(r.t0 * 1.5) && r.prize === Math.round((15 + 12 * 6) * 1.7) && r.n === 18, 'long floor');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
