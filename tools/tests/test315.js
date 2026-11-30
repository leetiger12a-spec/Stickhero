// Build 432: 💀 투기장 해골 웨이브 — 해골만 나오고, 쓰러지면 한 번 되살아남(체력 절반·금화 없음), 두 번째엔 안 살아남, 특별 웨이브 11종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__arenaRule = 'skelw'; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  await page.evaluate(() => { const G = SH.G; G.stageN = 3; SH.openMap(); }); await page.click('#bArena'); await page.click('#bGoArena'); await page.waitForTimeout(300);
  const r = await page.evaluate(async () => { const G = SH.G; G.p.hp = G.p.maxHp = 1e9; G.st.arenaRule = 'skelw'; G.enemies = []; G.st.acc = 5; await new Promise(q => setTimeout(q, 500));
    const types = [...new Set(G.enemies.map(e => e.type))]; const e = G.enemies[0]; G.enemies = [e]; killEnemy(e); const r1 = G.enemies.filter(x => !x.dead && x.revived).length; const rv = G.enemies.find(x => x.revived); killEnemy(rv); const r2 = G.enemies.filter(x => !x.dead).length;
    return { types, r1, r2, rules: Object.keys(ARENA_RULES).length }; });
  console.log(JSON.stringify(r)); check(r.types.join() === 'e_skel' && r.r1 === 1 && r.r2 === 0 && r.rules === 17, 'skel wave');
  await page.screenshot({ path: `${OUT}/b432_skel.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
