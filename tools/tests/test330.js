// Build 451: 💣 탑 폭탄 층 — 쓰러진 적이 0.9초 뒤 펑(빨간 원), 보상 1.5배, 특별 층 7종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots';
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(800); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { window.__towerRule = 'bomb'; SH.tower(12); const G = SH.G; G.p.hp = G.p.maxHp = 1e6; const e = makeEnemy('grunt', G.p.x + 60, G.p.y - 60); G.enemies.push(e); G.hazards.length = 0; killEnemy(e);
    const hz = G.hazards.filter(h => h.boomw).length; const g0 = G.gold; G.enemies.length = 0; G.hazards.length = 0; stageClear(G.p.x, G.p.y); return { rule: G.st.rule, boom: !!e.boomw, hz, prize: G.gold - g0, n: Object.keys(TOWER_RULES).length, name: G.st.def.name }; });
  console.log(JSON.stringify(r)); check(r.rule === 'bomb' && r.boom && r.hz === 1 && r.prize === Math.round((15 + 12 * 6) * 1.5) && r.n === 16 && r.name.includes('💣'), 'bomb floor');
  await page.evaluate(() => { window.__towerRule = 'bomb'; SH.tower(12); const G = SH.G; G.p.hp = G.p.maxHp = 1e6; for (let k = 0; k < 4; k++) { const e = makeEnemy('grunt', G.p.x + rand(-120, 120), G.p.y - rand(60, 200)); G.enemies.push(e); killEnemy(e); } });
  await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/b451_bomb.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
