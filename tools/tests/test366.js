// Build 495: 🐜 탑 떼 층 — 적이 1.8배 많이(생성 속도), 체력 절반, 보상 1.3배, 특별 층 11종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(800); await page.click('#bStart'); await page.waitForTimeout(400);
  const run = rule => page.evaluate(async rule => { window.__towerRule = rule; SH.tower(12); const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.need = 1e9; const hp = makeEnemy('grunt', 0, 0).maxHp;
    G.enemies = []; G.st.acc = 0; const a0 = G.st.acc; await new Promise(q => setTimeout(q, 1000)); return { rule: G.st.rule, n: G.enemies.length, hp }; }, rule);
  const a = await run(null), w = await run('swarm');
  const pr = await page.evaluate(() => { const G = SH.G, g0 = G.gold; G.enemies.length = 0; stageClear(G.p.x, G.p.y); return { prize: G.gold - g0, n: Object.keys(TOWER_RULES).length }; });
  console.log(JSON.stringify(a), JSON.stringify(w), JSON.stringify(pr)); check(w.rule === 'swarm' && w.n >= a.n * 1.4 && Math.abs(w.hp / a.hp - 0.5) < 0.01 && pr.prize === Math.round((15 + 12 * 6) * 1.3) && pr.n === 16, 'swarm floor');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
