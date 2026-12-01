// Build 505: 💤 탑 졸음 층 — 적 절반이 잠든 채(안 움직임), 자는 적 2배로 아픔, 보상 1.3배, 특별 층 12종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(800); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { window.__towerRule = 'sleep'; SH.tower(12); const G = SH.G; G.p.hp = G.p.maxHp = 1e9; let n = 0; for (let i = 0; i < 400; i++) if (makeEnemy('grunt', 0, 0).sleep) n++;
    const g0 = G.gold; G.enemies.length = 0; stageClear(G.p.x, G.p.y); return { rule: G.st.rule, ratio: n / 400, prize: G.gold - g0, n: Object.keys(TOWER_RULES).length }; });
  console.log(JSON.stringify(r)); check(r.rule === 'sleep' && r.ratio > 0.4 && r.ratio < 0.6 && r.prize === Math.round((15 + 12 * 6) * 1.3) && r.n === 21, 'sleep floor');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
