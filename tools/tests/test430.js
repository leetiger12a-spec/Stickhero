// Build 579: 🌟 탑 특별 층·투기장 웨이브 도감 별(1 / 5 / 20번)마다 금고 🏦50 / 100 / 200 — 별이 아닐 때는 없음, 기록 ST.ruleStars
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); localStorage.setItem('stickhero_meta', JSON.stringify({ maxStage: 6, bestFloor: 30, ach: { floor10: true, floor25: true } })); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(800); await page.click('#bStart'); await page.waitForTimeout(400);
  const t = await page.evaluate(() => { const bank = () => (readJSON(META_KEY) || {}).bank || 0; window.__towerRule = 'goo'; SH.tower(12); const G = SH.G; G.p.hp = G.p.maxHp = 1e9;
    const b0 = bank(); G.enemies.length = 0; stageClear(G.p.x, G.p.y); const d1 = bank() - b0;
    ST.rk.goo = 1; window.__towerRule = 'goo'; SH.tower(13); const b1 = bank(); SH.G.enemies.length = 0; stageClear(SH.G.p.x, SH.G.p.y); const d2 = bank() - b1;
    ST.rk.goo = 4; window.__towerRule = 'goo'; SH.tower(14); const b2 = bank(); SH.G.enemies.length = 0; stageClear(SH.G.p.x, SH.G.p.y); const d3 = bank() - b2;
    return { d1, d2, d3, rs: ST.ruleStars || 0 }; });
  console.log(JSON.stringify(t));
  const ctx2 = await b.newContext({ viewport: { width: 412, height: 860 } }); await ctx2.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page2 = await ctx2.newPage(); page2.on('pageerror', e => errors.push(e.message));
  await page2.goto('http://localhost:8765/index.html'); await page2.waitForTimeout(900); await page2.click('#bStart'); await page2.waitForTimeout(400);
  await page2.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page2.click('#bArena'); await page2.click('#bGoArena'); await page2.waitForTimeout(300);
  const a = await page2.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; ST.awk = { goow: 19 }; G.st.arenaRule = 'goow'; G.st.nextRule = null; const b0 = (readJSON(META_KEY) || {}).bank || 0; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400)); return { d: ((readJSON(META_KEY) || {}).bank || 0) - b0, n: ST.awk.goow }; });
  console.log(JSON.stringify(a));
  check(t.d1 === 50 && t.d2 === 0 && t.d3 === 100 && t.rs === 2 && a.n === 20 && a.d >= 200, 'rule stars bank');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
