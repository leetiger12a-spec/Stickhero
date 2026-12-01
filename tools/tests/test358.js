// Build 485: 💎 탑 보석 층 — 경험치 구슬 2배, 적 공격 1.2배, 보상 1.3배, 특별 층 10종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(800); await page.click('#bStart'); await page.waitForTimeout(400);
  const gain = rule => page.evaluate(async rule => { window.__towerRule = rule; SH.tower(12); const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.spawnAcc = -1e9; G.st.acc = -1e9; G.enemies = []; G.need = 1e9; const d = makeEnemy('grunt', 0, 0).dmg;
    G.gems.length = 0; G.xp = 0; G.gems.push({ x: p.x + 5, y: p.y, v: 10, bob: 0, age: 0, pull: true }); await new Promise(q => setTimeout(q, 500)); return { xp: G.xp, d, rule: G.st.rule }; }, rule);
  const a = await gain(null), g = await gain('gem');
  const pr = await page.evaluate(() => { const G = SH.G, g0 = G.gold; G.enemies.length = 0; stageClear(G.p.x, G.p.y); return { prize: G.gold - g0, n: Object.keys(TOWER_RULES).length }; });
  console.log(JSON.stringify(a), JSON.stringify(g), JSON.stringify(pr)); check(g.rule === 'gem' && g.xp === a.xp * 2 && a.xp > 0 && Math.abs(g.d / a.d - 1.2) < 0.01 && pr.prize === Math.round((15 + 12 * 6) * 1.3) && pr.n === 18, 'gem floor');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
