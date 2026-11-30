// Build 476: ❄ 탑 서리 층 — 맞으면 1초 느려짐(slowT), 적 0.85배 느림, 보상 1.4배, 특별 층 9종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(800); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const R = Math.random; Math.random = () => 0.5; window.__towerRule = null; SH.tower(12); const s0 = makeEnemy('grunt', 0, 0).spd; window.__towerRule = 'frost'; SH.tower(12); const G = SH.G, p = G.p; const s1 = makeEnemy('grunt', 0, 0).spd; Math.random = R;
    p.hp = p.maxHp = 1e6; p.slowT = 0; p.inv = 0; hurtPlayer(1); const slow = p.slowT > 0.9; const g0 = G.gold; G.enemies.length = 0; stageClear(p.x, p.y);
    return { rule: G.st.rule, ratio: s1 / s0, slow, prize: G.gold - g0, n: Object.keys(TOWER_RULES).length }; });
  console.log(JSON.stringify(r)); check(r.rule === 'frost' && Math.abs(r.ratio - 0.85) < 0.01 && r.slow && r.prize === Math.round((15 + 12 * 6) * 1.4) && r.n === 11, 'frost floor');
  await page.evaluate(() => { window.__towerRule = 'frost'; SH.tower(12); SH.G.p.hp = SH.G.p.maxHp = 1e6; }); await page.waitForTimeout(2200); await page.screenshot({ path: `${OUT}/b476_frost.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
