// Build 609: 🐝 벌집 정예 — 4초마다 작은 벌 2마리(한 벌집에 4마리까지), 벌은 정예·황금이 안 됨(끝없이 늘지 않음)·금화 없음, 정예 32종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const G = SH.G, p = G.p; G.nextBoss = 999; G.spawnAcc = -1e9; G.enemies = []; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9; p.hp = p.maxHp = 1e9; window.__eliteP = 1; window.__noGold = false; const mr = Math.random;
    const e = makeEnemy('grunt', p.x + 200, p.y); if (e.elite) { e.elite = undefined; } makeElite(e, 'hive'); e.spd = 0; e.eT = 0.05; e.hp = e.maxHp = 1e12; G.enemies.push(e); let mx = 0, badBee = 0, nan = 0, first = 0;
    for (let i = 0; i < 30 * 30; i++) { G.spawnAcc = -1e9; update(1 / 30); const bees = G.enemies.filter(o => o.bee && !o.dead); bees.forEach(o => o.hp = 1e12); if (i === 10) first = bees.length; mx = Math.max(mx, bees.length); badBee += bees.filter(o => o.elite || o.golden || o.gold !== 0).length; nan += G.enemies.filter(o => !isFinite(o.x) || !isFinite(o.y)).length; }
    render(); const lost = 1e9 - p.hp; G.enemies = []; const k = makeEnemy('grunt', p.x + 300, p.y); makeElite(k, 'hive'); G.enemies.push(k); const st0 = ST.hiveElites || 0; G.hitSrc = null; hurtEnemy(k, 1e15, 0, 0, 0);
    return { first, mx, badBee, nan, lost: lost > 0, st: (ST.hiveElites || 0) - st0, kinds: Object.keys(ELITE_K).length }; });
  console.log(JSON.stringify(r)); check(r.first === 2 && r.mx === 4 && r.badBee === 0 && r.nan === 0 && r.lost && r.st === 1 && r.kinds === 32, 'hive elite');
  await page.evaluate(() => { const G = SH.G, p = G.p; window.__eliteP = 0; G.enemies = []; G.spawnAcc = -1e9; const e = makeEnemy('grunt', p.x + 90, p.y - 60); makeElite(e, 'hive'); e.spd = 0; e.eT = 9; G.enemies.push(e); hiveSpawn(e, 4, 4); G.enemies.forEach((o, i) => { if (o.bee) { o.spd = 0; o.x = p.x - 60 + i * 30; o.y = p.y - 100; } }); });
  await page.waitForTimeout(150); await page.screenshot({ path: `${process.env.OUT || '.'}/b609_hive.png` });
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(' -', e)); process.exit(errors.length ? 1 : 0);
})();
