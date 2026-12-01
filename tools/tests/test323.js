// Build 442: 👑 투기장 대장 웨이브 — 거대한 대장 1마리, 잡으면 상자+금화, 웨이브가 끝나면 도망(상자 없음)
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'captw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.st.arenaRule = 'captw'; G.st.timer = ARENA_T - 2; G.st.captFor = 0; G.enemies = []; G.st.acc = -99;
    await new Promise(q => setTimeout(q, 300)); const c = G.enemies.find(e => e.capt); const n1 = G.enemies.filter(e => e.capt).length;
    const big = c && c.scale >= 1.7; G.chests = []; const g0 = G.gold; return { n1, big, rules: Object.keys(ARENA_RULES).length }; });
  await page.evaluate(() => { const G = SH.G, c = G.enemies.find(e => e.capt); c.y = G.p.y - 170; c.spd = 0; }); await page.waitForTimeout(400); await page.screenshot({ path: `${OUT}/b442_capt.png` });
  const r2 = await page.evaluate(async () => { const G = SH.G, c = G.enemies.find(e => e.capt); G.chests = []; const g0 = G.gold; c.hp = 0; killEnemy(c); const got = { chest: (G.chests || []).length, gold: G.gold - g0, st: ST.captains };
    await new Promise(q => setTimeout(q, 200)); const again = G.enemies.filter(e => e.capt && !e.dead).length;
    G.st.captFor = 0; G.st.timer = ARENA_T - 2; await new Promise(q => setTimeout(q, 300)); const c2 = G.enemies.find(e => e.capt && !e.dead); G.chests = []; G.st.nextRule = null; G.st.timer = 0.01; await new Promise(q => setTimeout(q, 300));
    return { ...got, again, esc: !!c2 && (G.chests || []).filter(h => !h.small).length === 0 && !c2.capt }; });
  console.log(JSON.stringify(r), JSON.stringify(r2)); check(r.n1 === 1 && r.big && r.rules === 25, 'captain spawns'); check(r2.chest >= 1 && r2.gold >= 60 && r2.st >= 1 && r2.again === 0, 'captain reward'); check(r2.esc, 'captain escapes');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
