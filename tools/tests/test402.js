// Build 543: ⚔ 칼날 정예 — 둘레(반지름 62)에 칼날 2개가 빙글 돌고 닿으면 다침, 무적이면 안 다침, 정예 26종
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(); const errors = []; const check = (c, m) => { if (!c) errors.push(m); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('stickhero_story', '1'); window.__noGold = true; window.__eliteP = 0; window.__bountyT = 999; window.__tmapT = 999; });
  const page = await ctx.newPage(); const OUT = process.env.OUT || 'shots'; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://localhost:8765/index.html'); await page.waitForTimeout(900); await page.click('#bStart'); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => { const G = SH.G, p = G.p; G.nextBoss = 999; G.nextWave = 999; G.spawnAcc = -1e9; G.enemies = []; p.hp = p.maxHp = 1e9; G.weapons = {}; G.timers = {}; G.allies = []; G.need = 1e9;
    const e = makeEnemy('grunt', p.x + 62, p.y + 6); makeElite(e, 'blade'); e.spd = 0; e.dmg = 10; e.hp = e.maxHp = 1e9; G.enemies.push(e); p.inv = 0; const h0 = p.hp; await new Promise(q => setTimeout(q, 2200)); const hurt = p.hp < h0;
    hurtEnemy(e, 1e12, 0, 1, 0); return { hurt, st: ST.bladeElites || 0, kinds: Object.keys(ELITE_K).length }; });
  await page.evaluate(() => { const G = SH.G, e = makeEnemy('grunt', G.p.x + 90, G.p.y - 60); makeElite(e, 'blade'); e.spd = 0; e.dmg = 0; e.hp = e.maxHp = 1e9; G.enemies.push(e); }); await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/b543_blade.png` });
  console.log(JSON.stringify(r)); check(r.hurt && r.st === 1 && r.kinds === 29, 'blade elite');
  await b.close(); console.log('ERRORS:', errors.length); errors.forEach(e => console.log(e)); process.exit(errors.length ? 1 : 0);
})();
