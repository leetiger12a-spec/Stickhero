// Build 464: ⚡ 투기장 번개 웨이브 — 빨간 원 → 번개(영웅·적 모두), 금화 1.5배, 웨이브가 끝나면 원 사라짐, 웨이브 14종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'boltw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; p.hp = p.maxHp = 1e9; G.st.arenaRule = null; const g0 = makeEnemy('grunt', 0, 0).gold; G.st.arenaRule = 'boltw'; const g1 = makeEnemy('grunt', 0, 0).gold;
    G.st.bolts = null; await new Promise(q => setTimeout(q, 1700)); const n = (G.st.bolts || []).length; const hp0 = p.hp; G.st.bolts.push({ x: p.x, y: p.y, t: 0.1, fl: 0 }); p.inv = 0; await new Promise(q => setTimeout(q, 300)); const hurt = p.hp < hp0;
    return { g0, g1, n, hurt, rules: Object.keys(ARENA_RULES).length }; });
  await page.screenshot({ path: `${OUT}/b464_bolt.png` });
  const r2 = await page.evaluate(async () => { const G = SH.G; G.st.nextRule = null; G.st.timer = 0.05; await new Promise(q => setTimeout(q, 400)); return { st: ST.boltWaves || 0, gone: G.st.bolts === null }; });
  console.log(JSON.stringify(r), JSON.stringify(r2)); check(r.n >= 1 && r.hurt && r.g1 === Math.ceil(r.g0 * 1.5) && r.rules === 23, 'bolt wave'); check(r2.st === 1 && r2.gone, 'bolt wave end');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
